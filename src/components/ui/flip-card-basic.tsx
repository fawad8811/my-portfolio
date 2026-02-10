"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type FlipCardBasicProps = {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
};

export function FlipCardBasic({ front, back, className }: FlipCardBasicProps) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  const isTouchDevice =
    typeof window !== "undefined" && "ontouchstart" in window;

  const handleClick = () => {
    if (isTouchDevice) setIsFlipped((v) => !v);
  };

  const handleMouseEnter = () => {
    if (!isTouchDevice) setIsFlipped(true);
  };

  const handleMouseLeave = () => {
    if (!isTouchDevice) setIsFlipped(false);
  };

  const cardVariants = {
    front: { rotateY: 0, transition: { duration: 0.45, ease: "easeOut" } },
    back: { rotateY: 180, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <div
      className={cn(
        "relative min-h-[210px] w-full cursor-pointer [perspective:1000px]",
        className
      )}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Front */}
      <motion.div
        className="absolute inset-0 [backface-visibility:hidden]"
        animate={isFlipped ? "back" : "front"}
        variants={cardVariants}
        style={{ transformStyle: "preserve-3d" }}
      >
        {front}
      </motion.div>

      {/* Back */}
      <motion.div
        className="absolute inset-0 [backface-visibility:hidden]"
        initial={{ rotateY: 180 }}
        animate={isFlipped ? "front" : "back"}
        variants={cardVariants}
        style={{ transformStyle: "preserve-3d", rotateY: 180 }}
      >
        {back}
      </motion.div>
    </div>
  );
}

