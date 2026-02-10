import { Brain, Smartphone, Globe2, Bot, Cloud, LayoutDashboard } from "lucide-react";
import { Card } from "@/components/ui/card";
import { FlipCardBasic } from "@/components/ui/flip-card-basic";

const items = [
  {
    icon: Brain,
    title: "AI‑assisted products",
    body: "Designing flows where AI acts as a quiet assistant—helping users decide faster without getting in the way.",
  },
  {
    icon: Smartphone,
    title: "Mobile apps",
    body: "Flutter apps that feel native, handle offline gracefully, and are easy to evolve with your roadmap.",
  },
  {
    icon: Globe2,
    title: "Web experiences",
    body: "Next.js frontends that are fast, SEO‑friendly, and tuned for conversion, not vanity metrics.",
  },
  {
    icon: Bot,
    title: "Automation",
    body: "Workflows that plug into your stack—CRMs, ticketing, back office—so teams can focus on higher‑leverage work.",
  },
  {
    icon: Cloud,
    title: "Backend & APIs",
    body: "FastAPI and Node services that stay boring in production: observable, documented, and predictable.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & ops tools",
    body: "Clear surfaces for operators and founders to understand what’s working and what needs attention.",
  },
];

export function CapabilitiesSection() {
  return (
    <section
      id="what-i-do"
      className="border-b border-zinc-200/70 bg-white px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Skills &amp; focus
          </h2>
          <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            What I bring to the teams I join.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            Most of my work sits where Flutter apps, web surfaces, and APIs meet:
            turning product ideas into reliable, measurable features.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <FlipCardBasic
              key={item.title}
              className="h-full"
              front={
                <Card className="flex h-full flex-col gap-3 border-zinc-200/90 bg-white/90 shadow-[0_16px_45px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(15,23,42,0.10)] dark:border-zinc-800/90 dark:bg-zinc-900/90">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
                    <item.icon size={18} />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {item.body}
                  </p>
                </Card>
              }
              back={
                <Card className="flex h-full flex-col justify-between gap-3 border-zinc-200/90 bg-zinc-950 text-zinc-50 shadow-[0_18px_55px_rgba(15,23,42,0.7)] dark:border-zinc-700/80 dark:bg-zinc-900">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-50/10 text-zinc-100">
                      <item.icon size={16} />
                    </div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {item.body}
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                    Hover or tap to flip
                  </p>
                </Card>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

