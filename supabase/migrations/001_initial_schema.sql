-- ============================================================================
-- NovoClub Batch 4 — KPI & Performance Appraisal System
-- Supabase PostgreSQL Schema, Constraints, Triggers & Strict Row-Level Security
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. ENUM TYPES
-- ----------------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE role_type_enum AS ENUM (
    'HRD_STAR',
    'HEAD_STAR',
    'HEAD_DIV_STAR',
    'HOR',
    'HRD_REGION',
    'HEAD_DIV_REGION',
    'STAFF'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE period_type_enum AS ENUM ('MONTHLY_KPI', 'PERFORMANCE_APPRAISAL');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE period_status_enum AS ENUM ('OPEN', 'LOCKED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE indicator_category_enum AS ENUM ('CORE', 'DIVISION');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE submission_status_enum AS ENUM (
    'OPEN',
    'DRAFT',
    'SUBMITTED',
    'REVISION_NEEDED',
    'VERIFIED_REGION',
    'LOCKED'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE appraisal_section_enum AS ENUM (
    'A_INDIVIDUAL',
    'B_IND_FEEDBACK',
    'C_DIVISION',
    'D_DIV_FEEDBACK'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ----------------------------------------------------------------------------
-- 2. MASTER TABLES (9 Core Tables + Audit Trail)
-- ----------------------------------------------------------------------------

-- Table 1: regions
CREATE TABLE IF NOT EXISTS regions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table 2: divisions
CREATE TABLE IF NOT EXISTS divisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table 3: users (linked optionally to auth.users so HRD/HoD can pre-register staff)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
  novo_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  avatar_url TEXT,
  job_title TEXT DEFAULT 'Staff',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table 4: user_roles (multi-role support without logout)
CREATE TABLE IF NOT EXISTS user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_type role_type_enum NOT NULL,
  region_id UUID REFERENCES regions(id) ON DELETE SET NULL,
  division_id UUID REFERENCES divisions(id) ON DELETE SET NULL,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role_type, region_id, division_id)
);

-- Table 5: evaluation_periods
CREATE TABLE IF NOT EXISTS evaluation_periods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type period_type_enum NOT NULL DEFAULT 'MONTHLY_KPI',
  month_index INTEGER NOT NULL CHECK (month_index BETWEEN 1 AND 6),
  start_date DATE NOT NULL,
  due_date DATE NOT NULL,
  status period_status_enum NOT NULL DEFAULT 'OPEN',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table 6: kpi_indicators (CORE 17 locked by HRD_STAR; DIVISION 15 editable by Head of Div)
CREATE TABLE IF NOT EXISTS kpi_indicators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category indicator_category_enum NOT NULL,
  division_id UUID REFERENCES divisions(id) ON DELETE CASCADE,
  region_id UUID REFERENCES regions(id) ON DELETE CASCADE,
  competency TEXT NOT NULL,
  description TEXT NOT NULL,
  target_pct NUMERIC(5,2) NOT NULL DEFAULT 100 CHECK (target_pct > 0 AND target_pct <= 100),
  weight_pct NUMERIC(5,2) NOT NULL CHECK (weight_pct > 0 AND weight_pct <= 100),
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_locked BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table 7: kpi_submissions (State Machine per Period + Division + Region)
CREATE TABLE IF NOT EXISTS kpi_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  period_id UUID NOT NULL REFERENCES evaluation_periods(id) ON DELETE CASCADE,
  division_id UUID NOT NULL REFERENCES divisions(id) ON DELETE CASCADE,
  region_id UUID NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
  evaluator_id UUID REFERENCES users(id) ON DELETE SET NULL,
  status submission_status_enum NOT NULL DEFAULT 'OPEN',
  revision_notes TEXT,
  submitted_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  locked_by UUID REFERENCES users(id) ON DELETE SET NULL,
  locked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (period_id, division_id, region_id)
);

-- Table 8: kpi_scores (0-100 achievement per staff per indicator)
CREATE TABLE IF NOT EXISTS kpi_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES kpi_submissions(id) ON DELETE CASCADE,
  staff_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  indicator_id UUID NOT NULL REFERENCES kpi_indicators(id) ON DELETE CASCADE,
  achievement_pct NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (achievement_pct >= 0 AND achievement_pct <= 100),
  weighted_score NUMERIC(6,2) NOT NULL DEFAULT 0,
  notes TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (submission_id, staff_id, indicator_id)
);

