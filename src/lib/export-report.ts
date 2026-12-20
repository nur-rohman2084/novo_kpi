"use client";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { CompetencyBreakdownItem } from "@/lib/kpi-engine";
import { Predicate } from "@/types/kpi";

export interface ReportExportPayload {
  staffName: string;
  novoId: string;
  divisionName: string;
  regionName: string;
  periodName: string;
  coreScore: number;
  divisionScore: number;
  finalScore: number;
  predicate: Predicate;
  competencies: CompetencyBreakdownItem[];
  notes: string;
}

export function exportReportToExcel(payload: ReportExportPayload) {
  const summaryRows = [
    ["NOVO CLUB BATCH 4 — RAPOR KPI INDIVIDU"],
    ["Nama Lengkap", payload.staffName],
    ["NOVO-ID", payload.novoId],
    ["Divisi", payload.divisionName],
    ["Region", payload.regionName],
    ["Periode", payload.periodName],
    ["Skor Core (%)", payload.coreScore],
    ["Skor Division (%)", payload.divisionScore],
    ["Skor Final (%)", payload.finalScore],
    ["Predikat", payload.predicate],
    ["Catatan", payload.notes || "-"],
    [],
    ["Kompetensi", "Bobot Maksimal (%)", "Skor Diperoleh", "Capaian (%)"],
    ...payload.competencies.map((c) => [
      c.competency,
      c.weightTotal,
      c.earnedTotal,
      c.achievementPct,
    ]),
  ];

  const ws = XLSX.utils.aoa_to_sheet(summaryRows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Rapor KPI");
  XLSX.writeFile(wb, `Rapor_KPI_${payload.novoId}_${payload.periodName.replace(/\s+/g, "_")}.xlsx`);
}

export function exportReportToPdf(payload: ReportExportPayload) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.setTextColor(33, 90, 168);
  doc.text("NOVO CLUB BATCH 4 — RAPOR KPI INDIVIDU", 14, 18);

  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`Nama       : ${payload.staffName} (${payload.novoId})`, 14, 28);
  doc.text(`Divisi     : ${payload.divisionName} — ${payload.regionName}`, 14, 34);
  doc.text(`Periode    : ${payload.periodName}`, 14, 40);
  doc.text(
    `Skor Final : ${payload.finalScore.toFixed(2)}% (Core: ${payload.coreScore.toFixed(1)}% | Division: ${payload.divisionScore.toFixed(1)}%) — Predikat ${payload.predicate}`,
    14,
    46
  );

  autoTable(doc, {
    startY: 54,
    head: [["Kompetensi", "Bobot (%)", "Skor Diperoleh", "Capaian (%)"]],
    body: payload.competencies.map((c) => [
      c.competency,
      `${c.weightTotal}%`,
      c.earnedTotal.toFixed(2),
      `${c.achievementPct.toFixed(1)}%`,
    ]),
    headStyles: { fillColor: [33, 90, 168] },
  });

  const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? 110;
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`Catatan Coaching/Kendala: ${payload.notes || "-"}`, 14, finalY + 10);

  doc.save(`Rapor_KPI_${payload.novoId}_${payload.periodName.replace(/\s+/g, "_")}.pdf`);
}
