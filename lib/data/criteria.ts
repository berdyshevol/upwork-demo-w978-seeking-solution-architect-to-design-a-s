import { Intake, IntakeKey } from "./intake";

export type CriterionId =
  | "scale"
  | "content"
  | "aiSearch"
  | "bookingIntegrations"
  | "teamFit"
  | "launchSpeed"
  | "authPartners"
  | "costControl";

export interface Criterion {
  id: CriterionId;
  label: string;
  shortLabel: string;
  intakeKey: IntakeKey | null;
  weightFor: (intake: Intake) => number;
}

export const CRITERIA: Criterion[] = [
  {
    id: "scale",
    label: "Scale & Performance Headroom",
    shortLabel: "Scale",
    intakeKey: "scale",
    weightFor: (intake) => [1, 1.667, 2.333, 3][intake.scale] ?? 1,
  },
  {
    id: "content",
    label: "Content Modeling Richness",
    shortLabel: "Content",
    intakeKey: "content",
    weightFor: (intake) => [1, 1.667, 2.333, 3][intake.content] ?? 1,
  },
  {
    id: "aiSearch",
    label: "AI / Semantic Search Readiness",
    shortLabel: "AI Search",
    intakeKey: "ai",
    weightFor: (intake) => [0.5, 2, 4][intake.ai] ?? 0.5,
  },
  {
    id: "bookingIntegrations",
    label: "Booking & Integration Ease",
    shortLabel: "Integrations",
    intakeKey: "booking",
    weightFor: (intake) => [0.5, 2, 3.5][intake.booking] ?? 0.5,
  },
  {
    id: "teamFit",
    label: "Small-Team Operability",
    shortLabel: "Team Fit",
    intakeKey: "team",
    weightFor: (intake) => [4, 3, 1, 0][intake.team] ?? 3,
  },
  {
    id: "launchSpeed",
    label: "Time-to-Launch Speed",
    shortLabel: "Launch Speed",
    intakeKey: "launch",
    weightFor: (intake) => [1, 2, 3.5][intake.launch] ?? 1,
  },
  {
    id: "authPartners",
    label: "Auth & Partner Multi-tenancy",
    shortLabel: "Auth & Partners",
    intakeKey: null,
    weightFor: (intake) => 1.5 + intake.booking * 0.5,
  },
  {
    id: "costControl",
    label: "Cost Predictability & Control",
    shortLabel: "Cost Control",
    intakeKey: null,
    weightFor: () => 1.5,
  },
];
