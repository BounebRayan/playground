import { ExerciseType, GameMode, RankTier } from "@/generated/prisma/client";
import { BattleResult } from "./battle";

export interface SocketUser {
  id: string;
  username: string;
  elo: number;
  rankTier: RankTier;
  avatarUrl?: string | null;
}

// Client → Server
export interface ClientToServerEvents {
  "queue:join": (payload: {
    exerciseType: ExerciseType;
    gameMode: GameMode;
    elo: number;
  }) => void;
  "queue:leave": () => void;
  "battle:ready": (payload: { roomId: string }) => void;
  "battle:rep_update": (payload: {
    roomId: string;
    reps: number;
    confidence: number;
    timestamp: number;
  }) => void;
  "battle:forfeit": (payload: { roomId: string }) => void;
}

// Server → Client
export interface ServerToClientEvents {
  "queue:status": (payload: {
    position: number;
    estimatedWait: number;
    exerciseType: ExerciseType;
  }) => void;
  "queue:matched": (payload: {
    roomId: string;
    opponent: SocketUser;
  }) => void;
  "battle:countdown": (payload: { roomId: string; seconds: number }) => void;
  "battle:start": (payload: {
    roomId: string;
    startedAt: string;
    duration: number;
  }) => void;
  "battle:score_update": (payload: {
    roomId: string;
    player1Reps: number;
    player2Reps: number;
    timeRemaining: number;
  }) => void;
  "battle:end": (payload: { roomId: string; result: BattleResult }) => void;
  "rank:promoted": (payload: {
    oldRank: RankTier;
    newRank: RankTier;
    elo: number;
  }) => void;
  "achievement:unlocked": (payload: {
    slug: string;
    name: string;
    description: string;
  }) => void;
  error: (payload: { code: string; message: string }) => void;
}
