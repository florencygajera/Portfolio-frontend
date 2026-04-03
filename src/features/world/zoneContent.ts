export type ZoneContent = {
  heading: string;
  summary: string;
  details: string[];
  ctaLabel?: string;
  ctaUrl?: string;
};

export const ZONE_CONTENT: Record<string, ZoneContent> = {
  camp: {
    heading: "Profile Overview",
    summary: "Full-stack engineer focused on real-time systems, product velocity, and reliable architecture.",
    details: [
      "Builds interactive frontend systems with game-level performance constraints.",
      "Owns end-to-end delivery from UX to API integration to deployment.",
      "Interested in AI-assisted developer tooling and product-grade platforms."
    ]
  },
  university: {
    heading: "Education",
    summary: "Academic foundation in software engineering, data structures, and distributed systems.",
    details: [
      "Strong grounding in algorithms, OOP, DBMS, and networks.",
      "Applied academic theory through hands-on projects and internships.",
      "Continuous learner with practical focus on modern web architecture."
    ]
  },
  internship_hub: {
    heading: "Experience",
    summary: "Internship and project work focused on scalable web products and engineering quality.",
    details: [
      "Implemented production features across frontend and backend boundaries.",
      "Improved reliability with defensive coding and better failure handling.",
      "Worked in team workflows with reviews, CI, and release discipline."
    ]
  },
  ai_lab: {
    heading: "AI Projects",
    summary: "Projects exploring LLM integrations, developer automation, and human-in-the-loop workflows.",
    details: [
      "Built AI-enabled interfaces with strong UX and clear system boundaries.",
      "Integrated model-backed workflows into real product experiences.",
      "Focused on practical latency, reliability, and observability tradeoffs."
    ]
  },
  skill_zone: {
    heading: "Tech Skills",
    summary: "Modern web and product engineering stack.",
    details: [
      "Frontend: React, TypeScript, Three.js, performance-focused rendering.",
      "Backend: Node.js, REST APIs, schema design, service integration.",
      "Tooling: Git, CI/CD, linting, testing, deployment workflows."
    ]
  },
  timeline_track: {
    heading: "Career Timeline",
    summary: "Progression through key learning, build, and impact milestones.",
    details: [
      "Stage 1: Core software and product fundamentals.",
      "Stage 2: Real-world delivery through internships and projects.",
      "Stage 3: Building immersive experiences and scalable systems."
    ]
  },
  achievement_peak: {
    heading: "Achievements",
    summary: "Highlights across project quality, velocity, and technical depth.",
    details: [
      "Shipped complex interactive experiences with clean architecture.",
      "Built resilient integrations with graceful fallback behavior.",
      "Improved UX and performance through iterative optimization."
    ]
  },
  contact_gate: {
    heading: "Contact",
    summary: "Let’s collaborate on product engineering and interactive experiences.",
    details: [
      "Available for frontend/full-stack engineering opportunities.",
      "Open to projects requiring immersive 3D product interfaces.",
      "Happy to discuss architecture, performance, and product execution."
    ],
    ctaLabel: "Open GitHub",
    ctaUrl: "https://github.com"
  },
  race_start: {
    heading: "Race Start",
    summary: "Press Enter to start the timed career circuit.",
    details: [
      "Checkpoints must be passed in strict order.",
      "Timer runs on a fixed-step deterministic logic loop.",
      "Final result is posted to leaderboard with network fallback."
    ]
  },
  checkpoint_1: {
    heading: "Checkpoint 1: Foundation",
    summary: "Core engineering base established.",
    details: [
      "Built strong fundamentals in problem solving and system thinking.",
      "Developed coding discipline and debugging confidence.",
      "Started shipping small but complete projects."
    ]
  },
  checkpoint_2: {
    heading: "Checkpoint 2: Practical Growth",
    summary: "Real product work and team collaboration.",
    details: [
      "Delivered production features with measurable user value.",
      "Learned code review practices and quality guardrails.",
      "Handled integration and delivery deadlines."
    ]
  },
  checkpoint_3: {
    heading: "Checkpoint 3: Advanced Build",
    summary: "Complex system ownership and performance focus.",
    details: [
      "Designed modular systems with clean separation of concerns.",
      "Optimized rendering and runtime behavior under constraints.",
      "Built polished, immersive interaction experiences."
    ]
  },
  race_finish: {
    heading: "Finish",
    summary: "Race complete. Final score submitted.",
    details: [
      "Timer finalized after ordered checkpoint validation.",
      "Leaderboard updates locally with online sync attempt.",
      "Replay to improve your best time."
    ]
  }
};

export const getZoneContent = (zoneId: string, fallbackTitle: string, fallbackSummary: string): ZoneContent => {
  return (
    ZONE_CONTENT[zoneId] ?? {
      heading: fallbackTitle,
      summary: fallbackSummary,
      details: ["No extra details configured for this zone yet."]
    }
  );
};