import type { RankTier } from "@/types/rank";
import { RANK_THRESHOLDS, RANK_ORDER } from "./ranks";

export const DEFAULT_K_FACTOR = 32;
export const PLACEMENT_K_FACTOR = 48;
export const PLACEMENT_MATCH_COUNT = 10;

export function getRankFromElo(elo: number): RankTier {
  if (elo >= RANK_THRESHOLDS.GRANDMASTER.min) return "GRANDMASTER";
  if (elo >= RANK_THRESHOLDS.MASTER.min) return "MASTER";
  if (elo >= RANK_THRESHOLDS.DIAMOND.min) return "DIAMOND";
  if (elo >= RANK_THRESHOLDS.PLATINUM.min) return "PLATINUM";
  if (elo >= RANK_THRESHOLDS.GOLD.min) return "GOLD";
  if (elo >= RANK_THRESHOLDS.SILVER.min) return "SILVER";
  return "BRONZE";
}

export function calculateEloChange(
  playerElo: number,
  opponentElo: number,
  won: boolean,
  kFactor: number = DEFAULT_K_FACTOR
): number {
  const expectedScore =
    1 / (1 + Math.pow(10, (opponentElo - playerElo) / 400));
  const actualScore = won ? 1 : 0;
  return Math.round(kFactor * (actualScore - expectedScore));
}

export function getKFactor(totalRankedMatches: number): number {
  return totalRankedMatches < PLACEMENT_MATCH_COUNT
    ? PLACEMENT_K_FACTOR
    : DEFAULT_K_FACTOR;
}

export interface RankChangeResult {
  newElo: number;
  oldRank: RankTier;
  newRank: RankTier;
  promoted: boolean;
  demoted: boolean;
}

export function processRankChange(
  currentElo: number,
  delta: number
): RankChangeResult {
  const oldRank = getRankFromElo(currentElo);
  const newElo = Math.max(0, currentElo + delta);
  const newRank = getRankFromElo(newElo);
  const oldIndex = RANK_ORDER.indexOf(oldRank);
  const newIndex = RANK_ORDER.indexOf(newRank);

  return {
    newElo,
    oldRank,
    newRank,
    promoted: newIndex > oldIndex,
    demoted: newIndex < oldIndex,
  };
}

export function softResetElo(currentElo: number, factor: number = 0.75): number {
  const baseline = 1000;
  return Math.round(baseline + (currentElo - baseline) * factor);
}
