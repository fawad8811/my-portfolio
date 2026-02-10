import { Card } from "@/components/ui/card";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-zinc-200/70 bg-zinc-50 px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Testimonials
          </h2>
          <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Teams I&apos;ve worked with on real products.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card
              key={t.name + t.company}
              className="h-full border-zinc-200/90 bg-white/95 p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] dark:border-zinc-800/90 dark:bg-zinc-900/95"
            >
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                “{t.quote}”
              </p>
              <div className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                <p className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {t.name}
                </p>
                <p>
                  {t.role} · {t.company}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

