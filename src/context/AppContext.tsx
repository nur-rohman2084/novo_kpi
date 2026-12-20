"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  AppUser,
  AppraisalResponse,
  AppraisalSection,
  Division,
  EvaluationPeriod,
  KpiIndicator,
  KpiScore,
  KpiSubmission,
  Region,
  RoleType,
  SubmissionStatus,
  UserRole,
} from "@/types/kpi";
import {
  SEED_APPRAISALS,
  SEED_CORE_INDICATORS,
  SEED_DIVISION_INDICATORS,
  SEED_DIVISIONS,
  SEED_PERIODS,
  SEED_REGIONS,
  SEED_SCORES,
  SEED_SUBMISSIONS,
  SEED_USERS,
} from "@/lib/mock-data";
import { calculateWeightedScore, validateIndicatorWeights } from "@/lib/kpi-engine";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/client";

const STORAGE_KEY = "novoclub_kpi_b4_state_v1";

interface PersistedState {
  currentUserId: string | null;
  activeRoleId: string | null;
  activePeriodId: string;
  users: AppUser[];
  periods: EvaluationPeriod[];
  coreIndicators: KpiIndicator[];
  divisionIndicators: KpiIndicator[];
  submissions: KpiSubmission[];
  scores: KpiScore[];
  appraisals: AppraisalResponse[];
}

