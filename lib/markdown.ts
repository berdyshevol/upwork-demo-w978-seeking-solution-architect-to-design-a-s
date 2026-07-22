import { CRITERIA } from "./data/criteria";
import { INTAKE_QUESTIONS, Intake, optionLabel } from "./data/intake";
import { RoadmapPhase } from "./data/roadmap";
import { ScoringResult } from "./scoring";

export function buildMarkdownReport(
  intake: Intake,
  scoring: ScoringResult,
  roadmap: RoadmapPhase[],
  brief: string
): string {
  const lines: string[] = [];

  lines.push("# Stack Compass — Architecture Brief");
  lines.push("");
  lines.push("## Intake");
  for (const q of INTAKE_QUESTIONS) {
    lines.push(`- **${q.label}:** ${optionLabel(q.key, intake[q.key])}`);
  }
  lines.push("");

  lines.push("## Ranked Scores");
  for (const { candidate, score } of scoring.ranked) {
    lines.push(`- **${candidate.name}** — ${Math.round(score)}/100`);
  }
  lines.push("");

  lines.push(`## Top Pick: ${scoring.top.candidate.name}`);
  lines.push("");
  lines.push("### Strongest Reasons");
  for (const reason of scoring.reasons) {
    lines.push(`- ${reason.text}`);
  }
  lines.push("");
  lines.push("### Biggest Risks");
  for (const risk of scoring.risks) {
    lines.push(`- ${risk.text}`);
  }
  lines.push("");

  lines.push("## Trade-off Matrix");
  lines.push("");
  const header = ["Criterion", ...scoring.ranked.map((r) => r.candidate.name)];
  lines.push(`| ${header.join(" | ")} |`);
  lines.push(`| ${header.map(() => "---").join(" | ")} |`);
  for (const criterion of CRITERIA) {
    const row = [criterion.label, ...scoring.ranked.map((r) => `${r.candidate.ratings[criterion.id]}/10`)];
    lines.push(`| ${row.join(" | ")} |`);
  }
  lines.push("");

  lines.push("## Roadmap");
  for (const phase of roadmap) {
    lines.push(`### ${phase.name} (${phase.duration})`);
    lines.push(phase.note);
    for (const decision of phase.decisions) {
      lines.push(`- ${decision}`);
    }
    lines.push("");
  }

  lines.push("## Architecture Brief");
  lines.push("");
  lines.push(brief);
  lines.push("");

  return lines.join("\n");
}
