import Link from "next/link";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 px-4 py-14 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(244,244,245,0.22),_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.32),_transparent_60%)] px-6 py-10 shadow-[0_24px_80px_rgba(15,23,42,0.65)] sm:px-10 sm:py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
            Final call to action
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Have a product in mind that deserves a calm, reliable build?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-200">
            Whether you&apos;re validating an idea, rebuilding something that
            feels fragile, or adding AI into an existing workflow, I&apos;d be
            happy to take a look and share how I&apos;d approach it.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-zinc-50 text-zinc-900 hover:bg-white"
            >
              <Link href="/contact">Book a call</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="rounded-full border border-zinc-400/50 bg-transparent text-zinc-100 hover:bg-zinc-800"
            >
              <Link href="/portfolio">View case studies</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

