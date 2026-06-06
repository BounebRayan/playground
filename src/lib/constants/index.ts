export const APP_NAME = "FitArena";
export const APP_DESCRIPTION =
  "Competitive fitness battles with AI-powered exercise detection";

export const BATTLE_DURATION_SECONDS = 60;
export const DISCONNECT_GRACE_PERIOD_SECONDS = 10;
export const MAX_QUEUE_TIME_SECONDS = 120;

export const MATCHMAKING = {
  BASE_ELO_WINDOW: 100,
  MAX_ELO_WINDOW: 300,
  WINDOW_EXPANSION_RATE: 25,
  WINDOW_EXPANSION_INTERVAL_MS: 10_000,
  MATCH_INTERVAL_MS: 2_000,
} as const;

export const RESERVED_USERNAMES = [
  "admin",
  "fitarena",
  "system",
  "moderator",
  "support",
  "help",
];

export const SHOWCASE_ACHIEVEMENT_LIMIT = 5;
