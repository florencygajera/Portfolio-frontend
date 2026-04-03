import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { submitRaceResult } from "../api/leaderboard";
import { useGameStore } from "../state/gameStore";
import { FIXED_RACE_STEP_MS, MAX_FRAME_DELTA_MS } from "../../features/race/raceSystem";
import { WORLD_ZONES } from "../../features/world/worldData";
import { getZoneContent } from "../../features/world/zoneContent";
import { useKeyboardInput } from "../../shared/hooks/useKeyboardInput";
import { playBeep } from "../../shared/utils/audio";
import { clamp, damp, distanceSquared, normalizeAngle } from "../../shared/utils/math";

const BASE_ACCEL = 18;
const BASE_DECEL = 14;
const TURN_SPEED = 2.4;
const MAX_SPEED = 10;
const SPRINT_MAX = 14;

export const GameSystems = (): null => {
  const keyboard = useKeyboardInput();
  const interactLatchRef = useRef(false);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.1);
    const dtMs = Math.min(dt * 1000, MAX_FRAME_DELTA_MS);
    const state = useGameStore.getState();

    const input = keyboard.current;
    const moveDirection = Number(input.forward) - Number(input.backward);
    const turnDirection = Number(input.left) - Number(input.right);

    const targetMax = input.sprint ? SPRINT_MAX : MAX_SPEED;
    const accel = moveDirection !== 0 ? BASE_ACCEL : 0;
    const decel = moveDirection === 0 ? BASE_DECEL : BASE_ACCEL * 0.7;

    let speed = state.player.speed;
    if (moveDirection !== 0) {
      speed += moveDirection * accel * dt;
    } else {
      speed = damp(speed, 0, decel, dt);
    }

    speed = clamp(speed, -targetMax * 0.5, targetMax);

    const speedFactor = clamp(Math.abs(speed) / targetMax, 0.2, 1);
    const heading = normalizeAngle(
      state.player.heading + turnDirection * TURN_SPEED * speedFactor * dt
    );

    const nextX = state.player.x + Math.sin(heading) * speed * dt;
    const nextZ = state.player.z + Math.cos(heading) * speed * dt;

    const boundedX = clamp(nextX, -70, 70);
    const boundedZ = clamp(nextZ, -10, 75);

    state.setPlayer({
      x: boundedX,
      z: boundedZ,
      speed,
      heading,
      moving: Math.abs(speed) > 0.2
    });

    const playerPos = { x: boundedX, y: state.player.y, z: boundedZ };
    let nearestZone: (typeof WORLD_ZONES)[number] | null = null;
    let nearestDist = Number.POSITIVE_INFINITY;

    for (const zone of WORLD_ZONES) {
      const zonePos = { x: zone.position[0], y: zone.position[1], z: zone.position[2] };
      const distSq = distanceSquared(playerPos, zonePos);

      if (distSq <= zone.radius * zone.radius && distSq < nearestDist) {
        nearestZone = zone;
        nearestDist = distSq;
      }

      if (state.race.status === "running" && zone.type === "race_checkpoint" && zone.raceOrder) {
        if (distSq <= zone.radius * zone.radius * 0.9 && state.validateCheckpoint(zone.raceOrder)) {
          playBeep(840, 90);
        }
      }

      if (state.race.status === "running" && zone.type === "race_finish") {
        if (distSq <= zone.radius * zone.radius * 0.8) {
          const finalMs = state.finishRace();
          if (finalMs !== null) {
            playBeep(1100, 160);
            const entry = {
              name: "You",
              timeMs: Number(finalMs.toFixed(2)),
              createdAt: new Date().toISOString()
            };

            const merged = [...state.leaderboard, entry]
              .sort((a, b) => a.timeMs - b.timeMs)
              .slice(0, 10);

            state.setLeaderboard(merged);
            void submitRaceResult(entry).then((ok) => {
              useGameStore.getState().setSubmitStatus(ok ? "ok" : "failed");
            });
          }
        }
      }
    }

    if (nearestZone) {
      state.setInteraction({
        activeZoneId: nearestZone.id,
        focusedTitle: nearestZone.title,
        focusedDescription: nearestZone.description,
        hint:
          nearestZone.type === "race_start"
            ? "Press Enter to inspect or start race"
            : "Press Enter to reveal zone info"
      });
    } else {
      state.setInteraction({
        activeZoneId: null,
        focusedTitle: "",
        focusedDescription: "",
        hint: "Ride to a zone marker and press Enter"
      });
    }

    if (input.interactPressed && !interactLatchRef.current) {
      interactLatchRef.current = true;

      if (nearestZone) {
        const content = getZoneContent(nearestZone.id, nearestZone.title, nearestZone.description);

        state.setInteraction({
          revealedZoneId: nearestZone.id,
          revealedHeading: content.heading,
          revealedSummary: content.summary,
          revealedDetails: content.details,
          revealedCtaLabel: content.ctaLabel ?? "",
          revealedCtaUrl: content.ctaUrl ?? "",
          panelOpen: true
        });

        playBeep(640, 75);

        if (nearestZone.type === "race_start") {
          state.startRace(performance.now());
          state.setSubmitStatus("idle");
          playBeep(920, 120);
        }
      } else if (state.interaction.panelOpen) {
        state.setInteraction({
          panelOpen: false,
          revealedZoneId: null,
          revealedHeading: "",
          revealedSummary: "",
          revealedDetails: [],
          revealedCtaLabel: "",
          revealedCtaUrl: ""
        });
      }
    }

    if (!input.interactPressed) {
      interactLatchRef.current = false;
    }

    if (state.race.status === "running") {
      let accumulator = dtMs;
      while (accumulator >= FIXED_RACE_STEP_MS) {
        state.tickRace(FIXED_RACE_STEP_MS);
        accumulator -= FIXED_RACE_STEP_MS;
      }
    }
  });

  return null;
};