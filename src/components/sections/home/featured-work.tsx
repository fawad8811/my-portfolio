import Link from "next/link";
import { Card } from "@/components/ui/card";
import { caseStudies } from "@/data/caseStudies";

export function FeaturedWorkSection() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section
      id="featured-work"
      className="border-b border-zinc-200/70 bg-zinc-50 px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              Featured work
            </h2>
            <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              A few projects that show how I think.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
          >
            View all case studies
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((cs) => (
            <Card
              key={cs.slug}
              className="flex h-full flex-col border-zinc-200/90 bg-white/95 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_70px_rgba(15,23,42,0.12)] dark:border-zinc-800/90 dark:bg-zinc-900/95"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                {cs.client} · {cs.period}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {cs.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-zinc-600 dark:text-zinc-300">
                {cs.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {cs.type.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {t.toUpperCase()}
                  </span>
                ))}
              </div>
              <Link
                href={`/portfolio/${cs.slug}`}
                className="mt-4 text-xs font-medium text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
              >
                Read case study
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

