import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { appsRecord, getAppBySlug } from "@/data/appsRecord";
import portfolioAppImages from "@/data/portfolio-app-images.json";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) return { title: "App" };
  return {
    title: app.name,
    description: app.summary,
  };
}

export function generateStaticParams() {
  return appsRecord.map((app) => ({ slug: app.slug }));
}

const imagesMap = portfolioAppImages as Record<string, string>;

function AppDetailContent({ slug }: { slug: string }) {
  const app = getAppBySlug(slug);
  if (!app) notFound();

  const coverImage =
    app.image ||
    imagesMap[`${slug}-screenshot`] ||
    imagesMap[slug] ||
    null;

  const links = [
    { label: "Figma", url: app.figma?.trim(), icon: "Figma" },
    { label: "Android", url: app.android?.trim(), icon: "Android" },
    { label: "iOS", url: app.ios?.trim(), icon: "App Store" },
    { label: "Web", url: app.web?.trim(), icon: "Web" },
  ].filter((l) => l.url);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/portfolio"
        className="text-xs text-zinc-500 underline-offset-4 hover:underline"
      >
        ← Back to portfolio
      </Link>

      <header className="mt-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {app.name}
        </h1>
        {app.summary && (
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {app.summary}
          </p>
        )}
      </header>

      {/* Cover image or placeholder */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900">
        {coverImage ? (
          <div className="aspect-video w-full">
            <img
              src={coverImage}
              alt={app.name}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            className="flex aspect-video w-full items-center justify-center text-zinc-400 dark:text-zinc-500"
            aria-hidden
          >
            <span className="text-sm">No image yet</span>
          </div>
        )}
      </div>

      {/* Links */}
      <section className="mt-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Links
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {links.length > 0 ? (
            links.map((l) => (
              <Link
                key={l.label}
                href={l.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                {l.label}
              </Link>
            ))
          ) : (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Links will be added soon.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default async function AppDetailPage({ params }: Params) {
  const { slug } = await params;
  return <AppDetailContent slug={slug} />;
}