-- Table 9: appraisal_responses (6-month Performance Appraisal)
CREATE TABLE IF NOT EXISTS appraisal_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  period_id UUID NOT NULL REFERENCES evaluation_periods(id) ON DELETE CASCADE,
  staff_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  evaluator_id UUID REFERENCES users(id) ON DELETE SET NULL,
  section appraisal_section_enum NOT NULL,
  item_key TEXT NOT NULL,
  score_pct NUMERIC(5,2) CHECK (score_pct IS NULL OR (score_pct >= 0 AND score_pct <= 100)),
  text_answer TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (period_id, staff_id, section, item_key)
);

-- Audit Trail Table for Submission State Transitions (FR-04)
CREATE TABLE IF NOT EXISTS submission_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES kpi_submissions(id) ON DELETE CASCADE,
  actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
  actor_name TEXT NOT NULL,
  from_status submission_status_enum,
  to_status submission_status_enum NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 3. DATABASE FUNCTIONS & TRIGGERS (WEIGHT VALIDATION & SCORE CALCULATION)
-- ----------------------------------------------------------------------------

-- Auto-compute weighted_score on insert/update of kpi_scores
CREATE OR REPLACE FUNCTION compute_kpi_weighted_score()
RETURNS TRIGGER AS $$
DECLARE
  ind_weight NUMERIC(5,2);
BEGIN
  SELECT weight_pct INTO ind_weight FROM kpi_indicators WHERE id = NEW.indicator_id;
  IF ind_weight IS NULL THEN
    RAISE EXCEPTION 'Indicator % not found', NEW.indicator_id;
  END IF;
  NEW.weighted_score := ROUND((ind_weight * (NEW.achievement_pct / 100.0))::numeric, 2);
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_compute_kpi_weighted_score ON kpi_scores;
CREATE TRIGGER trg_compute_kpi_weighted_score
BEFORE INSERT OR UPDATE ON kpi_scores
FOR EACH ROW EXECUTE FUNCTION compute_kpi_weighted_score();

-- Validate total Division Indicator weight = 100% before submitting KPI
CREATE OR REPLACE FUNCTION validate_submission_weights()
RETURNS TRIGGER AS $$
DECLARE
  div_weight_sum NUMERIC(6,2);
BEGIN
  IF NEW.status = 'SUBMITTED' AND (OLD.status IS DISTINCT FROM 'SUBMITTED') THEN
    SELECT COALESCE(SUM(weight_pct), 0) INTO div_weight_sum
    FROM kpi_indicators
    WHERE category = 'DIVISION'
      AND division_id = NEW.division_id
      AND (region_id = NEW.region_id OR region_id IS NULL);

    IF ABS(div_weight_sum - 100) > 0.01 THEN
      RAISE EXCEPTION 'Total bobot Division Indicator harus tepat 100%% sebelum Submit KPI (saat ini: %%%)', div_weight_sum;
    END IF;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_validate_submission_weights ON kpi_submissions;
CREATE TRIGGER trg_validate_submission_weights
BEFORE UPDATE ON kpi_submissions
FOR EACH ROW EXECUTE FUNCTION validate_submission_weights();

-- ----------------------------------------------------------------------------
-- 4. ROW-LEVEL SECURITY (RLS) HELPERS & STRICT POLICIES
-- ----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION current_app_user_id()
RETURNS UUID AS $$
  SELECT id FROM users WHERE auth_user_id = auth.uid() LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION is_national_role()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = current_app_user_id()
      AND role_type IN ('HRD_STAR', 'HEAD_STAR')
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION has_role_type(target_role role_type_enum)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = current_app_user_id()
      AND role_type = target_role
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION can_access_region(target_region_id UUID)
RETURNS BOOLEAN AS $$
  SELECT is_national_role()
    OR EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = current_app_user_id()
        AND region_id = target_region_id
    );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION can_access_division_region(target_region_id UUID, target_division_id UUID)
RETURNS BOOLEAN AS $$
  SELECT is_national_role()
    OR EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = current_app_user_id()
        AND (
          (role_type = 'HEAD_DIV_STAR' AND division_id = target_division_id)
          OR (role_type IN ('HOR', 'HRD_REGION') AND region_id = target_region_id)
          OR (role_type IN ('HEAD_DIV_REGION', 'STAFF') AND region_id = target_region_id AND division_id = target_division_id)
        )
    );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Enable RLS on all tables
