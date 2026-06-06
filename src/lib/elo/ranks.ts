import type { RankTier } from "@/types/rank";

export const RANK_THRESHOLDS: Record<
  RankTier,
  { min: number; max: number; color: string; label: string }
> = {
  BRONZE: { min: 0, max: 999, color: "#CD7F32", label: "Bronze" },
  SILVER: { min: 1000, max: 1499, color: "#C0C0C0", label: "Silver" },
  GOLD: { min: 1500, max: 1999, color: "#FFD700", label: "Gold" },
  PLATINUM: { min: 2000, max: 2499, color: "#00D4AA", label: "Platinum" },
  DIAMOND: { min: 2500, max: 2999, color: "#00BFFF", label: "Diamond" },
  MASTER: { min: 3000, max: 3499, color: "#9B59B6", label: "Master" },
  GRANDMASTER: {
    min: 3500,
    max: Infinity,
    color: "#FF0040",
    label: "Grandmaster",
  },
};

export const RANK_ORDER: RankTier[] = [
  "BRONZE",
  "SILVER",
  "GOLD",
  "PLATINUM",
  "DIAMOND",
  "MASTER",
  "GRANDMASTER",
];

export function getEloToNextRank(elo: number): {
  current: RankTier;
  next: RankTier | null;
  progress: number;
  remaining: number;
} {
  const current = (Object.entries(RANK_THRESHOLDS).find(
    ([, t]) => elo >= t.min && elo <= t.max
  )?.[0] ?? "BRONZE") as RankTier;

  const currentIndex = RANK_ORDER.indexOf(current);
  const next = RANK_ORDER[currentIndex + 1] ?? null;

  if (!next) {
    return { current, next: null, progress: 100, remaining: 0 };
  }

  const currentMin = RANK_THRESHOLDS[current].min;
  const nextMin = RANK_THRESHOLDS[next].min;
  const progress = ((elo - currentMin) / (nextMin - currentMin)) * 100;

  return {
    current,
    next,
    progress: Math.min(100, Math.max(0, progress)),
    remaining: nextMin - elo,
  };
}
