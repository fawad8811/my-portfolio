"use client";

import { techStack } from "@/data/techStack";
import { motion } from "framer-motion";

export function TechStackSection() {
  return (
    <section
      id="tech"
      className="border-b border-zinc-200/70 bg-white px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 max-w-xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Tools I use
          </h2>
          <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Stacks I&apos;m comfortable shipping with.
          </p>
        </div>
        <motion.div
          className="flex flex-wrap gap-2 text-xs"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {techStack.map((t, index) => (
            <motion.span
              key={t}
              variants={{
                hidden: { opacity: 0, y: 10, scale: 0.9 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.25,
                    delay: index * 0.035,
                    ease: "easeOut",
                  },
                },
              }}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-medium text-zinc-700 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

