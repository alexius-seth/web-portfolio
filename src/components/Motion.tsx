"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
    >
      {children}
    </MotionConfig>
  );
}

// Slanted leading edge. The open shape overshoots the box so it never crops hover glows.
const WIPE = {
  hidden: { clipPath: "polygon(-20% -20%, -20% -20%, -45% 120%, -45% 120%)" },
  visible: { clipPath: "polygon(-20% -20%, 145% -20%, 120% 120%, -45% 120%)" },
};

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    // The outer box is what gets observed: a fully clipped element may never count as in view
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      <motion.div
        className="ink-reveal h-full"
        variants={WIPE}
        transition={{ duration: 0.65, delay, ease: [0.7, 0, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ChapterTitle({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <h2 className="font-display uppercase text-6xl sm:text-8xl leading-none tracking-[0.08em] text-bone">
        {children}
      </h2>
      <span aria-hidden="true" className="brush mt-4 block h-3 w-40 sm:w-64 bg-crimson" />
    </Reveal>
  );
}
