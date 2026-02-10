"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function IntroOverlay() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"center" | "move">("center");
  const [target, setTarget] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Measure after layout + header mount
      const measure = () => {
        const el = document.getElementById("header-name");
        if (el) {
          const rect = el.getBoundingClientRect();
          const centerX = window.innerWidth / 2;
          const centerY = window.innerHeight / 2;
          const targetX = rect.left + rect.width / 2;
          const targetY = rect.top + rect.height / 2;
          setTarget({
            x: targetX - centerX,
            y: targetY - centerY,
          });
        }
      };
      // Do it twice: once now, once on next frame to be safe
      measure();
      requestAnimationFrame(measure);
    }

    // 1) Thoda time center me rehne do
    const moveId = setTimeout(() => setPhase("move"), 900);
    // 2) Move animation complete hone ke baad overlay hata do
    const hideId = setTimeout(() => setVisible(false), 1900);

    return () => {
      clearTimeout(moveId);
      clearTimeout(hideId);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            animate={
              phase === "center"
                ? { opacity: 1, y: 0, x: 0, scale: 1 }
                : { opacity: 1, y: target.y, x: target.x, scale: 0.6 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              FAWAD AHMAD
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Mobile · Web · AI
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