ALTER TABLE regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluation_periods ENABLE ROW LEVEL SECURITY;
ALTER TABLE kpi_indicators ENABLE ROW LEVEL SECURITY;
ALTER TABLE kpi_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE kpi_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE appraisal_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE submission_audit_logs ENABLE ROW LEVEL SECURITY;

-- Master reference tables: readable by all authenticated users
CREATE POLICY "regions_read_all" ON regions FOR SELECT TO authenticated USING (true);
CREATE POLICY "divisions_read_all" ON divisions FOR SELECT TO authenticated USING (true);
CREATE POLICY "periods_read_all" ON evaluation_periods FOR SELECT TO authenticated USING (true);
CREATE POLICY "periods_manage_hrd_star" ON evaluation_periods FOR ALL TO authenticated
  USING (has_role_type('HRD_STAR')) WITH CHECK (has_role_type('HRD_STAR'));

-- Users & User Roles: scoped by region or self
CREATE POLICY "users_read_scoped" ON users FOR SELECT TO authenticated
  USING (
    id = current_app_user_id()
    OR is_national_role()
    OR EXISTS (
      SELECT 1 FROM user_roles ur_target
      WHERE ur_target.user_id = users.id
        AND can_access_region(ur_target.region_id)
    )
  );

CREATE POLICY "users_self_or_hrd_insert" ON users FOR INSERT TO authenticated
  WITH CHECK (
    auth_user_id = auth.uid()
    OR has_role_type('HRD_STAR')
    OR has_role_type('HRD_REGION')
    OR has_role_type('HEAD_DIV_REGION')
  );

CREATE POLICY "users_update_scoped" ON users FOR UPDATE TO authenticated
  USING (
    id = current_app_user_id()
    OR has_role_type('HRD_STAR')
    OR has_role_type('HRD_REGION')
  );

CREATE POLICY "user_roles_read_scoped" ON user_roles FOR SELECT TO authenticated
  USING (
    user_id = current_app_user_id()
    OR is_national_role()
    OR can_access_region(region_id)
  );

CREATE POLICY "user_roles_insert_scoped" ON user_roles FOR INSERT TO authenticated
  WITH CHECK (
    user_id = current_app_user_id()
    OR has_role_type('HRD_STAR')
    OR (has_role_type('HRD_REGION') AND can_access_region(region_id))
    OR (has_role_type('HEAD_DIV_REGION') AND can_access_division_region(region_id, division_id) AND role_type = 'STAFF')
  );

-- KPI Indicators: CORE readable by all, editable only by HRD_STAR; DIVISION scoped to region+division
CREATE POLICY "indicators_read_scoped" ON kpi_indicators FOR SELECT TO authenticated
  USING (
    category = 'CORE'
    OR is_national_role()
    OR region_id IS NULL
    OR can_access_region(region_id)
  );

CREATE POLICY "indicators_write_hrd_star" ON kpi_indicators FOR ALL TO authenticated
  USING (has_role_type('HRD_STAR')) WITH CHECK (has_role_type('HRD_STAR'));

CREATE POLICY "indicators_write_head_div" ON kpi_indicators FOR ALL TO authenticated
  USING (
    category = 'DIVISION'
    AND is_locked = false
    AND EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = current_app_user_id()
        AND role_type = 'HEAD_DIV_REGION'
        AND division_id = kpi_indicators.division_id
        AND region_id = kpi_indicators.region_id
    )
  )
  WITH CHECK (
    category = 'DIVISION'
    AND is_locked = false
    AND EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = current_app_user_id()
        AND role_type = 'HEAD_DIV_REGION'
        AND division_id = kpi_indicators.division_id
        AND region_id = kpi_indicators.region_id
    )
  );

-- KPI Submissions: strictly scoped to region/division
CREATE POLICY "submissions_read_scoped" ON kpi_submissions FOR SELECT TO authenticated
  USING (can_access_division_region(region_id, division_id));

CREATE POLICY "submissions_write_head_div" ON kpi_submissions FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = current_app_user_id()
        AND role_type = 'HEAD_DIV_REGION'
        AND region_id = kpi_submissions.region_id
        AND division_id = kpi_submissions.division_id
    )
  );

