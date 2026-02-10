export type CaseStudyType = "mobile" | "web" | "ai" | "automation";

export type CaseStudy = {
  slug: string;
  title: string;
  type: CaseStudyType[];
  client: string;
  role: string;
  period: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "crashly-mobile-insights",
    title: "Crashly – Mobile Stability & Insights Platform",
    type: ["mobile", "web", "ai"],
    client: "Product startup",
    role: "Founder / Lead Engineer",
    period: "2023 – Present",
    summary:
      "Crashly combines a Flutter app with a web dashboard to give teams real‑time visibility into crashes, performance, and user flows.",
    problem:
      "Growing mobile teams struggled to understand why releases regressed performance and stability, relying on delayed manual reports.",
    solution:
      "Designed a cross‑platform monitoring stack with real‑time crash streams, device insights, and issue triage flows surfaced through a clean dashboard.",
    features: [
      "Real‑time crash and performance feed with smart grouping",
      "Release comparison views to catch regressions before rollout",
      "Team‑friendly triage workflow with ownership and status tracking",
      "Mobile SDK for Flutter with zero‑touch updates",
    ],
    techStack: [
      "Flutter",
      "Firebase",
      "Cloud Functions",
      "Next.js",
      "Node.js",
      "PostgreSQL",
    ],
    results: [
      "Reduced time to detect critical issues from days to minutes.",
      "Helped teams stabilize key flows before public rollout.",
      "Improved confidence around shipping smaller, more frequent releases.",
    ],
  },
  {
    slug: "revenue-near-me",
    title: "Revenue Near Me – Prospect Scanning for Local Sales Teams",
    type: ["ai", "automation", "web"],
    client: "B2B SaaS",
    role: "CTO / Lead Engineer",
    period: "2022 – 2023",
    summary:
      "An AI‑assisted prospect scanner that surfaces revenue opportunities around a location using maps, enrichment, and outreach workflows.",
    problem:
      "Local sales teams were losing hours manually researching prospects, jumping between maps, spreadsheets, and CRMs.",
    solution:
      "Built an AI‑driven prospecting surface that combines geospatial search, enrichment, and outreach suggestions into a single workflow.",
    features: [
      "Map‑based prospect discovery around a location or route",
      "Automatic enrichment with company size, category, and basic signals",
      "Export to CRM pipelines and outreach tools",
      "Scenario‑based filtering for different playbooks",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Leaflet / Mapbox",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
    ],
    results: [
      "Reduced manual prospecting time per rep per week.",
      "Gave teams a repeatable process instead of ad‑hoc research.",
      "Improved visibility into which territories were under‑served.",
    ],
  },
  {
    slug: "dunya-digital-platform",
    title: "Dunya Digital – Content‑Driven Media Platform",
    type: ["web", "mobile"],
    client: "Media / Content Publisher",
    role: "Lead Mobile Engineer",
    period: "2021 – 2022",
    summary:
      "A content‑first media platform with a modern reading experience, personalization, and editorial tools.",
    problem:
      "Existing media apps felt dated, slow, and difficult to maintain, making it hard for editorial teams to experiment.",
    solution:
      "Rebuilt the experience with a modular design system, offline‑friendly mobile apps, and an editor‑friendly CMS layer.",
    features: [
      "Personalized home feed with topics and follow signals",
      "Offline‑friendly reading experience with background sync",
      "Modular content blocks for fast editorial experimentation",
      "Analytics taps to understand story performance in real time",
    ],
    techStack: [
      "Flutter",
      "Firebase",
      "Headless CMS",
      "Next.js",
      "Node.js",
    ],
    results: [
      "Improved perceived load time and scroll performance for readers.",
      "Made new layout experiments cheaper and safer to run.",
      "Enabled content teams to ship updates without weekly app releases.",
    ],
  },
];

