export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string; // MDX‑ready: can be migrated to MDX files later
};

export const blogPosts: BlogPost[] = [
  {
    slug: "shipping-small-safe-releases",
    title: "Shipping Small, Safe Releases on Mobile and Web",
    excerpt:
      "Why shrinking the size of each release usually speeds up delivery instead of slowing you down.",
    date: "2025-01-15",
    readingTime: "6 min read",
    tags: ["process", "mobile", "web"],
    content: `
Releases rarely go wrong because a single line of code misbehaves.
They go wrong because too many changes move together and it's hard to reason about what actually broke.

In this post I walk through how I structure releases across mobile, web, and backend so each one feels small, safe, and boring—even when the roadmap is ambitious.

I cover:

- Choosing a release rhythm that your team can actually keep.
- Structuring work so UX, API, and data changes don't collide.
- The minimum observability you need before you trust automation.
`,
  },
  {
    slug: "designing-ai-assisted-flows",
    title: "Designing AI‑Assisted Flows That Don’t Get in the Way",
    excerpt:
      "AI should feel like a quiet assistant, not a loud co‑pilot. A few principles that keep it useful.",
    date: "2025-02-02",
    readingTime: "8 min read",
    tags: ["ai", "product"],
    content: `
Most AI features fail not because the model is weak, but because the surrounding UX is confusing.

Good AI assistance feels like autocomplete for decisions: always optional, never blocking, and easy to correct.

I share patterns I've used for:

- Inline suggestions that are easy to accept or ignore.
- Guardrails that prevent expensive or dangerous actions.
- Recovery paths when the model is confidently wrong.
`,
  },
  {
    slug: "picking-your-tech-stack",
    title: "Picking a Tech Stack That Won’t Box You In",
    excerpt:
      "Early technical choices should make it easier—not harder—to change direction later.",
    date: "2025-02-20",
    readingTime: "5 min read",
    tags: ["architecture", "founders"],
    content: `
Founders are rightly nervous about picking the "wrong" stack.

In practice, most successful products evolve across multiple stacks over time. The important part is picking tools that are boring to maintain and easy to hire for later.

I'll walk through:

- When Flutter is the right answer for mobile.
- When Next.js shines for web and dashboards.
- How to think about Python/FastAPI vs Node.js for your backend.
`,
  },
];

