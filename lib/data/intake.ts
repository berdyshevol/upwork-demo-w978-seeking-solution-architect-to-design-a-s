export type IntakeKey = "scale" | "content" | "ai" | "booking" | "team" | "launch";

export type Intake = Record<IntakeKey, number>;

export interface IntakeOption {
  label: string;
}

export interface IntakeQuestion {
  key: IntakeKey;
  testId: string;
  label: string;
  help: string;
  options: IntakeOption[];
}

export const INTAKE_QUESTIONS: IntakeQuestion[] = [
  {
    key: "scale",
    testId: "intake-scale",
    label: "Expected scale",
    help: "How many monthly active users should the platform be ready for?",
    options: [
      { label: "Local pilot (<5k MAU)" },
      { label: "Regional (5k–50k MAU)" },
      { label: "National (50k–250k MAU)" },
      { label: "Global (250k+ MAU)" },
    ],
  },
  {
    key: "content",
    testId: "intake-content",
    label: "Content richness",
    help: "How complex is the editorial and inventory content model?",
    options: [
      { label: "Minimal — structured listings only" },
      { label: "Moderate — listings + basic articles" },
      { label: "Rich editorial + structured inventory" },
      { label: "Rich multi-format — video, long-form, structured" },
    ],
  },
  {
    key: "ai",
    testId: "intake-ai",
    label: "AI-search priority",
    help: "How central is semantic / AI-powered search to discovery?",
    options: [
      { label: "Not needed" },
      { label: "Nice to have" },
      { label: "High — core to discovery" },
    ],
  },
  {
    key: "booking",
    testId: "intake-booking",
    label: "Booking-integration count",
    help: "How many booking / inventory providers need to connect?",
    options: [
      { label: "0 — none yet" },
      { label: "1–2 providers" },
      { label: "3+ providers" },
    ],
  },
  {
    key: "team",
    testId: "intake-team",
    label: "In-house team size",
    help: "Who will be building and operating the backend?",
    options: [
      { label: "Solo founder" },
      { label: "1–2 devs" },
      { label: "3–5 devs" },
      { label: "Dedicated platform team" },
    ],
  },
  {
    key: "launch",
    testId: "intake-launch",
    label: "Time to first launch",
    help: "How soon does a first version need to be live?",
    options: [
      { label: "6+ months" },
      { label: "3 months" },
      { label: "6 weeks — MVP sprint" },
    ],
  },
];

export const DEFAULT_INTAKE: Intake = {
  scale: 2,
  content: 2,
  ai: 2,
  booking: 2,
  team: 1,
  launch: 1,
};

export function clampIntakeValue(key: IntakeKey, value: number): number {
  const question = INTAKE_QUESTIONS.find((q) => q.key === key);
  if (!question) return 0;
  if (!Number.isFinite(value)) return DEFAULT_INTAKE[key];
  return Math.min(Math.max(Math.round(value), 0), question.options.length - 1);
}

export function intakeToSearchParams(intake: Intake): URLSearchParams {
  const params = new URLSearchParams();
  for (const q of INTAKE_QUESTIONS) {
    params.set(q.key, String(intake[q.key]));
  }
  return params;
}

export function parseIntakeFromSearchParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>
): Intake {
  const get = (key: string): string | undefined => {
    if (params instanceof URLSearchParams) return params.get(key) ?? undefined;
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const intake = { ...DEFAULT_INTAKE };
  for (const q of INTAKE_QUESTIONS) {
    const raw = get(q.key);
    if (raw !== undefined) {
      const parsed = Number.parseInt(raw, 10);
      intake[q.key] = clampIntakeValue(q.key, parsed);
    }
  }
  return intake;
}

export function optionLabel(key: IntakeKey, level: number): string {
  const question = INTAKE_QUESTIONS.find((q) => q.key === key);
  if (!question) return "";
  return question.options[level]?.label ?? "";
}
