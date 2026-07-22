import { Candidate, CANDIDATES } from "./data/candidates";
import { Criterion, CRITERIA } from "./data/criteria";
import { Intake, optionLabel } from "./data/intake";

export interface ScoredCandidate {
  candidate: Candidate;
  score: number;
}

export interface ReasonOrRisk {
  criterion: Criterion;
  text: string;
}

export interface ScoringResult {
  ranked: ScoredCandidate[];
  top: ScoredCandidate;
  reasons: ReasonOrRisk[];
  risks: ReasonOrRisk[];
}

function weightedScore(candidate: Candidate, intake: Intake): number {
  let weightedSum = 0;
  let weightTotal = 0;
  for (const criterion of CRITERIA) {
    const weight = criterion.weightFor(intake);
    weightedSum += candidate.ratings[criterion.id] * weight;
    weightTotal += weight;
  }
  return (weightedSum / weightTotal) * 10;
}

export function scoreCandidates(intake: Intake): ScoredCandidate[] {
  return CANDIDATES.map((candidate) => ({
    candidate,
    score: weightedScore(candidate, intake),
  })).sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name));
}

function traceableCriteria(): Criterion[] {
  return CRITERIA.filter((c) => c.intakeKey !== null);
}

function buildReasonOrRisk(candidate: Candidate, criterion: Criterion, intake: Intake, kind: "reason" | "risk"): ReasonOrRisk {
  const copy = candidate.copy[criterion.id];
  const answer = criterion.intakeKey ? optionLabel(criterion.intakeKey, intake[criterion.intakeKey]) : "";
  const clause = kind === "reason" ? copy?.positive : copy?.negative;
  const suffix =
    kind === "reason"
      ? `you flagged "${answer}", which plays to this strength`
      : `worth planning around given you selected "${answer}"`;
  return {
    criterion,
    text: `${criterion.label}: ${clause} — ${suffix}.`,
  };
}

export function getTopCandidateInsights(top: ScoredCandidate, intake: Intake): { reasons: ReasonOrRisk[]; risks: ReasonOrRisk[] } {
  const pool = traceableCriteria()
    .map((criterion) => ({
      criterion,
      contribution: top.candidate.ratings[criterion.id] * criterion.weightFor(intake),
      rating: top.candidate.ratings[criterion.id],
    }))
    .sort((a, b) => b.contribution - a.contribution);

  const reasons = pool.slice(0, 3).map((p) => buildReasonOrRisk(top.candidate, p.criterion, intake, "reason"));
  const risks = [...pool]
    .sort((a, b) => a.rating - b.rating || a.contribution - b.contribution)
    .slice(0, 2)
    .map((p) => buildReasonOrRisk(top.candidate, p.criterion, intake, "risk"));

  return { reasons, risks };
}

export function getScoringResult(intake: Intake): ScoringResult {
  const ranked = scoreCandidates(intake);
  const top = ranked[0];
  const { reasons, risks } = getTopCandidateInsights(top, intake);
  return { ranked, top, reasons, risks };
}
