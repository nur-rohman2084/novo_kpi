"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import {
  calculateCategoryScore,
  calculateFinalScore,
  getPredicate,
  getPredicateMeta,
} from "@/lib/kpi-engine";
import {
  canVerifyOrRequestRevision,
  getSubmissionStatusBadge,
} from "@/lib/rbac";
import { Button, Card, Modal, StatusBadge } from "@/components/ui/primitives";
import {
  DivisionPerformanceChart,
  MonthlyTrendChart,
} from "@/components/charts/MonitoringCharts";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Filter,
  History,
  MessageSquareWarning,
  Users,
} from "lucide-react";
import { AuditLogEntry, Predicate } from "@/types/kpi";

export default function MonitoringDashboardPage() {
  const {
    activeRole,
    activePeriod,
    regions,
    divisions,
    users,
    coreIndicators,
    divisionIndicators,
    submissions,
    scores,
    transitionSubmission,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"divisions" | "staff">("divisions");
  const [regionFilter, setRegionFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [onlyNeedsAttention, setOnlyNeedsAttention] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Revision modal state
  const [revisionTargetId, setRevisionTargetId] = useState<string | null>(null);
  const [revisionReason, setRevisionReason] = useState("");
  const [auditModalLogs, setAuditModalLogs] = useState<AuditLogEntry[] | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Scope filtering by activeRole
  const scopedRegionId = useMemo(() => {
    if (!activeRole) return null;
    if (["HRD_STAR", "HEAD_STAR", "HEAD_DIV_STAR"].includes(activeRole.role_type)) {
      return regionFilter === "ALL" ? null : regionFilter;
    }
    return activeRole.region_id;
  }, [activeRole, regionFilter]);

  const scopedDivisionId = useMemo(() => {
    if (!activeRole) return null;
    if (["HEAD_DIV_STAR", "HEAD_DIV_REGION"].includes(activeRole.role_type)) {
      return activeRole.division_id;
    }
    return null;
  }, [activeRole]);

  // Compute staff rows in scope
  const staffRows = useMemo(() => {
    const staffUsers = users.filter((u) =>
      u.roles.some(
        (r) =>
          r.role_type === "STAFF" &&
          (!scopedRegionId || r.region_id === scopedRegionId) &&
          (!scopedDivisionId || r.division_id === scopedDivisionId)
      )
    );

    return staffUsers.map((staff) => {
      const staffRole = staff.roles.find((r) => r.role_type === "STAFF") ?? staff.roles[0];
      const reg = regions.find((r) => r.id === staffRole?.region_id);
      const div = divisions.find((d) => d.id === staffRole?.division_id);

      const sub = submissions.find(
        (s) =>
          s.period_id === activePeriod.id &&
          s.region_id === staffRole?.region_id &&
          s.division_id === staffRole?.division_id
      );

      const staffScores = sub
        ? scores.filter((sc) => sc.submission_id === sub.id && sc.staff_id === staff.id)
        : [];
      const scoreMap = Object.fromEntries(
        staffScores.map((s) => [s.indicator_id, s.achievement_pct])
      );

      const divInds = divisionIndicators.filter(
        (i) =>
          i.division_id === staffRole?.division_id &&
          (i.region_id === staffRole?.region_id || !i.region_id)
      );
      // Fallback to Event Project indicators if other division doesn't have custom ones yet
      const effectiveDivInds = divInds.length > 0 ? divInds : divisionIndicators;

      const coreScore =
        staffScores.length > 0 ? calculateCategoryScore(coreIndicators, scoreMap) : 0;
      const divScore =
        staffScores.length > 0 ? calculateCategoryScore(effectiveDivInds, scoreMap) : 0;
      const finalScore =
        staffScores.length > 0 ? calculateFinalScore(coreScore, divScore) : 0;
      const predicate: Predicate = getPredicate(finalScore);
      const constraintNote = staffScores.find((s) => s.notes)?.notes ?? "—";

      return {
        staff,
        region: reg,
        division: div,
        submission: sub,
        coreScore,
        divScore,
        finalScore,
        predicate,
        hasScores: staffScores.length > 0,
        constraintNote,
      };
    });
  }, [
    users,
    scopedRegionId,
    scopedDivisionId,
    regions,
    divisions,
    submissions,
    activePeriod.id,
    scores,
    divisionIndicators,
    coreIndicators,
  ]);

  // Compute division summary rows in scope
  const divisionRows = useMemo(() => {
    const combos: { regionId: string; divisionId: string }[] = [];
    const targetRegions = scopedRegionId
      ? regions.filter((r) => r.id === scopedRegionId)
      : regions.filter((r) => r.id === "r5"); // Pilot Region 5 active first
    const targetDivisions = scopedDivisionId
      ? divisions.filter((d) => d.id === scopedDivisionId)
      : divisions;

    for (const r of targetRegions) {
      for (const d of targetDivisions) {
        const sub = submissions.find(
          (s) => s.period_id === activePeriod.id && s.region_id === r.id && s.division_id === d.id
        );
        const divStaff = staffRows.filter(
          (sr) => sr.region?.id === r.id && sr.division?.id === d.id
        );
        if (sub || divStaff.length > 0) {
          combos.push({ regionId: r.id, divisionId: d.id });
        }
      }
    }

    return combos
      .map(({ regionId, divisionId }) => {
        const reg = regions.find((r) => r.id === regionId)!;
        const div = divisions.find((d) => d.id === divisionId)!;
        const sub = submissions.find(
          (s) =>
            s.period_id === activePeriod.id &&
            s.region_id === regionId &&
            s.division_id === divisionId
        );
        const divStaff = staffRows.filter(
          (sr) => sr.region?.id === regionId && sr.division?.id === divisionId
        );
        const scoredStaff = divStaff.filter((s) => s.hasScores);
        const avgScore =
          scoredStaff.length > 0
            ? Math.round(
                (scoredStaff.reduce((acc, s) => acc + s.finalScore, 0) / scoredStaff.length) *
                  100
              ) / 100
            : 0;
        const hod = users.find((u) =>
          u.roles.some(
            (r) =>
              r.role_type === "HEAD_DIV_REGION" &&
              r.region_id === regionId &&
              r.division_id === divisionId
          )
        );
        return {
          region: reg,
          division: div,
          submission: sub,
          status: sub?.status ?? ("OPEN" as const),
          hodName: hod?.name ?? `PIC ${div.name} ${reg.code}`,
          staffCount: divStaff.length,
          scoredCount: scoredStaff.length,
          avgScore,
        };
      })
      .filter((row) => statusFilter === "ALL" || row.status === statusFilter);
  }, [
    scopedRegionId,
    scopedDivisionId,
    regions,
    divisions,
    submissions,
    activePeriod.id,
    staffRows,
    users,
    statusFilter,
  ]);

  // Executive Pulse metrics
  const pulse = useMemo(() => {
    const totalDiv = divisionRows.length;
    const submittedOrVerified = divisionRows.filter((d) =>
      ["SUBMITTED", "VERIFIED_REGION", "LOCKED"].includes(d.status)
    ).length;
    const compliancePct =
      totalDiv > 0 ? Math.round((submittedOrVerified / totalDiv) * 100) : 0;

    const scored = staffRows.filter((s) => s.hasScores);
    const avgScore =
      scored.length > 0
        ? Math.round(
            (scored.reduce((acc, s) => acc + s.finalScore, 0) / scored.length) * 100
          ) / 100
        : 0;
    const avgPredicate = getPredicate(avgScore);

    const dist = { A: 0, B: 0, C: 0, D: 0 };
    scored.forEach((s) => {
      dist[s.predicate] += 1;
    });

    return {
      totalDiv,
      submittedOrVerified,
      compliancePct,
      avgScore,
      avgPredicate,
      totalStaff: staffRows.length,
      scoredCount: scored.length,
      dist,
    };
  }, [divisionRows, staffRows]);

  // Chart data
  const trendData = useMemo(() => {
    const currentAvg = pulse.avgScore > 0 ? pulse.avgScore : 78.5;
    return [
      { month: "Agu", avgScore: 74.2 },
      { month: "Sep", avgScore: 76.8 },
      { month: "Okt", avgScore: 78.1 },
      { month: "Nov", avgScore: 79.4 },
      { month: "Des", avgScore: currentAvg },
    ];
  }, [pulse.avgScore]);

  const divisionChartData = useMemo(() => {
    return divisionRows.map((dr) => {
      const divStaff = staffRows.filter(
        (s) => s.region?.id === dr.region.id && s.division?.id === dr.division.id && s.hasScores
      );
      return {
        divisionName: `${dr.division.name} (${dr.region.code})`,
        avgScore: dr.avgScore,
        countA: divStaff.filter((s) => s.predicate === "A").length,
        countB: divStaff.filter((s) => s.predicate === "B").length,
        countC: divStaff.filter((s) => s.predicate === "C").length,
        countD: divStaff.filter((s) => s.predicate === "D").length,
      };
    });
  }, [divisionRows, staffRows]);

  const displayedStaffRows = useMemo(() => {
    if (!onlyNeedsAttention) return staffRows;
    return staffRows.filter((s) => s.hasScores && s.finalScore < 61);
  }, [staffRows, onlyNeedsAttention]);

  const canVerify = activeRole ? canVerifyOrRequestRevision(activeRole.role_type) : false;
  const isNational =
    activeRole && ["HRD_STAR", "HEAD_STAR"].includes(activeRole.role_type);

  const handleVerify = (submissionId: string, label: string) => {
    const res = transitionSubmission(
      submissionId,
      "VERIFIED_REGION",
      "Diverifikasi melalui Dashboard Monitoring HR"
    );
    if (res.ok) {
      showToast(`${label} berhasil ditandai Verified Region.`);
    } else {
      showToast(res.error ?? "Gagal memverifikasi.");
    }
  };

  const handleSubmitRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revisionTargetId || !revisionReason.trim()) return;
    const res = transitionSubmission(revisionTargetId, "REVISION_NEEDED", revisionReason.trim());
    if (res.ok) {
      showToast("Permintaan revisi dikirim ke Head of Division.");
      setRevisionTargetId(null);
      setRevisionReason("");
    }
  };

  return (
    <AppShell title="Dashboard" accentWord="Monitoring">
      <div className="space-y-6">
        {toastMsg && (
          <div className="rounded-xl border border-[#63B2ED] bg-white px-4 py-3 text-sm font-semibold text-[#215AA8] shadow-sm flex items-center justify-between">
            <span>{toastMsg}</span>
            <button
              onClick={() => setToastMsg(null)}
              className="text-xs font-bold text-[#64748B] hover:text-[#0F172A]"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Scope Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {isNational && (
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#0F172A]"
              >
                <option value="ALL">Semua Region (Nasional)</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            )}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#0F172A]"
            >
              <option value="ALL">Semua Status Submit</option>
              <option value="DRAFT">Draft</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="REVISION_NEEDED">Revision Needed</option>
              <option value="VERIFIED_REGION">Verified Region</option>
            </select>
          </div>

          {(activeRole?.role_type === "HEAD_DIV_REGION" ||
            activeRole?.role_type === "HOR" ||
            activeRole?.role_type === "HRD_REGION") && (
            <Link href="/penilaian">
              <Button size="sm">
                <ClipboardCheck className="h-4 w-4" />
                {activeRole.role_type === "HEAD_DIV_REGION"
                  ? "Buka Workspace Penilaian 1-Layar"
                  : "Buka Penilaian KPI Bawahan"}
              </Button>
            </Link>
          )}
        </div>

        {/* Layer 1: Executive Pulse */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card accentTop="cobalt">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Kepatuhan Submit
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-[#0F172A] tabular-nums">
                {pulse.submittedOrVerified} / {pulse.totalDiv}
                <span className="ml-1.5 text-sm font-semibold text-[#64748B]">Divisi</span>
              </p>
              <StatusBadge tone={pulse.compliancePct >= 75 ? "green" : "amber"}>
                {pulse.compliancePct}%
              </StatusBadge>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-[#EDF5F7] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#215AA8] transition-all"
                style={{ width: `${pulse.compliancePct}%` }}
              />
            </div>
          </Card>

          <Card accentTop="sky">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Rata-Rata Skor & Predikat
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-[#0F172A] tabular-nums">
                {pulse.avgScore.toFixed(1)}%
              </p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  getPredicateMeta(pulse.avgPredicate).bgClass
                } ${getPredicateMeta(pulse.avgPredicate).textClass}`}
              >
                {getPredicateMeta(pulse.avgPredicate).label}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#64748B]">
              Periode aktif: <strong className="text-[#0F172A]">{activePeriod.name}</strong>
            </p>
          </Card>

          <Card accentTop="lime">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Total Staf Dinilai & Distribusi
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-3xl font-extrabold text-[#0F172A] tabular-nums">
                {pulse.scoredCount} / {pulse.totalStaff}
                <span className="ml-1.5 text-sm font-semibold text-[#64748B]">Staf</span>
              </p>
              <Users className="h-5 w-5 text-[#215AA8]" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold tabular-nums">
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[#166534]">
                A: {pulse.dist.A}
              </span>
              <span className="rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-[#1E40AF]">
                B: {pulse.dist.B}
              </span>
              <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[#92400E]">
                C: {pulse.dist.C}
              </span>
              <span className="rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-[#991B1B]">
                D: {pulse.dist.D}
              </span>
            </div>
          </Card>
        </div>

        {/* Layer 2: Grafik Laporan Umum */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  Tren Skor Bulanan <span className="italic font-bold text-[#215AA8]">(Agu–Des)</span>
                </h2>
                <p className="text-xs text-[#64748B]">
                  Pemantauan stabilitas performa menjelang Appraisal 6-bulanan
                </p>
              </div>
              <StatusBadge tone="lime">Batch 4</StatusBadge>
            </div>
            <MonthlyTrendChart data={trendData} />
          </Card>

          <Card>
            <div className="mb-4">
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Performa per Divisi &{" "}
                <span className="italic font-bold text-[#215AA8]">Sebaran Predikat</span>
              </h2>
              <p className="text-xs text-[#64748B]">
                Perbandingan kesehatan antar-divisi & proporsi predikat A/B/C/D
              </p>
            </div>
            <DivisionPerformanceChart data={divisionChartData} />
          </Card>
        </div>

        {/* Layer 3: Tabel Drill-Down */}
        <Card className="p-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("divisions")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "divisions"
                    ? "bg-[#215AA8] text-white"
                    : "bg-[#EDF5F7] text-[#0F172A] hover:bg-[#DBEAFE]"
                }`}
              >
                Ringkasan Per Divisi ({divisionRows.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("staff")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "staff"
                    ? "bg-[#215AA8] text-white"
                    : "bg-[#EDF5F7] text-[#0F172A] hover:bg-[#DBEAFE]"
                }`}
              >
                Monitoring Semua Staf ({staffRows.length})
              </button>
            </div>

            {activeTab === "staff" && (
              <button
                type="button"
                onClick={() => setOnlyNeedsAttention((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  onlyNeedsAttention
                    ? "bg-[#FEE2E2] text-[#991B1B] ring-2 ring-[#991B1B]/30"
                    : "bg-[#EDF5F7] text-[#0F172A] hover:bg-[#FEE2E2]/60"
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                Perlu Perhatian (&lt; 61%)
              </button>
            )}
          </div>

          {activeTab === "divisions" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#EDF5F7] text-xs font-bold text-[#0F172A]">
                  <tr>
                    <th className="px-5 py-3">Region</th>
                    <th className="px-5 py-3">Divisi</th>
                    <th className="px-5 py-3">Head of Division</th>
                    <th className="px-5 py-3">Progress Staf</th>
                    <th className="px-5 py-3">Rata-Rata</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {divisionRows.map((row) => {
                    const badge = getSubmissionStatusBadge(row.status);
                    return (
                      <tr
                        key={`${row.region.id}-${row.division.id}`}
                        className="hover:bg-[#EDF5F7]/60 transition-colors"
                      >
                        <td className="px-5 py-3.5 font-semibold text-[#0F172A]">
                          {row.region.code}
                        </td>
                        <td className="px-5 py-3.5 font-bold text-[#215AA8]">
                          {row.division.name}
                        </td>
                        <td className="px-5 py-3.5 text-[#0F172A]">{row.hodName}</td>
                        <td className="px-5 py-3.5 tabular-nums">
                          {row.scoredCount} / {row.staffCount} Staf
                        </td>
                        <td className="px-5 py-3.5 font-bold tabular-nums">
                          {row.avgScore > 0 ? `${row.avgScore.toFixed(1)}%` : "—"}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${badge.bgClass} ${badge.textClass}`}
                          >
                            {badge.label}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {row.submission?.audit_logs && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setAuditModalLogs(row.submission!.audit_logs!)}
                                title="Lihat Audit Trail"
                              >
                                <History className="h-3.5 w-3.5" />
                              </Button>
                            )}
                            {canVerify && row.submission && row.status === "SUBMITTED" && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    handleVerify(
                                      row.submission!.id,
                                      `${row.division.name} ${row.region.code}`
                                    )
                                  }
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Verifikasi
                                </Button>
                                <Button
                                  size="sm"
                                  variant="danger"
                                  onClick={() => setRevisionTargetId(row.submission!.id)}
                                >
                                  <MessageSquareWarning className="h-3.5 w-3.5" />
                                  Revisi
                                </Button>
                              </>
                            )}
                            {canVerify &&
                              (row.status === "OPEN" ||
                                row.status === "DRAFT" ||
                                row.status === "REVISION_NEEDED") && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    showToast(
                                      `Pengingat dikirim ke ${row.hodName} (${row.division.name} ${row.region.code}).`
                                    )
                                  }
                                >
                                  <Bell className="h-3.5 w-3.5" />
                                  Remind
                                </Button>
                              )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#EDF5F7] text-xs font-bold text-[#0F172A]">
                  <tr>
                    <th className="px-5 py-3">Staf & NOVO-ID</th>
                    <th className="px-5 py-3">Divisi / Region</th>
                    <th className="px-5 py-3 text-right">Skor Core</th>
                    <th className="px-5 py-3 text-right">Skor Divisi</th>
                    <th className="px-5 py-3 text-right">Skor Final</th>
                    <th className="px-5 py-3">Predikat</th>
                    <th className="px-5 py-3">Catatan Kendala</th>
                    <th className="px-5 py-3 text-right">Rapor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {displayedStaffRows.map((row) => {
                    const meta = getPredicateMeta(row.predicate);
                    return (
                      <tr
                        key={row.staff.id}
                        className="hover:bg-[#EDF5F7]/60 transition-colors"
                      >
                        <td className="px-5 py-3.5">
                          <p className="font-bold text-[#0F172A]">{row.staff.name}</p>
                          <p className="text-xs text-[#64748B] tabular-nums">
                            {row.staff.novo_id}
                          </p>
                        </td>
                        <td className="px-5 py-3.5 text-xs font-semibold text-[#0F172A]">
                          {row.division?.name} • {row.region?.code}
                        </td>
                        <td className="px-5 py-3.5 text-right font-semibold tabular-nums">
                          {row.hasScores ? `${row.coreScore.toFixed(1)}%` : "—"}
                        </td>
                        <td className="px-5 py-3.5 text-right font-semibold tabular-nums">
                          {row.hasScores ? `${row.divScore.toFixed(1)}%` : "—"}
                        </td>
                        <td className="px-5 py-3.5 text-right font-extrabold text-[#215AA8] tabular-nums">
                          {row.hasScores ? `${row.finalScore.toFixed(1)}%` : "—"}
                        </td>
                        <td className="px-5 py-3.5">
                          {row.hasScores ? (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${meta.bgClass} ${meta.textClass}`}
                            >
                              {row.finalScore < 61 && (
                                <AlertTriangle className="h-3 w-3" />
                              )}
                              {meta.label}
                            </span>
                          ) : (
                            <StatusBadge>Belum Dinilai</StatusBadge>
                          )}
                        </td>
                        <td className="px-5 py-3.5 max-w-[240px] text-xs text-[#64748B] truncate">
                          {row.constraintNote}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link href={`/rapor?staffId=${row.staff.id}`}>
                            <Button size="sm" variant="outline">
                              Rapor <ExternalLink className="h-3 w-3" />
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Modal: Request Revision */}
      <Modal
        open={Boolean(revisionTargetId)}
        onClose={() => setRevisionTargetId(null)}
        title="Minta Revisi Penilaian"
        subtitle="Status akan berubah menjadi Revision Needed dan dicatat di Audit Trail."
      >
        <form onSubmit={handleSubmitRevision} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
              Catatan Revisi untuk Head of Division
            </label>
            <textarea
              required
              rows={3}
              value={revisionReason}
              onChange={(e) => setRevisionReason(e.target.value)}
              placeholder="Contoh: Mohon lengkapi catatan kendala pada indikator pelaksanaan hari-H."
              className="w-full rounded-[10px] border border-[#E2E8F0] p-3 text-sm focus:border-[#215AA8] focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setRevisionTargetId(null)}
            >
              Batal
            </Button>
            <Button type="submit" variant="danger">
              Kirim Permintaan Revisi
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal: Audit Trail */}
      <Modal
        open={Boolean(auditModalLogs)}
        onClose={() => setAuditModalLogs(null)}
        title="Riwayat Audit Trail"
        subtitle="Setiap perubahan status mencatat timestamp dan actor (FR-04)."
      >
        <div className="space-y-3">
          {(auditModalLogs ?? []).map((log) => (
            <div
              key={log.id}
              className="rounded-xl border border-[#E2E8F0] bg-[#EDF5F7]/60 p-3 text-xs"
            >
              <div className="flex items-center justify-between font-bold text-[#0F172A]">
                <span>
                  {log.from_status ?? "INIT"} → {log.to_status}
                </span>
                <span className="text-[#64748B] tabular-nums">
                  {new Date(log.created_at).toLocaleString("id-ID")}
                </span>
              </div>
              <p className="mt-1 text-[#215AA8] font-semibold">Actor: {log.actor_name}</p>
              {log.notes && <p className="mt-1 text-[#64748B]">{log.notes}</p>}
            </div>
          ))}
        </div>
      </Modal>
    </AppShell>
  );
}
