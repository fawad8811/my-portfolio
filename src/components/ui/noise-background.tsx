import * as React from "react";
import { cn } from "@/lib/cn";

type NoiseBackgroundProps = {
  children: React.ReactNode;
  gradientColors?: string[];
  containerClassName?: string;
};

export function NoiseBackground({
  children,
  gradientColors = [
    "rgba(244,63,94,0.9)", // rose-500
    "rgba(56,189,248,0.9)", // sky-400
    "rgba(251,191,36,0.9)", // amber-400
  ],
  containerClassName,
}: NoiseBackgroundProps) {
  const gradient = `linear-gradient(135deg, ${gradientColors.join(", ")})`;

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-neutral-900/70 shadow-[0_18px_40px_rgba(15,23,42,0.65)] backdrop-blur-md dark:border-white/10",
        containerClassName
      )}
    >
      {/* Colorful gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-full opacity-70 blur-[2px]"
        style={{ backgroundImage: gradient }}
      />
      {/* Subtle noise-like texture using CSS gradients (no image) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-full opacity-[0.18] mix-blend-soft-light"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle at 0 0, rgba(255,255,255,0.12) 0, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 3px)",
        }}
      />
      {/* Button content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

