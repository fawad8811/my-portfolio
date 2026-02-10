import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Discovery Sprint",
    priceLabel: "Fixed scope",
    summary:
      "A focused 1–2 week engagement to clarify the problem, shape the solution, and de‑risk the first build.",
    bestFor: "Early‑stage ideas, new initiatives, or aligning stakeholders.",
  },
  {
    name: "Build Cycle",
    priceLabel: "Weekly / monthly",
    summary:
      "Hands‑on delivery across mobile, web, and backend. We ship in tight, observable increments.",
    bestFor: "Founders and teams who want an experienced builder embedded.",
  },
  {
    name: "Dedicated Partner",
    priceLabel: "Retainer",
    summary:
      "Ongoing technical leadership: roadmap shaping, architecture decisions, and selective implementation.",
    bestFor: "Teams that want a part‑time CTO without a full‑time hire.",
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-b border-zinc-200/70 bg-zinc-50 px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            How we can work together
          </h2>
          <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Simple engagement models, no surprises.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className="flex h-full flex-col border-zinc-200/90 bg-white/95 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] dark:border-zinc-800/90 dark:bg-zinc-900/95"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                {plan.priceLabel}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {plan.summary}
              </p>
              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                Best for: {plan.bestFor}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

