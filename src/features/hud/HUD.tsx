import { formatTimeMs } from "../../shared/utils/math";
import { useGameStore } from "../../core/state/gameStore";

export const HUD = () => {
  const player = useGameStore((state) => state.player);
  const race = useGameStore((state) => state.race);
  const interaction = useGameStore((state) => state.interaction);
  const leaderboard = useGameStore((state) => state.leaderboard);
  const network = useGameStore((state) => state.network);

  return (
    <>
      <section className="hud-top-left">
        <div className="hud-card">
          <label>Timer</label>
          <strong>{formatTimeMs(race.status === "finished" ? race.finalMs : race.elapsedMs)}</strong>
        </div>
        <div className="hud-card">
          <label>Speed</label>
          <strong>{Math.abs(player.speed).toFixed(1)} u/s</strong>
        </div>
      </section>

      <section className="hud-bottom-left">
        <div className="hud-hint">{interaction.hint}</div>
        {interaction.focusedTitle ? (
          <div className="hud-zone">
            <h2>{interaction.focusedTitle}</h2>
            <p>{interaction.focusedDescription}</p>
          </div>
        ) : null}
      </section>

      {interaction.panelOpen ? (
        <section className="hud-inspect-panel">
          <h2>{interaction.revealedHeading}</h2>
          <p>{interaction.revealedSummary}</p>
          <ul>
            {interaction.revealedDetails.map((detail, index) => (
              <li key={`${interaction.revealedZoneId}_${index}`}>{detail}</li>
            ))}
          </ul>
          {interaction.revealedCtaLabel && interaction.revealedCtaUrl ? (
            <a href={interaction.revealedCtaUrl} target="_blank" rel="noreferrer" className="hud-cta-link">
              {interaction.revealedCtaLabel}
            </a>
          ) : null}
        </section>
      ) : null}

      <section className="hud-right">
        <h3>Leaderboard</h3>
        {network.leaderboardLoading ? <p>Loading...</p> : null}
        <ol>
          {leaderboard.length === 0 ? <li>No race times yet.</li> : null}
          {leaderboard.map((entry, index) => (
            <li key={`${entry.createdAt}_${index}`}>
              <span>{entry.name}</span>
              <strong>{formatTimeMs(entry.timeMs)}</strong>
            </li>
          ))}
        </ol>
        {network.onlineSubmitStatus === "failed" ? (
          <p className="network-fallback">Offline mode: score saved locally.</p>
        ) : null}
      </section>

      <div className="hud-center-tip">Click scene to lock mouse camera. Enter to interact.</div>
    </>
  );
};