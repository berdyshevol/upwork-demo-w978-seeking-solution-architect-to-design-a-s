import { RoadmapPhase } from "@/lib/data/roadmap";

export function RoadmapView({ phases }: { phases: RoadmapPhase[] }) {
  return (
    <div data-testid="roadmap" className="grid gap-4 sm:grid-cols-3">
      {phases.map((phase, index) => (
        <div
          key={phase.name}
          data-testid={`roadmap-phase-${index}`}
          className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"
        >
          <h3 className="text-sm font-semibold text-white">{phase.name}</h3>
          <p data-testid={`roadmap-duration-${index}`} className="mt-1 text-xs text-indigo-300">
            {phase.duration}
          </p>
          <p className="mt-2 text-xs text-slate-500">{phase.note}</p>
          <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
            {phase.decisions.map((decision) => (
              <li key={decision}>• {decision}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