CREATE POLICY "submissions_update_scoped" ON kpi_submissions FOR UPDATE TO authenticated
  USING (
    has_role_type('HRD_STAR')
    OR (
      EXISTS (
        SELECT 1 FROM user_roles
        WHERE user_id = current_app_user_id()
          AND role_type IN ('HOR', 'HRD_REGION')
          AND region_id = kpi_submissions.region_id
      )
    )
    OR (
      status IN ('OPEN', 'DRAFT', 'REVISION_NEEDED')
      AND EXISTS (
        SELECT 1 FROM user_roles
        WHERE user_id = current_app_user_id()
          AND role_type = 'HEAD_DIV_REGION'
          AND region_id = kpi_submissions.region_id
          AND division_id = kpi_submissions.division_id
      )
    )
  );

-- KPI Scores: Staff sees own; Leaders see their region/division
CREATE POLICY "scores_read_scoped" ON kpi_scores FOR SELECT TO authenticated
  USING (
    staff_id = current_app_user_id()
    OR EXISTS (
      SELECT 1 FROM kpi_submissions ks
      WHERE ks.id = kpi_scores.submission_id
        AND can_access_division_region(ks.region_id, ks.division_id)
        AND NOT (
          EXISTS (SELECT 1 FROM user_roles WHERE user_id = current_app_user_id() AND role_type = 'STAFF')
          AND NOT EXISTS (SELECT 1 FROM user_roles WHERE user_id = current_app_user_id() AND role_type <> 'STAFF')
        )
    )
  );

CREATE POLICY "scores_write_head_div" ON kpi_scores FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM kpi_submissions ks
      JOIN user_roles ur ON ur.user_id = current_app_user_id()
      WHERE ks.id = kpi_scores.submission_id
        AND ks.status IN ('OPEN', 'DRAFT', 'REVISION_NEEDED')
        AND (
          (ur.role_type = 'HEAD_DIV_REGION' AND ur.region_id = ks.region_id AND ur.division_id = ks.division_id)
          OR (ur.role_type = 'HOR' AND ur.region_id = ks.region_id)
          OR (ur.role_type = 'HRD_REGION' AND ur.region_id = ks.region_id AND ur.division_id = ks.division_id)
        )
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM kpi_submissions ks
      JOIN user_roles ur ON ur.user_id = current_app_user_id()
      WHERE ks.id = kpi_scores.submission_id
        AND ks.status IN ('OPEN', 'DRAFT', 'REVISION_NEEDED')
        AND (
          (ur.role_type = 'HEAD_DIV_REGION' AND ur.region_id = ks.region_id AND ur.division_id = ks.division_id)
          OR (ur.role_type = 'HOR' AND ur.region_id = ks.region_id)
          OR (ur.role_type = 'HRD_REGION' AND ur.region_id = ks.region_id AND ur.division_id = ks.division_id)
        )
    )
  );

-- Appraisal Responses: Staff owns B & D feedback; Head of Div owns A & C
CREATE POLICY "appraisal_read_scoped" ON appraisal_responses FOR SELECT TO authenticated
  USING (
    staff_id = current_app_user_id()
    OR is_national_role()
    OR EXISTS (
      SELECT 1 FROM user_roles ur_staff
      WHERE ur_staff.user_id = appraisal_responses.staff_id
        AND can_access_division_region(ur_staff.region_id, ur_staff.division_id)
    )
  );

CREATE POLICY "appraisal_write_scoped" ON appraisal_responses FOR ALL TO authenticated
  USING (
    (staff_id = current_app_user_id() AND section IN ('B_IND_FEEDBACK', 'D_DIV_FEEDBACK'))
    OR EXISTS (
      SELECT 1 FROM user_roles ur_staff
      JOIN user_roles ur_eval ON ur_eval.user_id = current_app_user_id()
      WHERE ur_staff.user_id = appraisal_responses.staff_id
        AND ur_eval.role_type = 'HEAD_DIV_REGION'
        AND ur_eval.region_id = ur_staff.region_id
        AND ur_eval.division_id = ur_staff.division_id
    )
  );

-- Audit logs: readable by scoped users, insertable by authenticated actors
CREATE POLICY "audit_read_scoped" ON submission_audit_logs FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM kpi_submissions ks
      WHERE ks.id = submission_audit_logs.submission_id
        AND can_access_division_region(ks.region_id, ks.division_id)
    )
  );

CREATE POLICY "audit_insert_authenticated" ON submission_audit_logs FOR INSERT TO authenticated
  WITH CHECK (actor_id = current_app_user_id());
