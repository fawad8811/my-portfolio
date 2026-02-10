import type { Metadata } from "next";
import { services } from "@/data/services";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Services
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          I help founders and teams design, build, and ship calm, reliable
          software across mobile, web, and backend—with AI and automation where
          it genuinely helps.
        </p>
      </section>

      <section className="mb-10 grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.id}>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              {service.tagline}
            </p>
            <h2 className="mt-1 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              {service.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {service.description}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
              {service.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </Card>
        ))}
      </section>

      <section className="rounded-2xl border border-zinc-200/80 bg-zinc-50 px-5 py-6 text-sm text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-950 dark:text-zinc-200 sm:px-6">
        <h2 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
          How we work together
        </h2>
        <p className="mt-2 max-w-2xl">
          Most projects start with a short discovery call and, if it makes
          sense, a focused discovery sprint. From there we decide whether a
          fixed‑scope build, longer engagement, or lightweight advisory setup is
          the best fit.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild size="sm" className="rounded-full">
            <Link href="/contact">Book a call</Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="rounded-full">
            <Link href="/portfolio">View case studies</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

