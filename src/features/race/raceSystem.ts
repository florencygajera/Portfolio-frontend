export const FIXED_RACE_STEP_MS = 8.333;
export const MAX_FRAME_DELTA_MS = 100;

export const isRaceInteractionZone = (zoneId: string): boolean => {
  return zoneId === "race_start" || zoneId === "race_finish" || zoneId.startsWith("checkpoint_");
};
