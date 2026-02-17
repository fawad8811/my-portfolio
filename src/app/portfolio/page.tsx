import type { Metadata } from "next";
import Link from "next/link";
import { appsRecord } from "@/data/appsRecord";
import { caseStudies } from "@/data/caseStudies";
import { Card } from "@/components/ui/card";
import portfolioAppImages from "@/data/portfolio-app-images.json";

export const metadata: Metadata = {
  title: "Portfolio",
};

const filters = [
  { id: "all", label: "All" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" },
  { id: "automation", label: "Automation" },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Portfolio &amp; Case Studies
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          A sample of projects across mobile, web, and AI. Filters are for
          orientation only; click into a case study to see more detail.
        </p>
      </section>

      <section className="mb-6 flex flex-wrap gap-2 text-xs">
        {filters.map((f) => (
          <span
            key={f.id}
            className="cursor-default rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {f.label}
          </span>
        ))}
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {caseStudies.map((cs) => (
          <Card key={cs.slug} className="flex h-full flex-col">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              {cs.client} · {cs.period}
            </p>
            <h2 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              {cs.title}
            </h2>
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
              View case study
            </Link>
          </Card>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          My Apps
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          Apps I&apos;ve designed or built—Figma, Play Store, App Store, and web
          links where available.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {appsRecord.map((app) => {
            const links = [
              { label: "Figma", url: app.figma?.trim() },
              { label: "Android", url: app.android?.trim() },
              { label: "iOS", url: app.ios?.trim() },
              { label: "Web", url: app.web?.trim() },
            ].filter((l) => l.url);
            const imageUrl =
              app.image ||
              (portfolioAppImages as Record<string, string>)[app.slug] ||
              null;
            return (
              <Link
                key={app.slug}
                href={`/portfolio/app/${app.slug}`}
                className="group block"
              >
                <Card className="flex h-full flex-col overflow-hidden transition hover:shadow-md">
                  {/* Image or placeholder */}
                  <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-900">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt=""
                        className="h-full w-full object-cover transition group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center text-zinc-400 dark:text-zinc-500"
                        aria-hidden
                      >
                        <span className="text-xs">No image</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 group-hover:underline">
                      {app.name}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {links.length > 0 ? (
                        links.map((l) => (
                          <span
                            key={l.label}
                            className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                          >
                            {l.label}
                          </span>
                        ))
                      ) : (
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          Links TBD
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

