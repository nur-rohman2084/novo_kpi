"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import {
  calculateCategoryScore,
  calculateFinalScore,
  getCompetencyBreakdown,
  getPredicate,
  getPredicateMeta,
} from "@/lib/kpi-engine";
import { HISTORICAL_TREND_BY_STAFF } from "@/lib/mock-data";
import { exportReportToExcel, exportReportToPdf } from "@/lib/export-report";
import { Button, Card, StatusBadge } from "@/components/ui/primitives";
import { MonthlyTrendChart } from "@/components/charts/MonitoringCharts";
import { AppraisalSection } from "@/types/kpi";
import { Award, CheckCircle2, Download, FileSpreadsheet, FileText } from "lucide-react";

function RaporContent() {
  const searchParams = useSearchParams();
  const requestedStaffId = searchParams.get("staffId");
  const requestedTab = searchParams.get("tab");

  const {
    currentUser,
    activeRole,
    activePeriod,
    regions,
    divisions,
    users,
    coreIndicators,
    divisionIndicators,
    submissions,
    scores,
    appraisals,
    saveAppraisal,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"rapor" | "appraisal">(
    requestedTab === "appraisal" ? "appraisal" : "rapor"
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const selectableStaff = useMemo(() => {
    if (!activeRole || !currentUser) return [];
    if (activeRole.role_type === "STAFF") {
      return [currentUser];
    }
    return users.filter((u) =>
      u.roles.some(
        (r) =>
          (r.role_type === "STAFF" ||
            ((activeRole.role_type === "HOR" ||
              activeRole.role_type === "HRD_REGION" ||
              activeRole.role_type === "HRD_STAR" ||
              activeRole.role_type === "HEAD_STAR") &&
              (r.role_type === "HEAD_DIV_REGION" || r.role_type === "HRD_REGION"))) &&
          (!activeRole.region_id || r.region_id === activeRole.region_id) &&
          (!activeRole.division_id ||
            activeRole.role_type === "HOR" ||
            activeRole.role_type === "HRD_REGION" ||
            r.division_id === activeRole.division_id)
      )
    );
  }, [activeRole, currentUser, users]);

  const [selectedStaffId, setSelectedStaffId] = useState<string>(
    requestedStaffId ?? ""
  );

  useEffect(() => {
    if (requestedStaffId && selectableStaff.some((s) => s.id === requestedStaffId)) {
      setSelectedStaffId(requestedStaffId);
    } else if (selectableStaff.length > 0 && !selectableStaff.some((s) => s.id === selectedStaffId)) {
      setSelectedStaffId(selectableStaff[0].id);
    }
  }, [requestedStaffId, selectableStaff, selectedStaffId]);

  const staff = selectableStaff.find((s) => s.id === selectedStaffId) ?? selectableStaff[0];
  const staffRole = staff?.roles.find((r) => r.role_type === "STAFF") ?? staff?.roles[0];
  const reg = regions.find((r) => r.id === staffRole?.region_id);
  const div = divisions.find((d) => d.id === staffRole?.division_id);

  const sub = useMemo(() => {
    if (!staffRole) return undefined;
    return submissions.find(
      (s) =>
        s.period_id === activePeriod.id &&
        s.region_id === staffRole.region_id &&
        s.division_id === staffRole.division_id
    );
  }, [submissions, activePeriod.id, staffRole]);

  const staffScores = useMemo(() => {
    if (!sub || !staff) return [];
    return scores.filter((sc) => sc.submission_id === sub.id && sc.staff_id === staff.id);
  }, [sub, staff, scores]);

  const scoreMap = useMemo(
    () => Object.fromEntries(staffScores.map((s) => [s.indicator_id, s.achievement_pct])),
    [staffScores]
  );

  const effDivInds = useMemo(() => {
    const filtered = divisionIndicators.filter(
      (i) => i.division_id === staffRole?.division_id && (i.region_id === staffRole?.region_id || !i.region_id)
    );
    return filtered.length > 0 ? filtered : divisionIndicators;
  }, [divisionIndicators, staffRole]);

  const coreScore = staffScores.length > 0 ? calculateCategoryScore(coreIndicators, scoreMap) : 0;
  const divScore = staffScores.length > 0 ? calculateCategoryScore(effDivInds, scoreMap) : 0;
  const finalScore = staffScores.length > 0 ? calculateFinalScore(coreScore, divScore) : 0;
  const predicate = getPredicate(finalScore);
  const predicateMeta = getPredicateMeta(predicate);

  const competencies = useMemo(
    () => getCompetencyBreakdown([...coreIndicators, ...effDivInds], scoreMap),
    [coreIndicators, effDivInds, scoreMap]
  );

  const staffNote = staffScores.find((s) => s.notes)?.notes ?? "";

  const trendPoints = useMemo(() => {
    const hist = (staff && HISTORICAL_TREND_BY_STAFF[staff.id]) ?? [
      { month: "Agu", core: 76, division: 74, final: 75 },
      { month: "Sep", core: 78, division: 77, final: 77.5 },
      { month: "Okt", core: 80, division: 79, final: 79.5 },
      { month: "Nov", core: 81, division: 80, final: 80.5 },
    ];
    return [
      ...hist.map((h) => ({ month: h.month, avgScore: h.final })),
      { month: "Des", avgScore: finalScore > 0 ? finalScore : hist[hist.length - 1].final },
    ];
  }, [staff, finalScore]);

  // Appraisal fields helper
  const getAppraisalVal = (section: AppraisalSection, itemKey: string) =>
    appraisals.find(
      (a) =>
        a.period_id === "p-app" &&
        a.staff_id === staff?.id &&
        a.section === section &&
        a.item_key === itemKey
    );

  const handleSaveAppraisalField = (
    section: AppraisalSection,
    itemKey: string,
    scorePct: number | null,
    textAnswer: string | null
  ) => {
    if (!staff) return;
    saveAppraisal({
      period_id: "p-app",
      staff_id: staff.id,
      section,
      item_key: itemKey,
      score_pct: scorePct,
      text_answer: textAnswer,
    });
    setSavedNotice("Jawaban Performance Appraisal tersimpan.");
    setTimeout(() => setSavedNotice(null), 2500);
  };

  if (!staff) {
    return (
      <AppShell title="Rapor" accentWord="Individu">
        <Card>
          <p className="text-sm text-[#64748B]">Belum ada data staf pada cakupan peran ini.</p>
        </Card>
      </AppShell>
    );
  }

  const exportPayload = {
    staffName: staff.name,
    novoId: staff.novo_id,
    divisionName: div?.name ?? "-",
    regionName: reg?.name ?? "-",
    periodName: activePeriod.name,
    coreScore,
    divisionScore: divScore,
    finalScore,
    predicate,
    competencies,
    notes: staffNote,
  };

  const canEditEvaluatorAppraisal = activeRole?.role_type !== "STAFF";
  const canEditStaffFeedback =
    activeRole?.role_type === "STAFF" || activeRole?.role_type === "HEAD_DIV_REGION";

  return (
    <AppShell title="Rapor &" accentWord="Appraisal">
      <div className="space-y-5">
        {/* Top Controls: Staff Selector + Tabs + Export PDF/Excel */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {selectableStaff.length > 1 && (
              <select
                value={staff.id}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A]"
              >
                {selectableStaff.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.novo_id})
                  </option>
                ))}
              </select>
            )}

            <div className="flex rounded-xl bg-white p-1 border border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setActiveTab("rapor")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                  activeTab === "rapor"
                    ? "bg-[#215AA8] text-white"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                Rapor Bulanan & Tren
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("appraisal")}
                className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                  activeTab === "appraisal"
                    ? "bg-[#215AA8] text-white"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                Performance Appraisal 6-Bulanan
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 no-print">
            <Button
              size="sm"
              variant="outline"
              onClick={() => exportReportToExcel(exportPayload)}
            >
              <FileSpreadsheet className="h-4 w-4 text-[#166534]" />
              Export Excel (.xlsx)
            </Button>
            <Button size="sm" onClick={() => exportReportToPdf(exportPayload)}>
              <FileText className="h-4 w-4" />
              Download Rapor (PDF)
            </Button>
          </div>
        </div>

        {/* Summary Header Card */}
        <Card className="bg-gradient-to-r from-[#EDF5F7] to-white border-[#63B2ED]/50">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <StatusBadge tone="lime" className="mb-2">
                {div?.name} • {reg?.code}
              </StatusBadge>
              <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
                {staff.name}
              </h2>
              <p className="text-xs font-semibold text-[#64748B] tabular-nums">
                {staff.novo_id} • {staff.job_title} • Periode {activePeriod.name}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div>
                <p className="text-[11px] font-bold text-[#64748B]">Core Indicator</p>
                <p className="text-xl font-extrabold text-[#0F172A] tabular-nums">
                  {coreScore.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#64748B]">Division Indicator</p>
                <p className="text-xl font-extrabold text-[#0F172A] tabular-nums">
                  {divScore.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[#E2E8F0] px-4 py-2.5">
                <p className="text-[11px] font-bold text-[#64748B]">Skor Final</p>
                <p className="text-2xl font-extrabold text-[#215AA8] tabular-nums">
                  {finalScore.toFixed(1)}%
                </p>
              </div>
              <span
                className={`rounded-full px-4 py-2 text-xs font-extrabold ${predicateMeta.bgClass} ${predicateMeta.textClass}`}
              >
                {predicateMeta.label}
              </span>
            </div>
          </div>
        </Card>

        {activeTab === "rapor" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <h3 className="font-display text-lg font-semibold text-[#0F172A] mb-1">
                Tren Performa <span className="italic font-bold text-[#215AA8]">Bulan 1–5</span>
              </h3>
              <p className="text-xs text-[#64748B] mb-4">
                Rekam jejak skor final bulanan sebagai dasar evaluasi PPH.
              </p>
              <MonthlyTrendChart data={trendPoints} />
            </Card>

            <Card>
              <h3 className="font-display text-lg font-semibold text-[#0F172A] mb-1">
                Rincian Nilai per Kompetensi
              </h3>
              <p className="text-xs text-[#64748B] mb-4">
                Akumulasi Core + Division pada periode {activePeriod.name}.
              </p>
              <div className="space-y-3.5">
                {competencies.map((c) => (
                  <div key={c.competency} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0F172A]">{c.competency}</span>
                      <span className="font-bold text-[#215AA8] tabular-nums">
                        {c.achievementPct.toFixed(1)}% ({c.earnedTotal.toFixed(1)} / {c.weightTotal})
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EDF5F7] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#215AA8]"
                        style={{ width: `${Math.min(100, c.achievementPct)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {staffNote && (
                <div className="mt-5 rounded-xl bg-[#EDF5F7] p-3 text-xs text-[#0F172A]">
                  <strong className="text-[#215AA8]">Catatan Coaching / Kendala:</strong>{" "}
                  {staffNote}
                </div>
              )}
            </Card>
          </div>
        ) : (
          <div className="space-y-4">
            {savedNotice && (
              <div className="flex items-center gap-2 rounded-xl bg-[#DCFCE7] px-4 py-2.5 text-xs font-bold text-[#166534]">
                <CheckCircle2 className="h-4 w-4" />
                {savedNotice}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Section A & C: Head of Division Evaluation */}
              <Card>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                    Bagian A & C: Evaluasi Head of Division
                  </h3>
                  <StatusBadge tone="blue">6-Bulanan</StatusBadge>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Skor Kepemimpinan & Inisiatif Individu (0–100%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      disabled={!canEditEvaluatorAppraisal}
                      defaultValue={
                        getAppraisalVal("A_INDIVIDUAL", "leadership_initiative")?.score_pct ?? 85
                      }
                      onBlur={(e) =>
                        handleSaveAppraisalField(
                          "A_INDIVIDUAL",
                          "leadership_initiative",
                          Number(e.target.value),
                          getAppraisalVal("A_INDIVIDUAL", "leadership_initiative")?.text_answer ?? ""
                        )
                      }
                      className="w-32 rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Evaluasi Kinerja Individu & Rekomendasi PPH (Bagian A)
                    </label>
                    <textarea
                      rows={3}
                      disabled={!canEditEvaluatorAppraisal}
                      defaultValue={
                        getAppraisalVal("A_INDIVIDUAL", "leadership_initiative")?.text_answer ?? ""
                      }
                      onBlur={(e) =>
                        handleSaveAppraisalField(
                          "A_INDIVIDUAL",
                          "leadership_initiative",
                          getAppraisalVal("A_INDIVIDUAL", "leadership_initiative")?.score_pct ?? 85,
                          e.target.value
                        )
                      }
                      placeholder="Tuliskan apresiasi, perkembangan 6 bulan, dan rekomendasi..."
                      className="w-full rounded-[10px] border border-[#E2E8F0] p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Kontribusi terhadap Target Divisi (Bagian C)
                    </label>
                    <textarea
                      rows={2}
                      disabled={!canEditEvaluatorAppraisal}
                      defaultValue={
                        getAppraisalVal("C_DIVISION", "division_impact")?.text_answer ?? ""
                      }
                      onBlur={(e) =>
                        handleSaveAppraisalField(
                          "C_DIVISION",
                          "division_impact",
                          null,
                          e.target.value
                        )
                      }
                      placeholder="Dampak nyata pada project/event divisi selama 1 batch..."
                      className="w-full rounded-[10px] border border-[#E2E8F0] p-3 text-sm"
                    />
                  </div>
                </div>
              </Card>

              {/* Section B & D: Staff Self-Reflection & Upward Feedback */}
              <Card>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                    Bagian B & D: Refleksi & Feedback Staf
                  </h3>
                  <StatusBadge tone="lime">Self-Evaluation</StatusBadge>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Esai Refleksi Diri 6-Bulanan (Bagian B)
                    </label>
                    <textarea
                      rows={4}
                      disabled={!canEditStaffFeedback}
                      defaultValue={
                        getAppraisalVal("B_IND_FEEDBACK", "self_reflection")?.text_answer ?? ""
                      }
                      onBlur={(e) =>
                        handleSaveAppraisalField(
                          "B_IND_FEEDBACK",
                          "self_reflection",
                          null,
                          e.target.value
                        )
                      }
                      placeholder="Apa pencapaian terbesar, tantangan, dan pembelajaran Anda selama Batch 4?"
                      className="w-full rounded-[10px] border border-[#E2E8F0] p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Saran & Upward Feedback untuk Divisi / Region (Bagian D)
                    </label>
                    <textarea
                      rows={3}
                      disabled={!canEditStaffFeedback}
                      defaultValue={
                        getAppraisalVal("D_DIV_FEEDBACK", "upward_feedback")?.text_answer ?? ""
                      }
                      onBlur={(e) =>
                        handleSaveAppraisalField(
                          "D_DIV_FEEDBACK",
                          "upward_feedback",
                          null,
                          e.target.value
                        )
                      }
                      placeholder="Masukan konstruktif untuk sistem kerja divisi dan kepemimpinan..."
                      className="w-full rounded-[10px] border border-[#E2E8F0] p-3 text-sm"
                    />
                  </div>
                  <p className="text-[11px] text-[#64748B]">
                    Perubahan otomatis tersimpan saat kolom selesai diisi (blur).
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function RaporPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#EDF5F7] text-sm font-semibold text-[#64748B]">
          Memuat Rapor Individu...
        </div>
      }
    >
      <RaporContent />
    </Suspense>
  );
}
