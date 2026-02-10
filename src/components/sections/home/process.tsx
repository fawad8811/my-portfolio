const steps = [
  {
    label: "Discover",
    body: "Clarify the problem, constraints, and success criteria. We align on what a good outcome looks like.",
  },
  {
    label: "Design",
    body: "Shape flows, architecture, and delivery plan. Enough detail to move fast, not so much that we get stuck.",
  },
  {
    label: "Build",
    body: "Ship in tight, testable increments with clear checkpoints and room for feedback.",
  },
  {
    label: "Launch",
    body: "Stabilize, observe, and refine. Set up the basics for monitoring, analytics, and future iterations.",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-zinc-200/70 bg-white px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Process
          </h2>
          <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            A simple, calm way to move from idea to launch.
          </p>
        </div>
        <ol className="grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.label} className="relative">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] text-white dark:bg-zinc-100 dark:text-zinc-900">
                  {index + 1}
                </span>
                <span>{step.label}</span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

