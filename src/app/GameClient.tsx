import { Suspense, useEffect } from "react";
import { GameCanvas } from "../core/rendering/GameCanvas";
import { HUD } from "../features/hud/HUD";
import { fetchLeaderboard } from "../core/api/leaderboard";
import { useGameStore } from "../core/state/gameStore";

export const GameClient = (): JSX.Element => {
  const setLeaderboard = useGameStore((state) => state.setLeaderboard);
  const setLeaderboardLoading = useGameStore((state) => state.setLeaderboardLoading);

  useEffect(() => {
    let mounted = true;

    const loadLeaderboard = async (): Promise<void> => {
      setLeaderboardLoading(true);
      const entries = await fetchLeaderboard();
      if (mounted) {
        setLeaderboard(entries);
        setLeaderboardLoading(false);
      }
    };

    void loadLeaderboard();

    return () => {
      mounted = false;
    };
  }, [setLeaderboard, setLeaderboardLoading]);

  return (
    <main className="app-root">
      <Suspense fallback={<div className="loading-overlay">Loading world...</div>}>
        <GameCanvas />
      </Suspense>
      <HUD />
    </main>
  );
};