import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Writing
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Short, practical notes on shipping mobile and web products, adding AI
          where it makes sense, and keeping releases calm.
        </p>
      </section>

      <section className="space-y-5">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="rounded-2xl border border-zinc-200/80 bg-zinc-50 p-5 text-sm text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-950 dark:text-zinc-200"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              {post.date} · {post.readingTime}
            </p>
            <h2 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              <Link
                href={`/blog/${post.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              {post.excerpt}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}

