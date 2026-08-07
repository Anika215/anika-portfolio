"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Restrained scroll reveal: a short lift and fade, once. Deliberately
 * subtle — the page should not feel like it is performing as you scroll.
 *
 * Two things keep this safe for reduced-motion users:
 *
 * 1. The component type never changes. Swapping `motion.article` for a plain
 *    `article` makes React reuse the same DOM node, stranding the inline
 *    `opacity: 0` Framer set imperatively — which permanently hides content.
 *    So we always render the motion component and vary only its props.
 * 2. `data-reveal` is force-shown by a `!important` rule in globals.css under
 *    `prefers-reduced-motion`, so content is visible even if JS never runs or
 *    the media query resolves late.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      data-reveal=""
      className={className}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
