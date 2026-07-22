import { CRITERIA } from "@/lib/data/criteria";
import { ScoredCandidate } from "@/lib/scoring";

export function TradeOffMatrix({ ranked }: { ranked: ScoredCandidate[] }) {
  return (
    <div data-testid="tradeoff-matrix" className="overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-900/80">
            <th className="sticky left-0 z-10 bg-slate-900/80 px-3 py-2 font-medium text-slate-300">
              Criterion
            </th>
            {ranked.map(({ candidate }) => (
              <th key={candidate.id} className="px-3 py-2 font-medium text-slate-300">
                {candidate.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CRITERIA.map((criterion) => (
            <tr key={criterion.id} className="border-t border-slate-800">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-slate-950 px-3 py-2 font-normal text-slate-400"
              >
                {criterion.label}
              </th>
              {ranked.map(({ candidate }) => (
                <td key={candidate.id} className="px-3 py-2 text-slate-200">
                  {candidate.ratings[criterion.id]}/10
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
