import { Candidate } from "./candidates";

export interface RoadmapPhase {
  name: string;
  duration: string;
  note: string;
  decisions: string[];
}

interface PhaseTemplate {
  name: string;
  weeks: [number, number];
  decisions: string[];
}

const PHASE_TEMPLATES: PhaseTemplate[] = [
  {
    name: "Foundation",
    weeks: [3, 4],
    decisions: [
      "Lock backend platform choice",
      "Define core data model (users, inventory, content)",
      "Stand up auth and environments (dev / staging / prod)",
    ],
  },
  {
    name: "Integrations",
    weeks: [4, 6],
    decisions: [
      "Wire booking-provider APIs and webhook retries",
      "Define partner and multi-tenant auth model",
      "Set up the content pipeline (editorial + structured inventory)",
    ],
  },
  {
    name: "AI & Scale",
    weeks: [4, 8],
    decisions: [
      "Stand up the semantic-search / AI layer",
      "Load-test to the target scale",
      "Cost and observability guardrails",
    ],
  },
];

const LAUNCH_MULTIPLIER = [1, 0.75, 0.45];
const LAUNCH_NOTE = [
  "Comfortable runway — phases can run mostly sequentially.",
  "Compressed timeline — plan to parallelize integrations with foundation hardening.",
  "MVP-sprint timeline — descope to one booking provider and a thin AI layer first; broaden after launch.",
];

export function getRoadmap(launchLevel: number, topCandidate: Candidate): RoadmapPhase[] {
  const multiplier = LAUNCH_MULTIPLIER[launchLevel] ?? 1;
  const note = LAUNCH_NOTE[launchLevel] ?? LAUNCH_NOTE[0];

  return PHASE_TEMPLATES.map((phase, index) => {
    const [min, max] = phase.weeks;
    const scaledMin = Math.max(1, Math.round(min * multiplier));
    const scaledMax = Math.max(scaledMin, Math.round(max * multiplier));
    const decisions =
      index === 0
        ? [`Lock backend platform choice: ${topCandidate.name}`, ...phase.decisions.slice(1)]
        : phase.decisions;

    return {
      name: phase.name,
      duration: `${scaledMin}–${scaledMax} weeks`,
      note,
      decisions,
    };
  });
}
