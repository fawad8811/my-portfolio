export function TrustRow() {
  return (
    <section className="border-b border-zinc-200/70 bg-white/80 px-4 py-6 text-xs text-zinc-500 dark:border-zinc-800/80 dark:bg-zinc-950/60 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          Trusted on projects for
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
          <span>Product startups</span>
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span>Media & content platforms</span>
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span>B2B SaaS</span>
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span>AI & automation studios</span>
        </div>
      </div>
    </section>
  );
}

