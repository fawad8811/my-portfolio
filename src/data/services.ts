export type Service = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    id: "ai-automation",
    title: "AI Agents & Automation",
    tagline: "Put the boring work on autopilot.",
    description:
      "Designing AI‑assisted flows that plug into your existing tools instead of replacing them.",
    bullets: [
      "Conversation and workflow design",
      "Integrations with CRMs, support tools, and internal systems",
      "Safe guardrails around data and actions",
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps (Flutter)",
    tagline: "One codebase, production‑ready on both stores.",
    description:
      "Building high‑performance, maintainable apps with offline support, analytics, and clean state management.",
    bullets: [
      "Flutter architecture and state management (BLoC, Cubit, Provider, GetX)",
      "App Store & Play Store deployment",
      "Crash reporting, analytics, and experiment support",
    ],
  },
  {
    id: "web-apps",
    title: "Web Apps (Next.js)",
    tagline: "Fast, SEO‑friendly experiences.",
    description:
      "Modern web apps and marketing sites that load quickly, look sharp, and are easy to extend.",
    bullets: [
      "App Router‑based Next.js apps",
      "Landing pages, dashboards, and internal tools",
      "Performance and accessibility baked in",
    ],
  },
  {
    id: "backend-apis",
    title: "Backend APIs (FastAPI)",
    tagline: "APIs that are boring—in a good way.",
    description:
      "Designing and implementing clean, well‑documented APIs that stay stable as your product grows.",
    bullets: [
      "FastAPI services and background workers",
      "Authentication, authorization, and rate limiting",
      "Monitoring and observability hooks",
    ],
  },
  {
    id: "dashboards",
    title: "Dashboards & Admin Panels",
    tagline: "A clear window into how your product behaves.",
    description:
      "Admin and analytics surfaces that give your team insight without overwhelming them.",
    bullets: [
      "Role‑based admin panels",
      "Metrics and health dashboards",
      "Internal tooling to speed up operations",
    ],
  },
];

