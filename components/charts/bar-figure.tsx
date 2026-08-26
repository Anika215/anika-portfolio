"use client";

import { motion, useReducedMotion } from "framer-motion";

type Bar = { label: string; value: number };

/**
 * Hand-rolled bar chart for the featured investigation — no charting
 * dependency.
 * Bars are decorative; the label and value are real text, so the figure is
 * readable by assistive tech without any ARIA scaffolding.
 *
 * Sized for the inverted (ink) panel.
 */
export function BarFigure({
  bars,
  unit = "%",
  caption,
  average,
  averageLabel,
  color = "var(--color-data)",
}: {
  bars: readonly Bar[];
  unit?: string;
  caption?: string;
  average?: number;
  averageLabel?: string;
  color?: string;
}) {
  const reduce = useReducedMotion();
  const max = 100;

  return (
    <figure>
      <ul className="space-y-3.5">
        {bars.map((bar, i) => (
          <li key={bar.label} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-4">
            <span className="label text-right text-ink-on-dark/60">{bar.label}</span>

            <span className="relative block h-7 bg-ink-on-dark/[0.07]">
              {/* average marker */}
              {average !== undefined && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 z-10 w-px bg-ink-on-dark/45"
                  style={{ left: `${(average / max) * 100}%` }}
                />
              )}
              <motion.span
                aria-hidden="true"
                data-reveal-bar=""
                className="absolute inset-y-0 left-0 block"
                style={{
                  background: color,
                  width: `${(bar.value / max) * 100}%`,
                  transformOrigin: "left center",
                }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={reduce ? undefined : { scaleX: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>

            <span className="font-mono text-sm tabular-nums text-ink-on-dark">
              {bar.value}
              <span className="text-ink-on-dark/50">{unit}</span>
            </span>
          </li>
        ))}
      </ul>

      {(caption || averageLabel) && (
        <figcaption className="mt-6 border-t border-rule-dark pt-4">
          {caption && <p className="text-[0.8125rem] text-ink-on-dark/60">{caption}</p>}
          {averageLabel && (
            <p className="label mt-2 flex items-center gap-2 text-ink-on-dark/45">
              <span aria-hidden="true" className="inline-block h-3 w-px bg-ink-on-dark/45" />
              {averageLabel}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
