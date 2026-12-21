"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import {
  calculateCategoryScore,
  calculateFinalScore,
  calculateWeightedScore,
  getPredicate,
  getPredicateMeta,
  validateAchievementPct,
  validateIndicatorWeights,
} from "@/lib/kpi-engine";
import { getSubmissionStatusBadge } from "@/lib/rbac";
import { Button, Card, Modal, StatusBadge } from "@/components/ui/primitives";
import { KpiIndicator } from "@/types/kpi";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  Plus,
  Save,
  Send,
  SlidersHorizontal,
  UserPlus,
} from "lucide-react";

const COMPETENCY_ORDER = [
  "Planning",
  "Execution",
  "Result",
  "Team Coordination",
  "Absence",
];

export default function PenilaianKpiPage() {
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
    lastAutoSavedAt,
    ensureSubmission,
    upsertScore,
    transitionSubmission,
    saveDivisionIndicators,
    addStaffMember,
  } = useApp();

  const targetRegionId = activeRole?.region_id ?? "r5";
  const isHor = activeRole?.role_type === "HOR";
  const isHrdRegion = activeRole?.role_type === "HRD_REGION";
  const targetDivisionId = isHor
    ? "d-bph"
    : isHrdRegion
    ? "d-hr"
    : activeRole?.division_id ?? "d-ep";

  const regionObj = regions.find((r) => r.id === targetRegionId);
  const divisionObj = divisions.find((d) => d.id === targetDivisionId);

  // Evaluatees saved for this role + region:
  // - HOR grades: HODs (HEAD_DIV_REGION), HRD_REGION, BPH Staff (Secretary & Treasurer), & PIC Kota
  // - HRD_REGION grades: HR Staff (STAFF in d-hr)
  // - HEAD_DIV_REGION grades: Staff in their own division & region
  const divisionStaff = useMemo(() => {
    if (isHor) {
      return users.filter((u) =>
        u.roles.some(
          (r) =>
            r.region_id === targetRegionId &&
            (r.role_type === "HEAD_DIV_REGION" ||
              r.role_type === "HRD_REGION" ||
              (r.role_type === "STAFF" &&
                (r.division_id === "d-bph" || r.division_id === "d-pic")))
        )
      );
    }
    return users.filter((u) =>
      u.roles.some(
        (r) =>
          r.role_type === "STAFF" &&
          r.region_id === targetRegionId &&
          r.division_id === targetDivisionId
      )
    );
  }, [users, isHor, targetRegionId, targetDivisionId]);

  const [selectedStaffId, setSelectedStaffId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"CORE" | "DIVISION">("CORE");
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Modals: Staff Management & Division Indicator Setup
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [newStaffName, setNewStaffName] = useState("");
  const [newStaffNovoId, setNewStaffNovoId] = useState("");
  const [newStaffEmail, setNewStaffEmail] = useState("");
  const [newStaffTitle, setNewStaffTitle] = useState("Staff Event Project");

  const [indModalOpen, setIndModalOpen] = useState(false);
  const [draftDivIndicators, setDraftDivIndicators] = useState<KpiIndicator[]>([]);
  const [indError, setIndError] = useState<string | null>(null);

  useEffect(() => {
    if (divisionStaff.length > 0 && !divisionStaff.some((s) => s.id === selectedStaffId)) {
      setSelectedStaffId(divisionStaff[0].id);
    }
  }, [divisionStaff, selectedStaffId]);

  const currentSubmission = useMemo(() => {
    return submissions.find(
      (s) =>
        s.period_id === activePeriod.id &&
        s.region_id === targetRegionId &&
        s.division_id === targetDivisionId
    );
  }, [submissions, activePeriod.id, targetRegionId, targetDivisionId]);

  const activeDivIndicators = useMemo(() => {
    const filtered = divisionIndicators.filter(
      (i) => i.division_id === targetDivisionId && (i.region_id === targetRegionId || !i.region_id)
    );
    return filtered.length > 0 ? filtered : divisionIndicators;
  }, [divisionIndicators, targetDivisionId, targetRegionId]);

  const selectedStaff = divisionStaff.find((s) => s.id === selectedStaffId) ?? divisionStaff[0];

  const isReadOnly =
    activePeriod.status === "LOCKED" ||
    currentSubmission?.status === "VERIFIED_REGION" ||
    currentSubmission?.status === "LOCKED";

  // Map scores for selected staff
  const staffScoreMap = useMemo(() => {
    if (!currentSubmission || !selectedStaff) return {};
    const rows = scores.filter(
      (sc) => sc.submission_id === currentSubmission.id && sc.staff_id === selectedStaff.id
    );
    return Object.fromEntries(rows.map((r) => [r.indicator_id, r.achievement_pct]));
  }, [currentSubmission, selectedStaff, scores]);

  const staffNote = useMemo(() => {
    if (!currentSubmission || !selectedStaff) return "";
    const row = scores.find(
      (sc) => sc.submission_id === currentSubmission.id && sc.staff_id === selectedStaff.id && sc.notes
    );
    return row?.notes ?? "";
  }, [currentSubmission, selectedStaff, scores]);

  const liveCoreScore = useMemo(
    () => calculateCategoryScore(coreIndicators, staffScoreMap),
    [coreIndicators, staffScoreMap]
  );
  const liveDivScore = useMemo(
    () => calculateCategoryScore(activeDivIndicators, staffScoreMap),
    [activeDivIndicators, staffScoreMap]
  );
  const liveFinalScore = useMemo(
    () => calculateFinalScore(liveCoreScore, liveDivScore),
    [liveCoreScore, liveDivScore]
  );
  const livePredicate = getPredicate(liveFinalScore);
  const predicateMeta = getPredicateMeta(livePredicate);

  const filledStaffCount = useMemo(() => {
    if (!currentSubmission) return 0;
    return divisionStaff.filter((stf) =>
      scores.some((sc) => sc.submission_id === currentSubmission.id && sc.staff_id === stf.id)
    ).length;
  }, [divisionStaff, scores, currentSubmission]);

  const handleAchievementChange = (indicatorId: string, rawVal: string) => {
    if (!selectedStaff || isReadOnly) return;
    const num = rawVal === "" ? 0 : Number(rawVal);
    const check = validateAchievementPct(num);
    if (!check.valid) {
      setFeedbackMsg({ type: "err", text: check.error ?? "Nilai harus 0–100." });
      return;
    }
    setFeedbackMsg(null);
    const sub =
      currentSubmission ?? ensureSubmission(activePeriod.id, targetDivisionId, targetRegionId);
    upsertScore(sub.id, selectedStaff.id, indicatorId, num);
  };

  const handleNoteChange = (noteVal: string) => {
    if (!selectedStaff || isReadOnly) return;
    const sub =
      currentSubmission ?? ensureSubmission(activePeriod.id, targetDivisionId, targetRegionId);
    const firstInd = coreIndicators[0];
    if (!firstInd) return;
    const currentAch = staffScoreMap[firstInd.id] ?? 0;
    upsertScore(sub.id, selectedStaff.id, firstInd.id, currentAch, noteVal);
  };

  const handleSubmitKpi = () => {
    const sub =
      currentSubmission ?? ensureSubmission(activePeriod.id, targetDivisionId, targetRegionId);
    const res = transitionSubmission(
      sub.id,
      "SUBMITTED",
      `Disubmit untuk ${divisionStaff.length} staf`
    );
    if (!res.ok) {
      setFeedbackMsg({ type: "err", text: res.error ?? "Gagal submit KPI." });
    } else {
      setFeedbackMsg({
        type: "ok",
        text: "KPI Bulanan berhasil disubmit ke HRD Region & HoR untuk verifikasi!",
      });
    }
  };

  const handleNextStaff = () => {
    if (!selectedStaff || divisionStaff.length === 0) return;
    const idx = divisionStaff.findIndex((s) => s.id === selectedStaff.id);
    const nextIdx = (idx + 1) % divisionStaff.length;
    setSelectedStaffId(divisionStaff[nextIdx].id);
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addStaffMember({
      name: newStaffName,
      novo_id: newStaffNovoId,
      email: newStaffEmail,
      job_title: newStaffTitle,
      region_id: targetRegionId,
      division_id: targetDivisionId,
    });
    if (!res.ok) {
      setFeedbackMsg({ type: "err", text: res.error ?? "Gagal menambah staf." });
      return;
    }
    setNewStaffName("");
    setNewStaffNovoId("");
    setNewStaffEmail("");
    setStaffModalOpen(false);
    setFeedbackMsg({
      type: "ok",
      text: "Staf baru berhasil ditambahkan dan tersimpan untuk 1 periode penuh.",
    });
  };

  const openIndicatorModal = () => {
    setDraftDivIndicators(activeDivIndicators.map((i) => ({ ...i })));
    setIndError(null);
    setIndModalOpen(true);
  };

  const draftWeightCheck = useMemo(
    () => validateIndicatorWeights(draftDivIndicators),
    [draftDivIndicators]
  );

  const handleSaveIndicators = () => {
    const res = saveDivisionIndicators(targetDivisionId, targetRegionId, draftDivIndicators);
    if (!res.ok) {
      setIndError(res.error ?? "Total bobot wajib 100%.");
      return;
    }
    setIndModalOpen(false);
    setFeedbackMsg({
      type: "ok",
      text: "Division Indicator berhasil diperbarui (Total bobot = 100%).",
    });
  };

  const displayedIndicators = activeTab === "CORE" ? coreIndicators : activeDivIndicators;
  const statusBadge = getSubmissionStatusBadge(currentSubmission?.status ?? "OPEN");

  return (
    <AppShell title="Penilaian KPI" accentWord="1-Layar">
      <div className="space-y-4">
        {/* Sticky Action Header Bar */}
        <Card className="sticky top-[68px] z-20 p-4 border-[#63B2ED]/40 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  {divisionObj?.name} • {regionObj?.name}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${statusBadge.bgClass} ${statusBadge.textClass}`}
                  >
                    {statusBadge.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] tabular-nums">
                    <Save className="h-3.5 w-3.5 text-[#215AA8]" />
                    {lastAutoSavedAt
                      ? `Auto-saved ${lastAutoSavedAt} WIB`
                      : "Auto-save aktif"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={openIndicatorModal}
                disabled={isReadOnly}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Division Indicator (15)
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStaffModalOpen(true)}
              >
                <UserPlus className="h-3.5 w-3.5" />+ Kelola Daftar Staf
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleSubmitKpi}
                disabled={isReadOnly || divisionStaff.length === 0}
              >
                <Send className="h-3.5 w-3.5" />
                Submit KPI
              </Button>
            </div>
          </div>

          {currentSubmission?.status === "REVISION_NEEDED" && currentSubmission.revision_notes && (
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#FEE2E2] px-3 py-2 text-xs font-semibold text-[#991B1B]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>Catatan Revisi HRD Region: {currentSubmission.revision_notes}</span>
            </div>
          )}

          {feedbackMsg && (
            <div
              className={`mt-3 rounded-xl px-3 py-2 text-xs font-bold ${
                feedbackMsg.type === "ok"
                  ? "bg-[#DCFCE7] text-[#166534]"
                  : "bg-[#FEE2E2] text-[#991B1B]"
              }`}
            >
              {feedbackMsg.text}
            </div>
          )}
        </Card>

        {/* Staff Selector Strip (Saved for full period - zero re-entry) */}
        <Card className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-xs font-bold text-[#0F172A]">
              {isHor
                ? "Pilih Bawahan Langsung HoR (HOD, HRD, Secretary, Treasurer & PIC):"
                : isHrdRegion
                ? "Pilih Staf Divisi HR (Tersimpan 1 Periode Batch 4):"
                : "Pilih Staf (Tersimpan 1 Periode Batch 4):"}
            </p>
            <span className="text-xs font-bold text-[#215AA8] tabular-nums">
              Progress: {filledStaffCount} / {divisionStaff.length} terisi
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {divisionStaff.map((stf) => {
              const isSelected = stf.id === selectedStaff?.id;
              const hasFilled = currentSubmission
                ? scores.some(
                    (sc) => sc.submission_id === currentSubmission.id && sc.staff_id === stf.id
                  )
                : false;
              return (
                <button
                  key={stf.id}
                  type="button"
                  onClick={() => setSelectedStaffId(stf.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#215AA8] text-white shadow-xs"
                      : hasFilled
                      ? "bg-[#DCFCE7] text-[#166534] hover:brightness-95"
                      : "bg-[#EDF5F7] text-[#0F172A] hover:bg-[#DBEAFE]"
                  }`}
                >
                  {hasFilled && <Check className="h-3.5 w-3.5" />}
                  {stf.name}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Live Score Banner */}
        {selectedStaff && (
          <div className="rounded-2xl border border-[#63B2ED]/50 bg-gradient-to-r from-[#EDF5F7] to-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Biodata Tersimpan (Tanpa Input Ulang)
                </p>
                <h2 className="font-display text-xl font-semibold text-[#0F172A] mt-0.5">
                  {selectedStaff.name}
                </h2>
                <p className="text-xs font-semibold text-[#215AA8] tabular-nums">
                  {selectedStaff.novo_id} • {selectedStaff.job_title} • {regionObj?.code}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="text-right">
                  <p className="text-[11px] font-bold text-[#64748B]">Skor Core</p>
                  <p className="text-lg font-extrabold text-[#0F172A] tabular-nums">
                    {liveCoreScore.toFixed(1)}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-bold text-[#64748B]">Skor Division</p>
                  <p className="text-lg font-extrabold text-[#0F172A] tabular-nums">
                    {liveDivScore.toFixed(1)}%
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#E2E8F0] px-4 py-2 text-right">
                  <p className="text-[11px] font-bold text-[#64748B]">Skor Final</p>
                  <p className="text-2xl font-extrabold text-[#215AA8] tabular-nums">
                    {liveFinalScore.toFixed(1)}%
                  </p>
                </div>
                <div
                  className={`rounded-full px-4 py-2 text-xs font-extrabold ${predicateMeta.bgClass} ${predicateMeta.textClass}`}
                >
                  {predicateMeta.label}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs: Core Indicator (17) & Division Indicator (15) */}
        <Card className="p-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] px-5 py-3.5 bg-white">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("CORE")}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "CORE"
                    ? "bg-[#215AA8] text-white"
                    : "bg-[#EDF5F7] text-[#0F172A] hover:bg-[#DBEAFE]"
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                A. Core Indicator ({coreIndicators.length} Butir)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("DIVISION")}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "DIVISION"
                    ? "bg-[#215AA8] text-white"
                    : "bg-[#EDF5F7] text-[#0F172A] hover:bg-[#DBEAFE]"
                }`}
              >
                B. Division Indicator ({activeDivIndicators.length} Butir)
              </button>
            </div>
            <span className="text-xs font-semibold text-[#64748B]">
              Rumus: Bobot (%) × (Capaian % / 100)
            </span>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {COMPETENCY_ORDER.map((comp) => {
              const items = displayedIndicators.filter((i) => i.competency === comp);
              if (items.length === 0) return null;
              const compWeight = items.reduce((acc, i) => acc + i.weight_pct, 0);

              return (
                <div key={comp} className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#215AA8]">
                      Kompetensi: {comp}
                    </h3>
                    <StatusBadge tone="neutral">Bobot Kelompok: {compWeight}%</StatusBadge>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#EDF5F7] text-xs font-bold text-[#0F172A]">
                        <tr>
                          <th className="px-3 py-2.5 w-10">#</th>
                          <th className="px-3 py-2.5">Butir Indikator</th>
                          <th className="px-3 py-2.5 text-right w-24">Target</th>
                          <th className="px-3 py-2.5 text-right w-24">Bobot</th>
                          <th className="px-3 py-2.5 text-right w-32">Capaian (%)</th>
                          <th className="px-3 py-2.5 text-right w-28">Skor Akhir</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {items.map((ind) => {
                          const ach = staffScoreMap[ind.id] ?? 0;
                          const weighted = calculateWeightedScore(ind.weight_pct, ach);
                          return (
                            <tr key={ind.id} className="hover:bg-[#EDF5F7]/50">
                              <td className="px-3 py-2.5 text-xs font-bold text-[#64748B] tabular-nums">
                                {ind.sort_order}
                              </td>
                              <td className="px-3 py-2.5 text-sm text-[#0F172A]">
                                {ind.description}
                              </td>
                              <td className="px-3 py-2.5 text-right text-xs font-semibold text-[#64748B] tabular-nums">
                                {ind.target_pct}%
                              </td>
                              <td className="px-3 py-2.5 text-right text-xs font-bold text-[#0F172A] tabular-nums">
                                {ind.weight_pct}%
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <input
                                  type="number"
                                  min={0}
                                  max={100}
                                  step="1"
                                  disabled={isReadOnly}
                                  value={ach}
                                  onChange={(e) =>
                                    handleAchievementChange(ind.id, e.target.value)
                                  }
                                  className="w-[88px] rounded-[10px] border border-[#E2E8F0] px-2.5 py-1.5 text-right text-sm font-bold text-[#0F172A] tabular-nums focus:border-[#215AA8] focus:outline-none focus:ring-2 focus:ring-[#63B2ED]/30 disabled:bg-[#EDF5F7]"
                                />
                              </td>
                              <td className="px-3 py-2.5 text-right text-sm font-extrabold text-[#215AA8] tabular-nums">
                                {weighted.toFixed(2)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Catatan Kendala & Next Staff Footer */}
          <div className="border-t border-[#E2E8F0] bg-[#EDF5F7]/50 p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex-1">
              <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                Catatan Kendala / Coaching Staf ({selectedStaff?.name})
              </label>
              <input
                type="text"
                disabled={isReadOnly}
                value={staffNote}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Catat kendala lapangan atau poin apresiasi untuk HRD Region..."
                className="w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm focus:border-[#215AA8] focus:outline-none"
              />
            </div>
            <Button type="button" onClick={handleNextStaff}>
              Lanjut ke Staff Berikutnya
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>

      {/* Modal: Kelola Daftar Staf (1x per periode) */}
      <Modal
        open={staffModalOpen}
        onClose={() => setStaffModalOpen(false)}
        title="Kelola Daftar Staf Divisi"
        subtitle="Biodata staf yang ditambahkan akan tersimpan otomatis selama 1 periode Batch 4."
      >
        <form onSubmit={handleAddStaff} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-1">
              Nama Lengkap Staf
            </label>
            <input
              type="text"
              required
              value={newStaffName}
              onChange={(e) => setNewStaffName(e.target.value)}
              placeholder="cth. Rina Marlina"
              className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">
                NOVO-ID (Unik)
              </label>
              <input
                type="text"
                required
                value={newStaffNovoId}
                onChange={(e) => setNewStaffNovoId(e.target.value)}
                placeholder="NOVO4-31894"
                className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm uppercase tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0F172A] mb-1">
                Jabatan / Area
              </label>
              <input
                type="text"
                value={newStaffTitle}
                onChange={(e) => setNewStaffTitle(e.target.value)}
                className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-1">
              Email Staf
            </label>
            <input
              type="email"
              required
              value={newStaffEmail}
              onChange={(e) => setNewStaffEmail(e.target.value)}
              placeholder="rina.marlina@novoclub.id"
              className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setStaffModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit">
              <Plus className="h-4 w-4" /> Simpan Staf
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal: Setup Division Indicator (Total Bobot Wajib 100%) */}
      <Modal
        open={indModalOpen}
        onClose={() => setIndModalOpen(false)}
        title="Setup Division Indicator"
        subtitle="Sesuaikan butir & bobot divisi. Sistem wajib memvalidasi total bobot tepat 100%."
        maxWidth="max-w-3xl"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-[#EDF5F7] px-4 py-2.5">
            <span className="text-xs font-bold text-[#0F172A]">
              Total Bobot Indikator Divisi:
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold tabular-nums ${
                draftWeightCheck.valid
                  ? "bg-[#DCFCE7] text-[#166534]"
                  : "bg-[#FEE2E2] text-[#991B1B]"
              }`}
            >
              {draftWeightCheck.valid && <CheckCircle2 className="h-3.5 w-3.5" />}
              {draftWeightCheck.totalWeight}% / 100%
            </span>
          </div>

          {indError && (
            <div className="rounded-xl bg-[#FEE2E2] px-3 py-2 text-xs font-bold text-[#991B1B]">
              {indError}
            </div>
          )}

          <div className="max-h-[50vh] overflow-y-auto space-y-2 pr-1">
            {draftDivIndicators.map((ind, idx) => (
              <div
                key={ind.id}
                className="grid grid-cols-12 items-center gap-2 rounded-xl border border-[#E2E8F0] p-2.5 text-xs"
              >
                <span className="col-span-2 font-bold text-[#215AA8]">{ind.competency}</span>
                <input
                  type="text"
                  value={ind.description}
                  onChange={(e) => {
                    const next = [...draftDivIndicators];
                    next[idx] = { ...next[idx], description: e.target.value };
                    setDraftDivIndicators(next);
                  }}
                  className="col-span-8 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                />
                <div className="col-span-2 flex items-center gap-1">
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={ind.weight_pct}
                    onChange={(e) => {
                      const next = [...draftDivIndicators];
                      next[idx] = { ...next[idx], weight_pct: Number(e.target.value) || 0 };
                      setDraftDivIndicators(next);
                    }}
                    className="w-full rounded-lg border border-[#E2E8F0] px-2 py-1.5 text-right font-bold tabular-nums"
                  />
                  <span className="font-bold text-[#64748B]">%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8F0]">
            <Button type="button" variant="outline" onClick={() => setIndModalOpen(false)}>
              Batal
            </Button>
            <Button
              type="button"
              onClick={handleSaveIndicators}
              disabled={!draftWeightCheck.valid}
            >
              Simpan Indikator (100%)
            </Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