interface AppContextValue {
  isReady: boolean;
  supabaseEnabled: boolean;
  regions: Region[];
  divisions: Division[];
  periods: EvaluationPeriod[];
  activePeriod: EvaluationPeriod;
  setActivePeriodId: (id: string) => void;
  users: AppUser[];
  currentUser: AppUser | null;
  activeRole: UserRole | null;
  switchRole: (roleId: string) => void;
  loginDemoUser: (userId: string) => void;
  loginWithEmail: (email: string) => { ok: boolean; error?: string };
  loginWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  signUpUser: (payload: {
    name: string;
    novo_id: string;
    email: string;
    role_type: RoleType;
    region_id: string | null;
    division_id: string | null;
  }) => { ok: boolean; error?: string; user?: AppUser };
  logout: () => Promise<void>;
  coreIndicators: KpiIndicator[];
  divisionIndicators: KpiIndicator[];
  submissions: KpiSubmission[];
  scores: KpiScore[];
  appraisals: AppraisalResponse[];
  lastAutoSavedAt: string | null;
  upsertScore: (submissionId: string, staffId: string, indicatorId: string, achievementPct: number, notes?: string) => void;
  ensureSubmission: (periodId: string, divisionId: string, regionId: string) => KpiSubmission;
  transitionSubmission: (
    submissionId: string,
    toStatus: SubmissionStatus,
    notes?: string
  ) => { ok: boolean; error?: string };
  saveDivisionIndicators: (
    divisionId: string,
    regionId: string,
    items: KpiIndicator[]
  ) => { ok: boolean; error?: string };
  saveCoreIndicators: (items: KpiIndicator[]) => { ok: boolean; error?: string };
  addStaffMember: (payload: {
    name: string;
    novo_id: string;
    email: string;
    job_title: string;
    region_id: string;
    division_id: string;
  }) => { ok: boolean; error?: string };
  togglePeriodStatus: (periodId: string) => void;
  saveAppraisal: (payload: {
    period_id: string;
    staff_id: string;
    section: AppraisalSection;
    item_key: string;
    score_pct: number | null;
    text_answer: string | null;
  }) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialState(): PersistedState {
  return {
    currentUserId: null,
    activeRoleId: null,
    activePeriodId: "p-dec",
    users: SEED_USERS,
    periods: SEED_PERIODS,
    coreIndicators: SEED_CORE_INDICATORS,
    divisionIndicators: SEED_DIVISION_INDICATORS,
    submissions: SEED_SUBMISSIONS,
    scores: SEED_SCORES,
    appraisals: SEED_APPRAISALS,
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(getInitialState);
  const [isReady, setIsReady] = useState(false);
  const [lastAutoSavedAt, setLastAutoSavedAt] = useState<string | null>(null);
  const supabaseEnabled = isSupabaseConfigured();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          activePeriodId: parsed.activePeriodId || "p-dec",
        }));
      }
    } catch {
      // Ignore corrupt localStorage
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, isReady]);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  );

  const activeRole = useMemo(() => {
    if (!currentUser) return null;
    return (
      currentUser.roles.find((r) => r.id === state.activeRoleId) ??
      currentUser.roles.find((r) => r.is_primary) ??
      currentUser.roles[0] ??
      null
    );
  }, [currentUser, state.activeRoleId]);

  const activePeriod = useMemo(
    () => state.periods.find((p) => p.id === state.activePeriodId) ?? state.periods[4],
    [state.periods, state.activePeriodId]
  );

  const setActivePeriodId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activePeriodId: id }));
  }, []);

  const switchRole = useCallback((roleId: string) => {
    setState((prev) => ({ ...prev, activeRoleId: roleId }));
  }, []);

  const loginDemoUser = useCallback((userId: string) => {
    setState((prev) => {
      const user = prev.users.find((u) => u.id === userId);
      const primary = user?.roles.find((r) => r.is_primary) ?? user?.roles[0];
      return {
        ...prev,
        currentUserId: userId,
        activeRoleId: primary?.id ?? null,
      };
    });
  }, []);

  const loginWithEmail = useCallback(
    (email: string): { ok: boolean; error?: string } => {
      const normalized = email.trim().toLowerCase();
      const found = state.users.find((u) => u.email.toLowerCase() === normalized);
      if (!found) {
        return {
          ok: false,
          error: "Email belum terdaftar. Silakan gunakan tab Daftar (Sign Up) atau pilih akun Demo.",
        };
      }
      const primary = found.roles.find((r) => r.is_primary) ?? found.roles[0];
      setState((prev) => ({
        ...prev,
        currentUserId: found.id,
        activeRoleId: primary?.id ?? null,
      }));
      return { ok: true };
    },
    [state.users]
  );

  const loginWithGoogle = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    if (!supabaseEnabled) {
      // Fallback: sign in as Pilot Head of Division Event Project R5
      loginDemoUser("u-hod-ep5");
      return { ok: true };
    }
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Gagal login Google." };
    }
  }, [supabaseEnabled, loginDemoUser]);

  const signUpUser = useCallback(
    (payload: {
      name: string;
      novo_id: string;
      email: string;
      role_type: RoleType;
      region_id: string | null;
      division_id: string | null;
    }) => {
      const emailNorm = payload.email.trim().toLowerCase();
      const novoNorm = payload.novo_id.trim().toUpperCase();
      if (!payload.name.trim() || !novoNorm || !emailNorm) {
        return { ok: false, error: "Nama lengkap, NOVO-ID, dan Email wajib diisi." };
      }
      if (state.users.some((u) => u.email.toLowerCase() === emailNorm)) {
        return { ok: false, error: "Email sudah terdaftar. Silakan masuk melalui tab Login." };
      }
      if (state.users.some((u) => u.novo_id.toUpperCase() === novoNorm)) {
        return { ok: false, error: "NOVO-ID sudah digunakan oleh pengurus lain." };
      }

      const regionObj = SEED_REGIONS.find((r) => r.id === payload.region_id) ?? null;
      const divObj = SEED_DIVISIONS.find((d) => d.id === payload.division_id) ?? null;
      const newUserId = `u-${Date.now()}`;
      const newRoleId = `ur-${Date.now()}`;

      const newUser: AppUser = {
        id: newUserId,
        novo_id: novoNorm,
        name: payload.name.trim(),
        email: emailNorm,
        job_title: divObj ? `${divObj.name}` : "Pengurus NovoClub",
        is_active: true,
        roles: [
          {
            id: newRoleId,
            user_id: newUserId,
            role_type: payload.role_type,
            region_id: payload.region_id,
            division_id: payload.division_id,
            is_primary: true,
            region: regionObj,
            division: divObj,
          },
        ],
      };

      setState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
        currentUserId: newUserId,
        activeRoleId: newRoleId,
      }));
      return { ok: true, user: newUser };
    },
    [state.users]
  );

  const logout = useCallback(async () => {
    if (supabaseEnabled) {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch {
        // ignore
      }
    }
    setState((prev) => ({
      ...prev,
      currentUserId: null,
      activeRoleId: null,
    }));
  }, [supabaseEnabled]);

  const ensureSubmission = useCallback(
    (periodId: string, divisionId: string, regionId: string): KpiSubmission => {
      const existing = state.submissions.find(
        (s) => s.period_id === periodId && s.division_id === divisionId && s.region_id === regionId
      );
      if (existing) return existing;

      const created: KpiSubmission = {
        id: `sub-${periodId}-${divisionId}-${regionId}`,
        period_id: periodId,
        division_id: divisionId,
        region_id: regionId,
        evaluator_id: currentUser?.id ?? null,
        status: "DRAFT",
        updated_at: new Date().toISOString(),
        audit_logs: [
          {
            id: `al-${Date.now()}`,
            submission_id: `sub-${periodId}-${divisionId}-${regionId}`,
            actor_id: currentUser?.id ?? null,
            actor_name: currentUser?.name ?? "System",
            from_status: "OPEN",
            to_status: "DRAFT",
            notes: "Inisialisasi draft penilaian",
            created_at: new Date().toISOString(),
          },
        ],
      };
      setState((prev) => ({
        ...prev,
        submissions: [...prev.submissions, created],
      }));
      return created;
    },
    [state.submissions, currentUser]
  );

  const upsertScore = useCallback(
    (
      submissionId: string,
      staffId: string,
      indicatorId: string,
      achievementPct: number,
      notes?: string
    ) => {
      const clamped = Math.max(0, Math.min(100, achievementPct));
      setState((prev) => {
        const allIndicators = [...prev.coreIndicators, ...prev.divisionIndicators];
        const ind = allIndicators.find((i) => i.id === indicatorId);
        const weight = ind?.weight_pct ?? 0;
        const weighted = calculateWeightedScore(weight, clamped);
        const nowIso = new Date().toISOString();

        const idx = prev.scores.findIndex(
          (s) =>
            s.submission_id === submissionId &&
            s.staff_id === staffId &&
            s.indicator_id === indicatorId
        );

        const nextScores = [...prev.scores];
        if (idx >= 0) {
          nextScores[idx] = {
            ...nextScores[idx],
            achievement_pct: clamped,
            weighted_score: weighted,
            notes: notes !== undefined ? notes : nextScores[idx].notes,
            updated_at: nowIso,
          };
        } else {
          nextScores.push({
            id: `sc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            submission_id: submissionId,
            staff_id: staffId,
            indicator_id: indicatorId,
            achievement_pct: clamped,
            weighted_score: weighted,
            notes,
            updated_at: nowIso,
          });
        }

        const nextSubmissions = prev.submissions.map((sub) =>
          sub.id === submissionId
            ? {
                ...sub,
                status: sub.status === "OPEN" ? ("DRAFT" as const) : sub.status,
                updated_at: nowIso,
              }
            : sub
        );

        return {
          ...prev,
          scores: nextScores,
          submissions: nextSubmissions,
        };
      });

      const now = new Date();
      setLastAutoSavedAt(
        now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
    },
    []
  );

  const transitionSubmission = useCallback(
    (submissionId: string, toStatus: SubmissionStatus, notes?: string) => {
      const sub = state.submissions.find((s) => s.id === submissionId);
      if (!sub) return { ok: false, error: "Submission tidak ditemukan." };

      if (toStatus === "SUBMITTED") {
        const divInds = state.divisionIndicators.filter(
          (i) => i.division_id === sub.division_id && (i.region_id === sub.region_id || !i.region_id)
        );
        const weightCheck = validateIndicatorWeights(divInds);
        if (!weightCheck.valid) {
          return { ok: false, error: weightCheck.error };
        }
      }

      const nowIso = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        submissions: prev.submissions.map((item) => {
          if (item.id !== submissionId) return item;
          const logEntry = {
            id: `al-${Date.now()}`,
            submission_id: submissionId,
            actor_id: currentUser?.id ?? null,
            actor_name: currentUser?.name ?? "System",
            from_status: item.status,
            to_status: toStatus,
            notes,
            created_at: nowIso,
          };
          return {
            ...item,
            status: toStatus,
            revision_notes: toStatus === "REVISION_NEEDED" ? notes : item.revision_notes,
            submitted_at: toStatus === "SUBMITTED" ? nowIso : item.submitted_at,
            reviewed_by:
              toStatus === "VERIFIED_REGION" || toStatus === "REVISION_NEEDED"
                ? currentUser?.id ?? null
                : item.reviewed_by,
            reviewed_at:
              toStatus === "VERIFIED_REGION" || toStatus === "REVISION_NEEDED"
                ? nowIso
                : item.reviewed_at,
            locked_by: toStatus === "LOCKED" ? currentUser?.id ?? null : item.locked_by,
            locked_at: toStatus === "LOCKED" ? nowIso : item.locked_at,
            updated_at: nowIso,
            audit_logs: [...(item.audit_logs ?? []), logEntry],
          };
        }),
      }));
      return { ok: true };
    },
    [state.submissions, state.divisionIndicators, currentUser]
  );

  const saveDivisionIndicators = useCallback(
    (divisionId: string, regionId: string, items: KpiIndicator[]) => {
      const check = validateIndicatorWeights(items);
      if (!check.valid) {
        return { ok: false, error: check.error };
      }
      setState((prev) => {
        const others = prev.divisionIndicators.filter(
          (i) => !(i.division_id === divisionId && i.region_id === regionId)
        );
        return {
          ...prev,
          divisionIndicators: [...others, ...items],
        };
      });
      return { ok: true };
    },
    []
  );

  const saveCoreIndicators = useCallback((items: KpiIndicator[]) => {
    const check = validateIndicatorWeights(items);
    if (!check.valid) {
      return { ok: false, error: check.error };
    }
    setState((prev) => ({
      ...prev,
      coreIndicators: items,
    }));
    return { ok: true };
  }, []);

  const addStaffMember = useCallback(
    (payload: {
      name: string;
      novo_id: string;
      email: string;
      job_title: string;
      region_id: string;
      division_id: string;
    }) => {
      const novoNorm = payload.novo_id.trim().toUpperCase();
      const emailNorm = payload.email.trim().toLowerCase();
      if (!payload.name.trim() || !novoNorm || !emailNorm) {
        return { ok: false, error: "Nama, NOVO-ID, dan Email staf wajib diisi." };
      }
      if (state.users.some((u) => u.novo_id.toUpperCase() === novoNorm)) {
        return { ok: false, error: `NOVO-ID ${novoNorm} sudah terdaftar.` };
      }
      const reg = SEED_REGIONS.find((r) => r.id === payload.region_id) ?? null;
      const div = SEED_DIVISIONS.find((d) => d.id === payload.division_id) ?? null;
      const id = `u-stf-${Date.now()}`;
      const newUser: AppUser = {
        id,
        novo_id: novoNorm,
        name: payload.name.trim(),
        email: emailNorm,
        job_title: payload.job_title.trim() || `Staff ${div?.name ?? ""}`,
        is_active: true,
        roles: [
          {
            id: `ur-${Date.now()}`,
            user_id: id,
            role_type: "STAFF",
            region_id: payload.region_id,
            division_id: payload.division_id,
            is_primary: true,
            region: reg,
            division: div,
          },
        ],
      };
      setState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
      }));
      return { ok: true };
    },
    [state.users]
  );

  const togglePeriodStatus = useCallback((periodId: string) => {
    setState((prev) => ({
      ...prev,
      periods: prev.periods.map((p) =>
        p.id === periodId
          ? { ...p, status: p.status === "OPEN" ? "LOCKED" : "OPEN" }
          : p
      ),
    }));
  }, []);

  const saveAppraisal = useCallback(
    (payload: {
      period_id: string;
      staff_id: string;
      section: AppraisalSection;
      item_key: string;
      score_pct: number | null;
      text_answer: string | null;
    }) => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const idx = prev.appraisals.findIndex(
          (a) =>
            a.period_id === payload.period_id &&
            a.staff_id === payload.staff_id &&
            a.section === payload.section &&
            a.item_key === payload.item_key
        );
        const next = [...prev.appraisals];
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            score_pct: payload.score_pct,
            text_answer: payload.text_answer,
            evaluator_id: currentUser?.id ?? null,
            updated_at: nowIso,
          };
        } else {
          next.push({
            id: `apr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            period_id: payload.period_id,
            staff_id: payload.staff_id,
            evaluator_id: currentUser?.id ?? null,
            section: payload.section,
            item_key: payload.item_key,
            score_pct: payload.score_pct,
            text_answer: payload.text_answer,
            updated_at: nowIso,
          });
        }
        return { ...prev, appraisals: next };
      });
    },
    [currentUser]
  );

  const resetDemoData = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState(getInitialState());
  }, []);

  return (
    <AppContext.Provider
      value={{
        isReady,
        supabaseEnabled,
        regions: SEED_REGIONS,
        divisions: SEED_DIVISIONS,
        periods: state.periods,
        activePeriod,
        setActivePeriodId,
        users: state.users,
        currentUser,
        activeRole,
        switchRole,
        loginDemoUser,
        loginWithEmail,
        loginWithGoogle,
        signUpUser,
        logout,
        coreIndicators: state.coreIndicators,
        divisionIndicators: state.divisionIndicators,
        submissions: state.submissions,
        scores: state.scores,
        appraisals: state.appraisals,
        lastAutoSavedAt,
        upsertScore,
        ensureSubmission,
        transitionSubmission,
        saveDivisionIndicators,
        saveCoreIndicators,
        addStaffMember,
        togglePeriodStatus,
        saveAppraisal,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
