import { create } from "zustand";
import type { LeaderboardEntry } from "../api/leaderboard";
import { RACE_CHECKPOINT_COUNT } from "../../features/world/worldData";

export type RaceStatus = "idle" | "running" | "finished";

type PlayerState = {
  x: number;
  y: number;
  z: number;
  speed: number;
  heading: number;
  moving: boolean;
};

type CameraState = {
  yaw: number;
  pitch: number;
  distance: number;
};

type RaceState = {
  status: RaceStatus;
  elapsedMs: number;
  startMs: number;
  accumulatorMs: number;
  nextCheckpoint: number;
  finalMs: number;
};

type InteractionState = {
  activeZoneId: string | null;
  hint: string;
  focusedTitle: string;
  focusedDescription: string;
  revealedZoneId: string | null;
  revealedHeading: string;
  revealedSummary: string;
  revealedDetails: string[];
  revealedCtaLabel: string;
  revealedCtaUrl: string;
  panelOpen: boolean;
};

type NetworkState = {
  onlineSubmitStatus: "idle" | "ok" | "failed";
  leaderboardLoading: boolean;
};

type GameStore = {
  player: PlayerState;
  camera: CameraState;
  race: RaceState;
  interaction: InteractionState;
  leaderboard: LeaderboardEntry[];
  network: NetworkState;
  setPlayer: (partial: Partial<PlayerState>) => void;
  setCamera: (partial: Partial<CameraState>) => void;
  setInteraction: (partial: Partial<InteractionState>) => void;
  setLeaderboard: (entries: LeaderboardEntry[]) => void;
  setLeaderboardLoading: (value: boolean) => void;
  setSubmitStatus: (value: NetworkState["onlineSubmitStatus"]) => void;
  startRace: (startMs: number) => void;
  tickRace: (deltaMs: number) => void;
  validateCheckpoint: (order: number) => boolean;
  finishRace: () => number | null;
  resetRace: () => void;
};

const initialPlayer: PlayerState = {
  x: 0,
  y: 0.4,
  z: 2,
  speed: 0,
  heading: Math.PI,
  moving: false
};

const initialRace: RaceState = {
  status: "idle",
  elapsedMs: 0,
  startMs: 0,
  accumulatorMs: 0,
  nextCheckpoint: 1,
  finalMs: 0
};

const initialInteraction: InteractionState = {
  activeZoneId: null,
  hint: "Explore zones. Press Enter near a marker.",
  focusedTitle: "",
  focusedDescription: "",
  revealedZoneId: null,
  revealedHeading: "",
  revealedSummary: "",
  revealedDetails: [],
  revealedCtaLabel: "",
  revealedCtaUrl: "",
  panelOpen: false
};

export const useGameStore = create<GameStore>((set, get) => ({
  player: initialPlayer,
  camera: {
    yaw: Math.PI,
    pitch: 0.35,
    distance: 8
  },
  race: initialRace,
  interaction: initialInteraction,
  leaderboard: [],
  network: {
    onlineSubmitStatus: "idle",
    leaderboardLoading: false
  },
  setPlayer: (partial) =>
    set((state) => ({
      player: {
        ...state.player,
        ...partial
      }
    })),
  setCamera: (partial) =>
    set((state) => ({
      camera: {
        ...state.camera,
        ...partial
      }
    })),
  setInteraction: (partial) =>
    set((state) => ({
      interaction: {
        ...state.interaction,
        ...partial
      }
    })),
  setLeaderboard: (entries) => set({ leaderboard: entries.slice(0, 10) }),
  setLeaderboardLoading: (value) =>
    set((state) => ({
      network: {
        ...state.network,
        leaderboardLoading: value
      }
    })),
  setSubmitStatus: (value) =>
    set((state) => ({
      network: {
        ...state.network,
        onlineSubmitStatus: value
      }
    })),
  startRace: (startMs) =>
    set({
      race: {
        status: "running",
        elapsedMs: 0,
        startMs,
        accumulatorMs: 0,
        nextCheckpoint: 1,
        finalMs: 0
      }
    }),
  tickRace: (deltaMs) =>
    set((state) => {
      if (state.race.status !== "running") return state;
      return {
        race: {
          ...state.race,
          elapsedMs: state.race.elapsedMs + deltaMs,
          accumulatorMs: state.race.accumulatorMs + deltaMs
        }
      };
    }),
  validateCheckpoint: (order) => {
    const race = get().race;
    if (race.status !== "running") return false;
    if (race.nextCheckpoint !== order) return false;

    set({ race: { ...race, nextCheckpoint: race.nextCheckpoint + 1 } });
    return true;
  },
  finishRace: () => {
    const race = get().race;
    if (race.status !== "running") return null;
    if (race.nextCheckpoint <= RACE_CHECKPOINT_COUNT) {
      return null;
    }

    set({
      race: {
        ...race,
        status: "finished",
        finalMs: race.elapsedMs
      }
    });

    return race.elapsedMs;
  },
  resetRace: () =>
    set({
      race: initialRace
    })
}));