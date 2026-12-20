import { KpiIndicator, KpiScore, Predicate } from "@/types/kpi";

export function clampAchievement(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value * 100) / 100));
}

export function validateAchievementPct(value: number): { valid: boolean; error?: string } {
  if (!Number.isFinite(value)) {
    return { valid: false, error: "Capaian harus berupa angka." };
  }
  if (value < 0 || value > 100) {
    return { valid: false, error: "Capaian (%) harus berada di rentang 0 sampai 100." };
  }
  return { valid: true };
}

/**
 * Skor Butir = Bobot (%) * (Capaian (%) / 100)
 */
export function calculateWeightedScore(weightPct: number, achievementPct: number): number {
  const safeAchievement = clampAchievement(achievementPct);
  const raw = weightPct * (safeAchievement / 100);
  return Math.round(raw * 100) / 100;
}

export function calculateCategoryScore(
  indicators: KpiIndicator[],
  scoresMap: Record<string, number>
): number {
  let total = 0;
  for (const ind of indicators) {
    const ach = scoresMap[ind.id] ?? 0;
    total += calculateWeightedScore(ind.weight_pct, ach);
  }
  return Math.round(total * 100) / 100;
}

/**
 * Skor Final = (Total Core + Total Division) / 2
 */
export function calculateFinalScore(totalCore: number, totalDivision: number): number {
  return Math.round(((totalCore + totalDivision) / 2) * 100) / 100;
}

/**
 * Predikat:
 * A >= 81%
 * B 61% - 80.99%
 * C 41% - 60.99%
 * D < 41%
 */
export function getPredicate(score: number): Predicate {
  if (score >= 81) return "A";
  if (score >= 61) return "B";
  if (score >= 41) return "C";
  return "D";
}

export function getPredicateMeta(predicate: Predicate): {
  label: string;
  description: string;
  bgClass: string;
  textClass: string;
  hexBg: string;
  hexText: string;
} {
  switch (predicate) {
    case "A":
      return {
        label: "Predikat A",
        description: "Sangat Baik (>= 81%)",
        bgClass: "bg-[#DCFCE7]",
        textClass: "text-[#166534]",
        hexBg: "#DCFCE7",
        hexText: "#166534",
      };
    case "B":
      return {
        label: "Predikat B",
        description: "Baik (61% - 80.99%)",
        bgClass: "bg-[#DBEAFE]",
        textClass: "text-[#1E40AF]",
        hexBg: "#DBEAFE",
        hexText: "#1E40AF",
      };
    case "C":
      return {
        label: "Predikat C",
        description: "Cukup (41% - 60.99%)",
        bgClass: "bg-[#FEF3C7]",
        textClass: "text-[#92400E]",
        hexBg: "#FEF3C7",
        hexText: "#92400E",
      };
    case "D":
      return {
        label: "Predikat D",
        description: "Perlu Perhatian (< 41%)",
        bgClass: "bg-[#FEE2E2]",
        textClass: "text-[#991B1B]",
        hexBg: "#FEE2E2",
        hexText: "#991B1B",
      };
  }
}

export function validateIndicatorWeights(indicators: Pick<KpiIndicator, "weight_pct">[]): {
  valid: boolean;
  totalWeight: number;
  error?: string;
} {
  const totalWeight = Math.round(
    indicators.reduce((acc, item) => acc + (Number(item.weight_pct) || 0), 0) * 100
  ) / 100;
  const valid = Math.abs(totalWeight - 100) <= 0.01;
  return {
    valid,
    totalWeight,
    error: valid
      ? undefined
      : `Total bobot wajib tepat 100% (saat ini ${totalWeight}%).`,
  };
}

export interface CompetencyBreakdownItem {
  competency: string;
  weightTotal: number;
  earnedTotal: number;
  achievementPct: number;
}

export function getCompetencyBreakdown(
  indicators: KpiIndicator[],
  scores: KpiScore[] | Record<string, number>
): CompetencyBreakdownItem[] {
  const scoreMap: Record<string, number> = Array.isArray(scores)
    ? Object.fromEntries(scores.map((s) => [s.indicator_id, s.achievement_pct]))
    : scores;

  const grouped = new Map<string, { weight: number; earned: number }>();
  for (const ind of indicators) {
    const prev = grouped.get(ind.competency) ?? { weight: 0, earned: 0 };
    const ach = scoreMap[ind.id] ?? 0;
    const earned = calculateWeightedScore(ind.weight_pct, ach);
    grouped.set(ind.competency, {
      weight: prev.weight + ind.weight_pct,
      earned: prev.earned + earned,
    });
  }

  return Array.from(grouped.entries()).map(([competency, { weight, earned }]) => ({
    competency,
    weightTotal: Math.round(weight * 100) / 100,
    earnedTotal: Math.round(earned * 100) / 100,
    achievementPct: weight > 0 ? Math.round((earned / weight) * 10000) / 100 : 0,
  }));
}
