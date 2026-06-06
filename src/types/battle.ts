import { ExerciseType, GameMode, RankTier } from "@/generated/prisma/client";

export interface BattlePlayer {
  id: string;
  username: string;
  elo: number;
  rankTier: RankTier;
  avatarUrl?: string | null;
  reps: number;
}

export interface RankChange {
  from: RankTier;
  to: RankTier;
  promoted: boolean;
}

export interface BattleResultPlayer {
  reps: number;
  eloDelta: number;
  rankChange: RankChange | null;
}

export interface BattleResult {
  winnerId: string | null;
  player1: BattleResultPlayer;
  player2: BattleResultPlayer;
  duration: number;
  isFlagged: boolean;
}

export interface QueueEntry {
  userId: string;
  exerciseType: ExerciseType;
  gameMode: GameMode;
  elo: number;
  joinedAt: number;
}
