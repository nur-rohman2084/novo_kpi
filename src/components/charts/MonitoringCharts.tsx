"use client";

import React from "react";

export interface MonthlyTrendPoint {
  month: string;
  avgScore: number;
}

export function MonthlyTrendChart({ data }: { data: MonthlyTrendPoint[] }) {
  const width = 520;
  const height = 210;
  const padX = 42;
  const padY = 24;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = data.map((d, idx) => {
    const x = padX + (data.length > 1 ? (idx / (data.length - 1)) * innerW : innerW / 2);
    const clamped = Math.max(40, Math.min(100, d.avgScore));
    const y = padY + ((100 - clamped) / 60) * innerH;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${padY + innerH} L ${points[0].x.toFixed(1)} ${padY + innerH} Z`
      : "";

  const yTicks = [100, 81, 61, 40];

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[340px]">
        <defs>
          <linearGradient id="novoTrendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#63B2ED" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#63B2ED" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = padY + ((100 - tick) / 60) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={tick === 81 ? "#16A34A" : tick === 61 ? "#F59E0B" : "#E2E8F0"}
                strokeDasharray={tick === 81 || tick === 61 ? "4 4" : undefined}
                strokeWidth={1}
              />
              <text
                x={padX - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#64748B] text-[10px] font-semibold tabular-nums"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#novoTrendFill)" />}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#215AA8"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {points.map((p) => (
          <g key={p.month}>
            <circle
              cx={p.x}
              cy={p.y}
              r={5}
              fill="#FFFFFF"
              stroke="#215AA8"
              strokeWidth={3}
            />
            <text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              className="fill-[#0F172A] text-[11px] font-bold tabular-nums"
            >
              {p.avgScore.toFixed(1)}%
            </text>
            <text
              x={p.x}
              y={height - 4}
              textAnchor="middle"
              className="fill-[#64748B] text-[11px] font-semibold"
            >
              {p.month}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export interface DivisionPerformanceBar {
  divisionName: string;
  avgScore: number;
  countA: number;
  countB: number;
  countC: number;
  countD: number;
}

export function DivisionPerformanceChart({ data }: { data: DivisionPerformanceBar[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-44 items-center justify-center text-xs text-[#64748B]">
        Belum ada data divisi pada cakupan ini.
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      {data.map((d) => {
        const total = d.countA + d.countB + d.countC + d.countD;
        return (
          <div key={d.divisionName} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0F172A]">{d.divisionName}</span>
              <span className="font-bold text-[#215AA8] tabular-nums">
                {d.avgScore > 0 ? `${d.avgScore.toFixed(1)}%` : "—"} ({total} Staf)
              </span>
            </div>
            {/* Score bar */}
            <div className="h-3 w-full rounded-full bg-[#EDF5F7] overflow-hidden flex">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(100, d.avgScore)}%`,
                  background:
                    d.avgScore >= 81
                      ? "#215AA8"
                      : d.avgScore >= 61
                      ? "#63B2ED"
                      : "#F59E0B",
                }}
              />
            </div>
            {/* Predicate distribution pills */}
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold tabular-nums">
              <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[#166534]">
                A: {d.countA}
              </span>
              <span className="rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[#1E40AF]">
                B: {d.countB}
              </span>
              <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[#92400E]">
                C: {d.countC}
              </span>
              <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[#991B1B]">
                D: {d.countD}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
