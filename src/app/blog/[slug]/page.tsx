import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import Link from "next/link";

type Params = {
  params: {
    slug: string;
  };
};

export function generateMetadata({ params }: Params): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Post" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: Params) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="text-xs text-zinc-500 underline-offset-4 hover:underline"
      >
        ← Back to blog
      </Link>

      <article className="mt-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          {post.date} · {post.readingTime}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
          {post.excerpt}
        </p>
        <div className="mt-6 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
          {post.content.trim().split("\n\n").map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </article>
    </div>
  );
}

