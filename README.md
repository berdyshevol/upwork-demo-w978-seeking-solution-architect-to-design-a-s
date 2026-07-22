# Stack Compass

## Live demo

https://upwork-demo-w978-seeking-solution-a.vercel.app


A 6-question intake for a travel-platform backend that produces a weighted, ranked comparison of five candidate stacks — Supabase, Firebase, AWS (serverless), Xano, and Next.js + Managed Postgres — against the client's stated needs (scale, content richness, AI search, booking integrations, team size, and time-to-launch).

## What it demonstrates

- **Deterministic scoring engine.** Five hand-written candidate profiles rated across 8 criteria, combined with intake-driven weight functions, so changing an answer (e.g. team size) visibly re-ranks the candidates and changes the top pick's risks.
- **Traceable reasoning.** The top pick's 3 strongest reasons and 2 biggest risks are generated from the actual scoring contributions and reference the specific intake answer that drove them.
- **Trade-off matrix, architecture diagram, and phased roadmap** that all react to the ranked result — the diagram's data/AI layers and the roadmap's phase durations update with the recommendation and the time-to-launch answer.
- **A server-side AI brief with a BYOK model.** `/api/brief` calls the Vercel AI SDK using a visitor-supplied API key (Anthropic, OpenAI, or Google) read from `localStorage` — never a server-side key. With no key configured, or if the call fails, a seeded per-candidate fallback brief renders instead, with no visible error state.
- **Shareable, reproducible reports.** Intake answers are encoded in the `/report` URL, so a shared link reproduces the identical report, matrix, diagram, and roadmap on load; the report can be copied or downloaded as a single Markdown file.

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. To enable a live AI brief, open **Settings**, pick a provider, and paste your own API key — it's stored only in your browser's `localStorage` and sent directly to `/api/brief`, which forwards it to the provider on your behalf. Without a key, the report still works fully with seeded fallback briefs.

### Tests

```bash
pnpm test
```

Runs the Playwright behavioral suite (`tests/`) against a local dev server, covering every acceptance criterion in the PRD.

### Build

```bash
pnpm build
```
