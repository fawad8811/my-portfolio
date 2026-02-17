"use client";

import { useEffect, useRef, useState } from "react";

type Position = {
  x: number;
  y: number;
};

export function CursorDot() {
  const [position, setPosition] = useState<Position>({ x: -100, y: -100 });
  const targetRef = useRef<Position | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  // Smooth follow animation
  useEffect(() => {
    let frame: number;

    const animate = () => {
      if (targetRef.current) {
        setPosition((current) => {
          const dx = targetRef.current!.x - current.x;
          const dy = targetRef.current!.y - current.y;
          // Smaller factor => slower, smoother follow
          const ease = 0.16;
          return {
            x: current.x + dx * ease,
            y: current.y + dy * ease,
          };
        });
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed left-0 top-0 z-[1000] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-500/70 bg-zinc-900/85 shadow-[0_0_0_1px_rgba(0,0,0,0.2)] backdrop-blur-sm transition-opacity duration-150 dark:border-white/70 dark:bg-white/85 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.3)] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
      }}
    />
  );
}

