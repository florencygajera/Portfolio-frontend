import { apiRequest, hasApiConfigured } from "./client";

const LEADERBOARD_CACHE_KEY = "game-portfolio-leaderboard";

export type LeaderboardEntry = {
  name: string;
  timeMs: number;
  createdAt: string;
};

export const getCachedLeaderboard = (): LeaderboardEntry[] => {
  const raw = localStorage.getItem(LEADERBOARD_CACHE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    return Array.isArray(parsed) ? parsed.slice(0, 10) : [];
  } catch {
    return [];
  }
};

const setCachedLeaderboard = (entries: LeaderboardEntry[]): void => {
  localStorage.setItem(LEADERBOARD_CACHE_KEY, JSON.stringify(entries.slice(0, 10)));
};

export const fetchLeaderboard = async (): Promise<LeaderboardEntry[]> => {
  if (!hasApiConfigured()) {
    return getCachedLeaderboard();
  }

  try {
    const result = await apiRequest<LeaderboardEntry[]>("leaderboard");
    setCachedLeaderboard(result);
    return result;
  } catch {
    return getCachedLeaderboard();
  }
};

export const submitRaceResult = async (entry: LeaderboardEntry): Promise<boolean> => {
  const cached = getCachedLeaderboard();
  const merged = [...cached, entry]
    .sort((a, b) => a.timeMs - b.timeMs)
    .slice(0, 10);
  setCachedLeaderboard(merged);

  if (!hasApiConfigured()) {
    return false;
  }

  try {
    await apiRequest("race-results", {
      method: "POST",
      body: JSON.stringify(entry)
    });
    return true;
  } catch {
    return false;
  }
};
