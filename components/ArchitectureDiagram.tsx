import { Candidate } from "@/lib/data/candidates";

export function ArchitectureDiagram({ candidate }: { candidate: Candidate }) {
  const layers = [
    { label: "Client (Web + Mobile)", testId: "diagram-client" },
    { label: "API / Edge", testId: "diagram-api" },
    { label: "Services", testId: "diagram-services" },
    { label: candidate.dataLayerLabel, testId: "diagram-data-layer" },
    { label: candidate.aiLayerLabel, testId: "diagram-ai-layer" },
    { label: "Third-Party Booking Providers", testId: "diagram-booking" },
  ];

  return (
    <div data-testid="architecture-diagram" className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="flex flex-col gap-2">
        {layers.map((layer) => (
          <div
            key={layer.testId}
            data-testid={layer.testId}
            className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-center text-sm text-slate-200"
          >
            {layer.label}
          </div>
        ))}
      </div>
    </div>
  );
}
