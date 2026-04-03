export type ZoneType =
  | "profile"
  | "education"
  | "experience"
  | "projects"
  | "skills"
  | "timeline"
  | "achievements"
  | "contact"
  | "race_start"
  | "race_checkpoint"
  | "race_finish";

export type WorldZone = {
  id: string;
  title: string;
  description: string;
  position: [number, number, number];
  radius: number;
  color: string;
  type: ZoneType;
  link?: string;
  raceOrder?: number;
};

export const WORLD_ZONES: WorldZone[] = [
  {
    id: "camp",
    title: "Camp",
    description: "Profile intro and developer identity.",
    position: [0, 0, 0],
    radius: 4,
    color: "#ff9f43",
    type: "profile"
  },
  {
    id: "university",
    title: "University",
    description: "Education milestones and coursework.",
    position: [-30, 0, -10],
    radius: 5,
    color: "#00d2d3",
    type: "education"
  },
  {
    id: "internship_hub",
    title: "Internship Buildings",
    description: "Work experience and impact stories.",
    position: [30, 0, -12],
    radius: 6,
    color: "#54a0ff",
    type: "experience"
  },
  {
    id: "ai_lab",
    title: "AI Lab",
    description: "Project demos and architecture notes.",
    position: [18, 0, 28],
    radius: 6,
    color: "#2ed573",
    type: "projects"
  },
  {
    id: "skill_zone",
    title: "Skill Grounds",
    description: "Tech stack and hands-on depth.",
    position: [-20, 0, 22],
    radius: 7,
    color: "#feca57",
    type: "skills"
  },
  {
    id: "timeline_track",
    title: "Career Raceway",
    description: "Race through milestones in order.",
    position: [0, 0, 38],
    radius: 8,
    color: "#ff6b6b",
    type: "timeline"
  },
  {
    id: "achievement_peak",
    title: "Achievement Peak",
    description: "Awards and key highlights.",
    position: [-36, 0, 26],
    radius: 5,
    color: "#a29bfe",
    type: "achievements"
  },
  {
    id: "contact_gate",
    title: "Contact Gate",
    description: "LinkedIn, GitHub, and direct contact.",
    position: [38, 0, 20],
    radius: 5,
    color: "#1dd1a1",
    type: "contact",
    link: "https://github.com"
  },
  {
    id: "race_start",
    title: "Race Start",
    description: "Press E to begin race.",
    position: [-10, 0, 38],
    radius: 4,
    color: "#ffffff",
    type: "race_start"
  },
  {
    id: "checkpoint_1",
    title: "Checkpoint 1",
    description: "Stay on the track.",
    position: [0, 0, 55],
    radius: 3,
    color: "#ff7675",
    type: "race_checkpoint",
    raceOrder: 1
  },
  {
    id: "checkpoint_2",
    title: "Checkpoint 2",
    description: "Halfway there.",
    position: [22, 0, 46],
    radius: 3,
    color: "#fd79a8",
    type: "race_checkpoint",
    raceOrder: 2
  },
  {
    id: "checkpoint_3",
    title: "Checkpoint 3",
    description: "Final turn.",
    position: [12, 0, 30],
    radius: 3,
    color: "#74b9ff",
    type: "race_checkpoint",
    raceOrder: 3
  },
  {
    id: "race_finish",
    title: "Finish",
    description: "Cross to submit your time.",
    position: [-8, 0, 28],
    radius: 4,
    color: "#55efc4",
    type: "race_finish"
  }
];

export const RACE_CHECKPOINT_COUNT = WORLD_ZONES.filter(
  (zone) => zone.type === "race_checkpoint"
).length;
