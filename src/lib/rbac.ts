import { RoleType, SubmissionStatus, UserRole } from "@/types/kpi";

export const ROLE_LABELS: Record<RoleType, string> = {
  HRD_STAR: "HRD Star Team",
  HEAD_STAR: "Head of Star Team",
  HEAD_DIV_STAR: "Head of Div Star Team",
  HOR: "Head of Region (HoR)",
  HRD_REGION: "HRD Region",
  HEAD_DIV_REGION: "Head of Division Region",
  STAFF: "Staff Divisi",
};

export const ROLE_DESCRIPTIONS: Record<RoleType, string> = {
  HRD_STAR: "Admin Pusat: Master User, Core KPI, Kunci Periode & Monitoring Nasional",
  HEAD_STAR: "Eksekutif: Dashboard Nasional & Keputusan PPH 6-Bulanan",
  HEAD_DIV_STAR: "Pusat Divisi: Pantau Divisi yang sama di seluruh Region",
  HOR: "Region: Pantau semua Divisi di Region-nya & beri evaluasi",
  HRD_REGION: "Region: Verifikasi bulanan (tgl 28-31) & coaching staf Region",
  HEAD_DIV_REGION: "Divisi Region: Setup staf sekali, atur Division Indicator & isi nilai",
  STAFF: "Individu: Lihat rapor bulanan & isi refleksi Appraisal 6-bulanan",
};

export interface NavItem {
  label: string;
  href: string;
  icon: "dashboard" | "grading" | "appraisal" | "indicators" | "report" | "master";
}

export function getNavItemsForRole(roleType: RoleType): NavItem[] {
  switch (roleType) {
    case "HRD_STAR":
      return [
        { label: "Dashboard Nasional", href: "/dashboard", icon: "dashboard" },
        { label: "Master Setup & Periode", href: "/master", icon: "master" },
        { label: "Rapor & Appraisal", href: "/rapor", icon: "report" },
      ];
    case "HEAD_STAR":
    case "HEAD_DIV_STAR":
      return [
        { label: "Dashboard Monitoring", href: "/dashboard", icon: "dashboard" },
        { label: "Rapor & Appraisal", href: "/rapor", icon: "report" },
      ];
    case "HOR":
    case "HRD_REGION":
      return [
        { label: "Dashboard Monitoring", href: "/dashboard", icon: "dashboard" },
        { label: "Penilaian KPI Bawahan", href: "/penilaian", icon: "grading" },
        { label: "Rapor & Appraisal", href: "/rapor", icon: "report" },
      ];
    case "HEAD_DIV_REGION":
      return [
        { label: "Dashboard Divisi", href: "/dashboard", icon: "dashboard" },
        { label: "Penilaian KPI Bulanan", href: "/penilaian", icon: "grading" },
        { label: "Indikator & Daftar Staf", href: "/penilaian?tab=setup", icon: "indicators" },
        { label: "Rapor & Appraisal", href: "/rapor", icon: "appraisal" },
      ];
    case "STAFF":
    default:
      return [
        { label: "Rapor Pribadi Saya", href: "/rapor", icon: "report" },
        { label: "Performance Appraisal", href: "/rapor?tab=appraisal", icon: "appraisal" },
      ];
  }
}

export function getDefaultRouteForRole(roleType: RoleType): string {
  if (roleType === "STAFF") return "/rapor";
  if (roleType === "HEAD_DIV_REGION") return "/penilaian";
  return "/dashboard";
}

export function formatRoleScope(role: UserRole): string {
  const base = ROLE_LABELS[role.role_type];
  const parts: string[] = [];
  if (role.division?.name) parts.push(role.division.name);
  if (role.region?.code) parts.push(role.region.code);
  return parts.length > 0 ? `${base} • ${parts.join(" ")}` : base;
}

export function canVerifyOrRequestRevision(roleType: RoleType): boolean {
  return roleType === "HRD_REGION" || roleType === "HOR" || roleType === "HRD_STAR";
}

export function canGradeDivision(roleType: RoleType): boolean {
  return roleType === "HEAD_DIV_REGION" || roleType === "HOR" || roleType === "HRD_REGION";
}

export function canLockOrReopenPeriod(roleType: RoleType): boolean {
  return roleType === "HRD_STAR";
}

export function getSubmissionStatusBadge(status: SubmissionStatus): {
  label: string;
  bgClass: string;
  textClass: string;
} {
  switch (status) {
    case "VERIFIED_REGION":
      return { label: "Verified Region", bgClass: "bg-[#DCFCE7]", textClass: "text-[#166534]" };
    case "LOCKED":
      return { label: "Locked", bgClass: "bg-[#DCFCE7]", textClass: "text-[#166534]" };
    case "SUBMITTED":
      return { label: "Submitted", bgClass: "bg-[#DBEAFE]", textClass: "text-[#1E40AF]" };
    case "DRAFT":
      return { label: "Draft", bgClass: "bg-[#FEF3C7]", textClass: "text-[#92400E]" };
    case "REVISION_NEEDED":
      return { label: "Revision Needed", bgClass: "bg-[#FEE2E2]", textClass: "text-[#991B1B]" };
    case "OPEN":
    default:
      return { label: "Open", bgClass: "bg-[#EDF5F7]", textClass: "text-[#215AA8]" };
  }
}
