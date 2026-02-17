"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HexagonBackground } from "@/components/animate-ui/components/backgrounds/hexagon";
import { Button } from "@/components/ui/button";
import { NoiseBackground } from "@/components/ui/noise-background";
import { ThreeDCardDemo } from "./three-d-card-demo";

const rotatingWords = ["mobile", "web", "AI"];

function RotatingWord() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = rotatingWords[wordIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing forward
        const next = currentWord.slice(0, displayText.length + 1);
        setDisplayText(next);
        if (next === currentWord) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        // Deleting
        const next = currentWord.slice(0, displayText.length - 1);
        setDisplayText(next);
        if (next === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        }
      }
    };

    const delay = isDeleting ? 60 : 110;
    const timeout = setTimeout(tick, delay);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex]);

  const safeText = displayText || rotatingWords[wordIndex].charAt(0);

  return (
    <span className="relative inline-flex min-w-[5.2rem] items-baseline">
      <span className="bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-500 bg-clip-text text-transparent dark:from-zinc-50 dark:via-zinc-200 dark:to-zinc-400">
        {safeText}
      </span>
    </span>
  );
}

export function HomeHero() {
  const [mousePosition, setMousePosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/80 px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16"
      onMouseMove={(e) =>
        setMousePosition({ x: e.clientX, y: e.clientY })
      }
      onMouseLeave={() => setMousePosition(null)}
    >
      <HexagonBackground
        className="absolute inset-0"
        mousePosition={mousePosition}
      />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,_#6366f180,_transparent_60%)] opacity-60 blur-3xl dark:opacity-70" />
        <div className="absolute bottom-0 right-[-80px] h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,_#ec489980,_transparent_60%)] opacity-60 blur-3xl dark:opacity-70" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-10 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.65 }}
          className="max-w-xl"
        >
          <p className="mb-3 inline-flex items-center rounded-full border border-zinc-200/80 bg-white/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 shadow-sm backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:text-zinc-400">
            Fawad Ahmad · Flutter &amp; Mobile Engineer
          </p>
          <h1 className="mb-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl dark:text-zinc-50">
            I design &amp; ship production mobile apps across <RotatingWord />
          </h1>
          <p className="mb-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300/90">
            4+ years building Flutter apps, real‑time backends, and the web
            surfaces around them—from first MVPs to store‑ready releases.
          </p>
          <p className="mb-6 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300/90">
            I care about smooth UX, predictable performance, and code that&apos;s
            easy for teams to live with long after the first launch.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <NoiseBackground containerClassName="h-11 px-[2px]">
              <Link
                href="/portfolio"
                className="inline-flex h-10 items-center justify-center rounded-full bg-neutral-950/90 px-5 text-sm font-medium text-zinc-50 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset] transition-transform duration-100 hover:scale-[0.99]"
              >
                View work
              </Link>
            </NoiseBackground>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.8 }}
          className="relative ml-auto flex max-w-md flex-1 justify-end"
        >
          <ThreeDCardDemo />
        </motion.div>
      </div>
    </section>
  );
}

