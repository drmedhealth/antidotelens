"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** House motion budget: short and functional. Nothing waits on an animation. */
export const FAST = 0.15;
export const EASE = [0.2, 0, 0, 1] as const;

/**
 * Quick fade for marketing sections as they scroll in (150 ms, opacity only). Content is in the
 * static HTML; reduced motion renders it with no transition at all. Never used on results.
 */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: FAST, ease: EASE }}
    >
      {children}
    </Component>
  );
}
