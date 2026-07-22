import { CriterionId } from "./criteria";

export type CandidateId = "supabase" | "firebase" | "aws" | "xano" | "nextjs-postgres";

export interface CandidateCopy {
  positive: string;
  negative: string;
}

export interface Candidate {
  id: CandidateId;
  name: string;
  tagline: string;
  dataLayerLabel: string;
  aiLayerLabel: string;
  ratings: Record<CriterionId, number>;
  copy: Partial<Record<CriterionId, CandidateCopy>>;
}

export const CANDIDATES: Candidate[] = [
  {
    id: "supabase",
    name: "Supabase",
    tagline: "Managed Postgres with auth, storage, and functions bundled in.",
    dataLayerLabel: "Supabase Postgres (RLS)",
    aiLayerLabel: "Supabase pgvector",
    ratings: {
      scale: 7,
      content: 6,
      aiSearch: 8,
      bookingIntegrations: 7,
      teamFit: 9,
      launchSpeed: 9,
      authPartners: 8,
      costControl: 7,
    },
    copy: {
      scale: {
        positive:
          "Postgres-based, so read replicas and connection pooling get you to six figures of MAU without a rewrite",
        negative:
          "true multi-region, always-on global scale needs manual sharding work Supabase doesn't automate",
      },
      content: {
        positive:
          "a flexible relational schema plus row-level security handles editorial content collections cleanly",
        negative:
          "there's no headless-CMS layer out of the box, so rich long-form or video content needs a bolt-on",
      },
      aiSearch: {
        positive:
          "pgvector ships in the same database — embeddings live next to your booking data with one join",
        negative:
          "vector search at very large corpus sizes needs index tuning Supabase leaves to you",
      },
      bookingIntegrations: {
        positive: "Edge Functions plus Postgres triggers make webhook-driven booking sync straightforward",
        negative:
          "orchestrating many simultaneous provider SLAs still means you write the retry and queue logic",
      },
      teamFit: {
        positive:
          "auth, storage, database, and functions in one dashboard mean a 1-2 dev team ships without hiring a platform engineer",
        negative:
          "as the team grows past a handful of engineers, RLS policies and migrations need real ownership",
      },
      launchSpeed: {
        positive: "hosted Postgres plus generated APIs mean a working backend in days, not weeks",
        negative: "custom auth flows beyond the defaults (SSO, complex roles) add real time back in",
      },
    },
  },
  {
    id: "firebase",
    name: "Firebase",
    tagline: "Google's fully managed NoSQL backend-as-a-service.",
    dataLayerLabel: "Firestore",
    aiLayerLabel: "Vertex AI Vector Search",
    ratings: {
      scale: 8,
      content: 4,
      aiSearch: 5,
      bookingIntegrations: 6,
      teamFit: 8,
      launchSpeed: 9,
      authPartners: 7,
      costControl: 5,
    },
    copy: {
      scale: {
        positive: "Google's infrastructure scales reads effortlessly with almost no operational work",
        negative: "Firestore's document model makes complex relational queries at scale awkward",
      },
      content: {
        positive: "flexible documents are perfectly fine for simple listings",
        negative:
          "there are no native relational joins, so structured plus editorial content modeling gets denormalized fast",
      },
      aiSearch: {
        positive: "Vertex AI extensions can be wired in to generate and store embeddings",
        negative: "there's no native vector index — semantic search means bolting on a separate service",
      },
      bookingIntegrations: {
        positive: "Cloud Functions triggers make simple webhook integrations quick to wire up",
        negative:
          "cross-collection consistency for multi-provider bookings needs manual transaction handling",
      },
      teamFit: {
        positive: "a huge ecosystem and mature docs mean a small team is productive from day one",
        negative: "security-rules complexity grows fast once you have real authorization logic",
      },
      launchSpeed: {
        positive: "the fastest path to a working auth, database, and hosting stack of any option here",
        negative:
          "that speed comes from NoSQL defaults you'll fight later if the data model gets relational",
      },
    },
  },
  {
    id: "aws",
    name: "AWS (Serverless Stack)",
    tagline: "Hand-assembled from API Gateway, Lambda, RDS, and OpenSearch.",
    dataLayerLabel: "Amazon RDS / DynamoDB",
    aiLayerLabel: "Amazon Bedrock + OpenSearch Vector",
    ratings: {
      scale: 10,
      content: 8,
      aiSearch: 8,
      bookingIntegrations: 8,
      teamFit: 3,
      launchSpeed: 3,
      authPartners: 8,
      costControl: 6,
    },
    copy: {
      scale: {
        positive:
          "purpose-built managed services (RDS, DynamoDB, CloudFront) give effectively unlimited scale headroom",
        negative: "that headroom isn't free by default — scaling well still means designing for it upfront",
      },
      content: {
        positive:
          "full control of the data layer means any content model — relational, document, or search-optimized — is possible",
        negative: "none of it is pre-wired; a CMS layer is a separate project on top",
      },
      aiSearch: {
        positive: "Bedrock plus OpenSearch vector search is genuinely enterprise-grade",
        negative: "wiring Bedrock, OpenSearch, and your app together is real integration work, not a checkbox",
      },
      bookingIntegrations: {
        positive:
          "Step Functions and EventBridge can orchestrate any number of provider integrations reliably",
        negative: "every integration is hand-built glue code — there's no built-in connector layer",
      },
      teamFit: {
        positive: "IAM and infrastructure-as-code scale cleanly once you have a real platform team",
        negative: "a 1-2 person team will spend more time on infrastructure than on product",
      },
      launchSpeed: {
        positive: "once the platform exists, spinning up a new service is fast",
        negative: "getting the initial account structure, networking, and CI/CD right takes real weeks",
      },
    },
  },
  {
    id: "xano",
    name: "Xano",
    tagline: "Visual no-code backend builder with a managed database.",
    dataLayerLabel: "Xano Managed Database",
    aiLayerLabel: "Xano AI Add-ons",
    ratings: {
      scale: 6,
      content: 6,
      aiSearch: 5,
      bookingIntegrations: 7,
      teamFit: 9,
      launchSpeed: 9,
      authPartners: 6,
      costControl: 6,
    },
    copy: {
      scale: {
        positive: "handles mid-size workloads well with zero infrastructure management",
        negative: "the visual-backend ceiling is real — very high scale eventually needs a migration",
      },
      content: {
        positive: "visual data modeling covers structured inventory quickly",
        negative: "rich editorial and long-form content workflows aren't its strength",
      },
      aiSearch: {
        positive: "built-in AI add-ons cover basic semantic-search use cases",
        negative: "not as deep as a native vector database for high-volume AI search",
      },
      bookingIntegrations: {
        positive:
          "a visual workflow builder makes wiring external booking APIs approachable for non-specialists",
        negative: "very high integration counts get unwieldy on a visual canvas",
      },
      teamFit: {
        positive: "the no-code/low-code approach means non-engineers can ship and maintain real backend logic",
        negative: "engineers used to code-first workflows lose some velocity in the visual builder",
      },
      launchSpeed: {
        positive: "one of the fastest ways to get a real backend live, with no infrastructure setup at all",
        negative: "highly custom business logic still takes longer to express visually than in code",
      },
    },
  },
  {
    id: "nextjs-postgres",
    name: "Next.js + Managed Postgres",
    tagline: "Full-code control on Vercel with Neon or Vercel Postgres.",
    dataLayerLabel: "Managed Postgres (Neon / Vercel)",
    aiLayerLabel: "pgvector / External Vector DB",
    ratings: {
      scale: 7,
      content: 9,
      aiSearch: 7,
      bookingIntegrations: 7,
      teamFit: 5,
      launchSpeed: 5,
      authPartners: 6,
      costControl: 8,
    },
    copy: {
      scale: {
        positive: "serverless Postgres (Neon or Vercel Postgres) scales reads well and you control every index",
        negative: "true global scale needs deliberate read-replica and caching work that you own",
      },
      content: {
        positive:
          "full schema control plus any headless CMS bolt-on makes it the strongest fit for rich editorial and structured inventory together",
        negative: "none of that is pre-built — you're assembling it from parts",
      },
      aiSearch: {
        positive: "pgvector or an external vector DB integrates cleanly since you already own the data layer",
        negative: "there's no default AI layer — it's another service you have to choose and wire in",
      },
      bookingIntegrations: {
        positive: "full code control means any provider API integrates exactly the way you need",
        negative: "every integration is code you write and maintain yourself",
      },
      teamFit: {
        positive: "familiar Next.js and SQL patterns mean most web teams are productive immediately",
        negative: "it's still real backend work — a 1-2 person team is doing full-stack engineering, not configuration",
      },
      launchSpeed: {
        positive: "if the team already knows Next.js and SQL, a lean version ships in a couple of weeks",
        negative:
          "there's no managed auth, storage, or functions bundle, so plumbing takes real time up front",
      },
    },
  },
];

export function getCandidate(id: string): Candidate | undefined {
  return CANDIDATES.find((c) => c.id === id);
}
