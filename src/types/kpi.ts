export type RoleType =
  | "HRD_STAR"
  | "HEAD_STAR"
  | "HEAD_DIV_STAR"
  | "HOR"
  | "HRD_REGION"
  | "HEAD_DIV_REGION"
  | "STAFF";

export type PeriodType = "MONTHLY_KPI" | "PERFORMANCE_APPRAISAL";
export type PeriodStatus = "OPEN" | "LOCKED";
export type IndicatorCategory = "CORE" | "DIVISION";
export type SubmissionStatus =
  | "OPEN"
  | "DRAFT"
  | "SUBMITTED"
  | "REVISION_NEEDED"
  | "VERIFIED_REGION"
  | "LOCKED";

export type AppraisalSection =
  | "A_INDIVIDUAL"
  | "B_IND_FEEDBACK"
  | "C_DIVISION"
  | "D_DIV_FEEDBACK";

export type Predicate = "A" | "B" | "C" | "D";

export interface Region {
  id: string;
  code: string;
  name: string;
}

export interface Division {
  id: string;
  code: string;
  name: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role_type: RoleType;
  region_id: string | null;
  division_id: string | null;
  is_primary: boolean;
  region?: Region | null;
  division?: Division | null;
}

export interface AppUser {
  id: string;
  auth_user_id?: string | null;
  novo_id: string;
  name: string;
  email: string;
  avatar_url?: string | null;
  job_title?: string | null;
  is_active: boolean;
  roles: UserRole[];
}

export interface EvaluationPeriod {
  id: string;
  name: string;
  type: PeriodType;
  month_index: number;
  start_date: string;
  due_date: string;
  status: PeriodStatus;
}

export interface KpiIndicator {
  id: string;
  category: IndicatorCategory;
  division_id: string | null;
  region_id: string | null;
  competency: string;
  description: string;
  target_pct: number;
  weight_pct: number;
  sort_order: number;
  is_locked: boolean;
}

export interface AuditLogEntry {
  id: string;
  submission_id: string;
  actor_id: string | null;
  actor_name: string;
  from_status: SubmissionStatus | null;
  to_status: SubmissionStatus;
  notes?: string | null;
  created_at: string;
}

export interface KpiSubmission {
  id: string;
  period_id: string;
  division_id: string;
  region_id: string;
  evaluator_id: string | null;
  status: SubmissionStatus;
  revision_notes?: string | null;
  submitted_at?: string | null;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  locked_by?: string | null;
  locked_at?: string | null;
  updated_at: string;
  audit_logs?: AuditLogEntry[];
}

export interface KpiScore {
  id: string;
  submission_id: string;
  staff_id: string;
  indicator_id: string;
  achievement_pct: number;
  weighted_score: number;
  notes?: string | null;
  updated_at?: string;
}

export interface AppraisalResponse {
  id: string;
  period_id: string;
  staff_id: string;
  evaluator_id?: string | null;
  section: AppraisalSection;
  item_key: string;
  score_pct: number | null;
  text_answer: string | null;
  updated_at: string;
}
