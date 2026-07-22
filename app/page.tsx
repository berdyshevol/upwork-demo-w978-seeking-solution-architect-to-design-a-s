"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEFAULT_INTAKE, INTAKE_QUESTIONS, Intake, IntakeKey, intakeToSearchParams } from "@/lib/data/intake";

export default function IntakePage() {
  const router = useRouter();
  const [intake, setIntake] = useState<Intake>(DEFAULT_INTAKE);

  function handleChange(key: IntakeKey, value: number) {
    setIntake((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit() {
    const params = intakeToSearchParams(intake);
    router.push(`/report?${params.toString()}`);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">Stack Compass</h1>
      <p className="mt-2 text-slate-400">
        Answer six questions about the travel platform you're building and get a weighted comparison of
        Supabase, Firebase, AWS, Xano, and Next.js + Postgres — scored against a deterministic rubric, not
        vibes.
      </p>

      <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-400">
        <p>
          Every candidate is rated 0–10 across 8 criteria (scale, content richness, AI search, integration
          ease, team fit, launch speed, auth &amp; partners, cost control). Your answers below set the
          <em> weight</em> each criterion carries in the final score — so, for example, a solo founder
          weighs team fit far higher than a dedicated platform team would.
        </p>
      </div>

      <div className="mt-8 space-y-6 rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        {INTAKE_QUESTIONS.map((question) => (
          <div key={question.key}>
            <label htmlFor={question.testId} className="block text-sm font-medium text-slate-200">
              {question.label}
            </label>
            <p className="mt-0.5 text-xs text-slate-500">{question.help}</p>
            <select
              id={question.testId}
              data-testid={question.testId}
              value={intake[question.key]}
              onChange={(e) => handleChange(question.key, Number(e.target.value))}
              className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-slate-500 focus:outline-none"
            >
              {question.options.map((option, index) => (
                <option key={option.label} value={index}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ))}

        <button
          type="button"
          data-testid="compare-button"
          onClick={handleSubmit}
          className="w-full rounded-md bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
        >
          Compare stacks
        </button>
      </div>
    </div>
  );
}
