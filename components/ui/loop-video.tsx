"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * A muted, looping clip that behaves like a GIF but weighs a tenth as much.
 * With reduced motion it never autoplays: it shows the poster and native
 * controls, so the visitor chooses to play it.
 */
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster?: string;
  label: string;
  className?: string;
}) {
  // null until the client knows the preference. No `autoPlay` attribute, so
  // nothing moves before we know: a reduced-motion visitor never sees motion.
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce === null) return;
    if (reduce) {
      v.pause();
    } else {
      v.play().catch(() => {
        /* autoplay blocked: the poster stays, which is fine */
      });
    }
  }, [reduce]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduce === true}
      className={className}
    />
  );
}
