import { CandidateId } from "./candidates";

export const FALLBACK_BRIEFS: Record<CandidateId, string> = {
  supabase: `Supabase is the recommended foundation for a travel platform that needs to move fast without giving up structure. It pairs managed Postgres with built-in auth, storage, and Edge Functions, so a lean team can stand up users, editorial content, and structured inventory in the same relational schema — with row-level security handling multi-tenant access between the platform and its partners from day one.

The standout fit is AI search: pgvector lives in the same database as your booking data, so semantic search over listings and articles is a schema addition, not a new service to operate. Edge Functions and Postgres triggers cover webhook-driven booking sync for a handful of providers cleanly.

The two places to plan around are scale ceiling and content tooling. Postgres scales a long way with read replicas and pooling, but true multi-region, always-on global scale is manual sharding work Supabase doesn't automate — worth a checkpoint before committing past national scale. And there's no headless-CMS layer out of the box, so rich long-form or video editorial content needs a lightweight bolt-on rather than native support.

Recommended sequencing: lock the schema and auth model first, connect the first one to two booking providers, then layer in pgvector search once the content model has settled. This keeps the team small, keeps the stack in one dashboard, and defers the one real scaling decision — sharding strategy — to the point where it's actually needed.`,

  firebase: `Firebase is the fastest way to get a working auth, database, and hosting stack live, which makes it a reasonable choice when time-to-launch dominates every other constraint. Google's infrastructure scales reads with almost no operational effort, and the ecosystem is mature enough that a small team is productive from day one.

The trade-off is the data model. Firestore's document store is fine for simple listings, but a travel platform's real content — structured inventory, editorial pieces, and booking relationships — wants relational joins Firestore doesn't offer natively, so the schema ends up denormalized earlier than the team expects. AI search follows the same pattern: there's no native vector index, so semantic search means standing up Vertex AI extensions as a separate service rather than a database feature.

Booking integrations are workable through Cloud Functions triggers for simple webhook flows, but cross-collection consistency across several simultaneous providers needs manual transaction handling that a relational database would give for free.

Firebase earns its place when the brief is "launch something real this month" and the content model stays simple. If rich editorial content or heavy AI search are core to the product — not nice-to-haves — the denormalization and bolt-on AI work will cost more time later than Firebase saves up front.`,

  aws: `AWS, assembled from API Gateway, Lambda, RDS, and OpenSearch, is the right call when scale and control matter more than speed to first launch — and when there's a real platform team to own it. The ceiling is effectively unlimited: purpose-built managed services handle scale that would require migrations on every other option here, and Bedrock plus OpenSearch vector search is genuinely enterprise-grade for AI-driven discovery.

Content modeling is unrestricted — relational, document, or search-optimized layers can all coexist, and Step Functions plus EventBridge can orchestrate any number of booking-provider integrations reliably, which matters once the partner count grows past a handful.

The honest cost is operational. None of this is pre-wired: a CMS layer, the AI pipeline, and every provider integration are hand-built. That's real integration work, not configuration. A one-to-two developer team will spend more time on infrastructure than on product, and getting the initial account structure, networking, and CI/CD right takes real weeks before the first feature ships.

AWS is the correct long-term architecture for a platform that expects to outgrow every managed alternative — but it should be a second-phase decision, not a launch-week one, unless the team already has the platform expertise in house.`,

  xano: `Xano is the pragmatic choice when the team is small, non-technical members need to own real backend logic, and the fastest possible path to a live product matters more than deep customization. Its visual data modeling covers structured inventory quickly, and the visual workflow builder makes wiring external booking APIs approachable without a dedicated backend engineer.

It's genuinely one of the fastest ways to get a working backend live — no infrastructure to provision, no servers to manage — and the no-code approach means the team doesn't need to hire a platform engineer to keep it running.

The limits show up at the edges. Rich editorial and long-form content workflows aren't Xano's strength, and while its built-in AI add-ons cover basic semantic-search cases, they don't go as deep as a native vector database for high-volume AI search. Very high provider-integration counts also get unwieldy to express visually, and there's a real scale ceiling before an eventual migration becomes necessary.

Xano is the right foundation for a national-scale platform with a lean, generalist team and a moderate integration count — treat heavy AI search and very large partner networks as signals to revisit the choice before they become blockers.`,

  "nextjs-postgres": `A hand-rolled Next.js and managed Postgres stack (Neon or Vercel Postgres) is the strongest fit when rich editorial content and structured inventory need to live together under full schema control, and the team already knows the SQL and React patterns involved. Full control of the data layer makes it the best option here for combining long-form content with structured booking inventory in one coherent model, and pgvector integrates cleanly for AI search since the team already owns the data layer end to end.

Cost is also the most predictable of any option: serverless Postgres pricing scales cleanly with usage rather than surprising the team with per-read billing.

The cost is assembly time. None of auth, storage, functions, or AI search come bundled — each is a service the team chooses and wires in themselves, and every booking-provider integration is code they write and maintain. A one-to-two person team is doing full-stack engineering here, not configuration, so time-to-launch depends heavily on how familiar the team already is with the stack.

This is the right choice for a team that wants full ownership of a content-heavy platform and is willing to invest early integration time in exchange for long-term flexibility and predictable costs.`,
};
