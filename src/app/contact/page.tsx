import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Contact
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          Share a bit about your product, timelines, and what you&apos;re
          hoping to achieve. I&apos;ll reply with honest thoughts on fit and
          potential next steps.
        </p>
      </section>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)]">
        <ContactForm />

        <aside className="space-y-4 text-sm text-zinc-600 dark:text-zinc-300">
          <div>
            <h2 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Prefer to schedule directly?
            </h2>
            <p className="mt-1 text-sm">
              I usually keep a few slots each week for short, no‑pressure
              calls.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3 rounded-full"
            >
              Open Calendly‑style link
            </Button>
          </div>

          <div className="space-y-1 text-sm">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              Direct contact
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:fawahahmad@gmail.com"
                className="underline-offset-4 hover:underline"
              >
                fawahahmad@gmail.com
              </a>
            </p>
            <p>
              LinkedIn:{" "}
              <a
                href="https://linkedin.com/in/fawad-ahmad-dev"
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
              >
                linkedin.com/in/fawad-ahmad-dev
              </a>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

