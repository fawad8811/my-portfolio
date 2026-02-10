import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";

type Params = {
  params: {
    slug: string;
  };
};

export function generateMetadata({ params }: Params): Metadata {
  const cs = caseStudies.find((c) => c.slug === params.slug);
  if (!cs) return { title: "Case study" };
  return {
    title: cs.title,
    description: cs.summary,
  };
}

export default function CaseStudyPage({ params }: Params) {
  const currentIndex = caseStudies.findIndex((c) => c.slug === params.slug);
  if (currentIndex === -1) return notFound();
  const cs = caseStudies[currentIndex];
  const next = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/portfolio"
        className="text-xs text-zinc-500 underline-offset-4 hover:underline"
      >
        ← Back to portfolio
      </Link>

      <header className="mt-4 mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          {cs.client} · {cs.period}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {cs.title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {cs.summary}
        </p>
        <div className="mt-3 flex flex-wrap gap-1 text-[11px]">
          {cs.type.map((t) => (
            <span
              key={t}
              className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {t.toUpperCase()}
            </span>
          ))}
        </div>
      </header>

      <section className="mb-6 grid gap-6 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.3fr)]">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Problem
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {cs.problem}
          </p>

          <h2 className="mt-6 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Solution
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {cs.solution}
          </p>

          <h2 className="mt-6 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Key features
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
            {cs.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </div>

        <aside className="space-y-4 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-5 text-sm text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-950 dark:text-zinc-200">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Tech stack
            </h3>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              {cs.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Results
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
              {cs.results.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Screenshots
            </h3>
            <div className="mt-2 grid gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <div className="h-20 rounded-xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black shadow-inner dark:from-zinc-800 dark:via-zinc-900 dark:to-black" />
              <div className="h-20 rounded-xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black shadow-inner dark:from-zinc-800 dark:via-zinc-900 dark:to-black" />
            </div>
          </div>
        </aside>
      </section>

      <section className="mt-8 border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <p className="mb-1 font-medium">Next project</p>
        <Link
          href={`/portfolio/${next.slug}`}
          className="text-xs text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-200"
        >
          {next.title} →
        </Link>
      </section>
    </div>
  );
}

