"use client";

import { useEffect, useMemo, useState } from "react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { RoadmapView } from "@/components/RoadmapView";
import { TradeOffMatrix } from "@/components/TradeOffMatrix";
import { FALLBACK_BRIEFS } from "@/lib/data/fallbackBriefs";
import { Intake } from "@/lib/data/intake";
import { getRoadmap } from "@/lib/data/roadmap";
import { readByok } from "@/lib/llm";
import { buildMarkdownReport } from "@/lib/markdown";
import { getScoringResult } from "@/lib/scoring";

type BriefSource = "ai" | "ai-mock" | "fallback";

export function ReportView({ intake }: { intake: Intake }) {
  const scoring = useMemo(() => getScoringResult(intake), [intake]);
  const roadmap = useMemo(() => getRoadmap(intake.launch, scoring.top.candidate), [intake, scoring.top.candidate]);

  const [brief, setBrief] = useState<string>(FALLBACK_BRIEFS[scoring.top.candidate.id]);
  const [briefSource, setBriefSource] = useState<BriefSource>("fallback");
  const [briefLoading, setBriefLoading] = useState(true);
  const [hasKey, setHasKey] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    let cancelled = false;
    const byok = readByok();
    setHasKey(Boolean(byok?.apiKey));
    setBriefLoading(true);

    fetch("/api/brief", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        candidateId: scoring.top.candidate.id,
        intake,
        provider: byok?.provider,
        apiKey: byok?.apiKey,
        model: byok?.model,
      }),
    })
      .then((res) => res.json())
      .then((data: { brief?: string; source?: BriefSource }) => {
        if (cancelled) return;
        setBrief(data.brief ?? FALLBACK_BRIEFS[scoring.top.candidate.id]);
        setBriefSource(data.source ?? "fallback");
      })
      .catch(() => {
        if (cancelled) return;
        setBrief(FALLBACK_BRIEFS[scoring.top.candidate.id]);
        setBriefSource("fallback");
      })
      .finally(() => {
        if (!cancelled) setBriefLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [intake, scoring.top.candidate.id]);

  function markdown(): string {
    return buildMarkdownReport(intake, scoring, roadmap, brief);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(markdown());
    setCopyState("copied");
    setTimeout(() => setCopyState("idle"), 2000);
  }

  function handleDownload() {
    const blob = new Blob([markdown()], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `stack-compass-${scoring.top.candidate.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">Your architecture comparison</h1>
      <p className="mt-2 text-sm text-slate-400">
        Ranked against the 8-criterion rubric, weighted by the answers you gave on the intake screen.
      </p>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Ranked candidates</h2>
        <ol data-testid="ranked-list" className="mt-3 space-y-2">
          {scoring.ranked.map(({ candidate, score }, index) => (
            <li
              key={candidate.id}
              data-testid={`rank-${candidate.id}`}
              className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
                index === 0 ? "border-indigo-500 bg-indigo-500/10" : "border-slate-800 bg-slate-900/40"
              }`}
            >
              <span className="text-sm font-medium text-slate-100">
                {index + 1}. {candidate.name}
              </span>
              <span data-testid={`score-${candidate.id}`} className="text-sm font-semibold text-indigo-300">
                {Math.round(score)}/100
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <div data-testid="top-reasons" className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <h3 className="text-sm font-semibold text-white">
            Why {scoring.top.candidate.name}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {scoring.reasons.map((reason) => (
              <li key={reason.criterion.id}>{reason.text}</li>
            ))}
          </ul>
        </div>
        <div data-testid="top-risks" className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <h3 className="text-sm font-semibold text-white">Biggest risks</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {scoring.risks.map((risk) => (
              <li key={risk.criterion.id}>{risk.text}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Trade-off matrix</h2>
        <div className="mt-3">
          <TradeOffMatrix ranked={scoring.ranked} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Architecture</h2>
        <div className="mt-3">
          <ArchitectureDiagram candidate={scoring.top.candidate} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Roadmap</h2>
        <div className="mt-3">
          <RoadmapView phases={roadmap} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Narrative brief</h2>
        <div data-testid="brief-panel" className="mt-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          {!hasKey && !briefLoading && (
            <p data-testid="brief-hint" className="mb-3 text-xs text-amber-300">
              Choose a provider and paste your API key in Settings to enable live AI.
            </p>
          )}
          {briefSource === "ai-mock" && (
            <p data-testid="brief-source-mock" className="mb-3 text-xs text-emerald-400">
              Live AI (mock provider)
            </p>
          )}
          <p data-testid="brief-text" className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
            {brief}
          </p>
        </div>
      </section>

      <section className="mt-8 flex flex-wrap gap-3 pb-16">
        <button
          type="button"
          data-testid="copy-markdown"
          onClick={handleCopy}
          className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-slate-500"
        >
          {copyState === "copied" ? "Copied!" : "Copy report as Markdown"}
        </button>
        <button
          type="button"
          data-testid="download-markdown"
          onClick={handleDownload}
          className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
        >
          Download Markdown
        </button>
      </section>
    </div>
  );
}
