"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Same command signature (M + 3 C) in both paths so the `d` attribute can
   interpolate cleanly between them. */
const MESSY = "M3,13 C31,3 46,23 76,11 C106,-1 121,21 151,10 C181,-1 196,19 235,11";
const CLEAR = "M3,12 C31,12 46,12 76,12 C106,12 121,12 151,12 C181,12 196,12 235,12";

/**
 * The site's signature interaction: a tangled scribble under the word
 * "messy" that resolves itself into a clean rule a beat after load —
 * and re-tangles while you hover it.
 *
 * Under prefers-reduced-motion it renders the resolved line, statically.
 */
export function ScribbleUnderline({ color = "var(--color-data)" }: { color?: string }) {
  const reduce = useReducedMotion();
  const [tangled, setTangled] = useState(false);

  if (reduce) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 238 24"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-[0.18em] h-[0.3em] w-full overflow-visible"
      >
        <path d={CLEAR} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 238 24"
      preserveAspectRatio="none"
      className="absolute inset-x-0 -bottom-[0.18em] h-[0.3em] w-full overflow-visible"
      onMouseEnter={() => setTangled(true)}
      onMouseLeave={() => setTangled(false)}
    >
      <motion.path
        initial={{ d: MESSY, pathLength: 0 }}
        animate={{ d: tangled ? MESSY : CLEAR, pathLength: 1 }}
        transition={{
          pathLength: { duration: 0.7, delay: 0.35, ease: "easeOut" },
          d: { duration: 0.9, delay: tangled ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] },
        }}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </svg>
  );
}
