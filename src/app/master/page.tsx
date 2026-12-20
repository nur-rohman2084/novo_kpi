"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { getSubmissionStatusBadge } from "@/lib/rbac";
import { Button, Card, StatusBadge } from "@/components/ui/primitives";
import { Lock, RotateCcw, Unlock } from "lucide-react";

export default function MasterSetupPage() {
  const {
    periods,
    togglePeriodStatus,
    submissions,
    regions,
    divisions,
    transitionSubmission,
    coreIndicators,
    resetDemoData,
  } = useApp();

  const [msg, setMsg] = useState<string | null>(null);

  return (
    <AppShell title="Master Setup" accentWord="HRD Star">
      <div className="space-y-6">
        {msg && (
          <div className="rounded-xl bg-[#DCFCE7] px-4 py-3 text-xs font-bold text-[#166534]">
            {msg}
          </div>
        )}

        {/* Evaluation Periods */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Jadwal Periode Evaluasi Batch 4
              </h2>
              <p className="text-xs text-[#64748B]">
                Buka atau kunci periode bulanan (tgl 28–31) dan periode Appraisal 6-bulanan.
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={resetDemoData}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset Data Pilot
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#EDF5F7] text-xs font-bold text-[#0F172A]">
                <tr>
                  <th className="px-4 py-2.5">Periode</th>
                  <th className="px-4 py-2.5">Tipe</th>
                  <th className="px-4 py-2.5">Rentang Tanggal</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {periods.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-bold text-[#0F172A]">{p.name}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#64748B]">
                      {p.type}
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums text-[#64748B]">
                      {p.start_date} s.d. {p.due_date}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={p.status === "OPEN" ? "green" : "neutral"}>
                        {p.status}
                      </StatusBadge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        size="sm"
                        variant={p.status === "OPEN" ? "outline" : "primary"}
                        onClick={() => {
                          togglePeriodStatus(p.id);
                          setMsg(`Status periode ${p.name} diperbarui.`);
                        }}
                      >
                        {p.status === "OPEN" ? (
                          <>
                            <Lock className="h-3.5 w-3.5" /> Kunci Periode
                          </>
                        ) : (
                          <>
                            <Unlock className="h-3.5 w-3.5" /> Buka Periode
                          </>
                        )}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Override / Lock Submissions */}
        <Card>
          <h2 className="font-display text-lg font-semibold text-[#0F172A] mb-1">
            Kontrol Status Submission Nasional
          </h2>
          <p className="text-xs text-[#64748B] mb-4">
            HRD Star Team dapat mengunci final (`LOCKED`) atau membuka kembali (`DRAFT`) laporan divisi.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#EDF5F7] text-xs font-bold text-[#0F172A]">
                <tr>
                  <th className="px-4 py-2.5">Region</th>
                  <th className="px-4 py-2.5">Divisi</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Override HRD Star</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {submissions.map((sub) => {
                  const reg = regions.find((r) => r.id === sub.region_id);
                  const div = divisions.find((d) => d.id === sub.division_id);
                  const badge = getSubmissionStatusBadge(sub.status);
                  return (
                    <tr key={sub.id}>
                      <td className="px-4 py-3 font-semibold">{reg?.code}</td>
                      <td className="px-4 py-3 font-bold text-[#215AA8]">{div?.name}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${badge.bgClass} ${badge.textClass}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            transitionSubmission(sub.id, "DRAFT", "Reopen oleh HRD Star Team");
                            setMsg(`${div?.name} ${reg?.code} dibuka kembali (DRAFT).`);
                          }}
                        >
                          Reopen Draft
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => {
                            transitionSubmission(sub.id, "LOCKED", "Dikunci final oleh HRD Star Team");
                            setMsg(`${div?.name} ${reg?.code} dikunci final (LOCKED).`);
                          }}
                        >
                          Lock Final
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Core Indicator Summary */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Core Indicator Nasional ({coreIndicators.length} Butir Terkunci)
              </h2>
              <p className="text-xs text-[#64748B]">
                Total Bobot: 100% — berlaku seragam untuk seluruh Region & Divisi.
              </p>
            </div>
            <StatusBadge tone="green">Terkunci HRD Star</StatusBadge>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
