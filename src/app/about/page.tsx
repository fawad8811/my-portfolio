import type { Metadata } from "next";
import { TechStackSection } from "@/components/sections/home/tech-stack";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-10">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          About Fawad
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          I&apos;m a Mobile &amp; Software Engineer who enjoys working on
          products where mobile, web, and backend all come together. Most of my
          work sits at the intersection of Flutter apps, modern web frontends,
          and clean APIs—with a growing amount of AI and automation layered on
          top.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          I tend to work best with small, focused teams: founders who want a
          calm but fast build, and product teams that care about long‑term
          stability as much as shipping the next feature.
        </p>
      </section>

      <section className="mb-10 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Values
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                Calm delivery over big launches.
              </span>{" "}
              Ship small, observable changes instead of once‑a‑quarter
              rewrites.
            </li>
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                Clear trade‑offs.
              </span>{" "}
              Every decision is a trade; I make those explicit so teams know
              what they&apos;re buying.
            </li>
            <li>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                Strong defaults, light process.
              </span>{" "}
              Enough structure to move quickly, not so much that it slows
              everyone down.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            How I like to work
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
            <li>Weekly check‑ins with clear goals and honest status.</li>
            <li>Short feedback loops with design and product.</li>
            <li>Written notes so decisions don&apos;t live only in calls.</li>
          </ul>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
          Tools I use
        </h2>
        <TechStackSection />
      </section>
    </div>
  );
}

