"use client";

import { useState } from "react";

/**
 * Quiet easter egg: a footnote marker that cycles through honest asides.
 * Small, keyboard-reachable, and does nothing anyone needs — which is the
 * point.
 */
const NOTES = [
  "This site is a notebook, so it is permanently unfinished.",
  "The scribble under “messy” untangles itself. Hover it again.",
  "Every number here can be traced back to how it was measured.",
  "Built between an agentic payments roadmap and too much coffee.",
  "Still deciding which three projects deserve the front page.",
];

export function FooterNote() {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);

  return (
    <p className="font-mono text-xs text-fg-faint">
      <button
        type="button"
        onClick={() => {
          setSeen(true);
          setI((v) => (v + 1) % NOTES.length);
        }}
        aria-label={seen ? "Show another footnote" : "Show a footnote"}
        className="mr-2 align-super text-[0.65rem] text-fg-faint transition-colors hover:text-data focus-visible:text-data"
      >
        [{seen ? i + 1 : "?"}]
      </button>
      <span className={seen ? "italic" : "italic opacity-60"}>
        {seen ? NOTES[i] : "There is a footnote here."}
      </span>
    </p>
  );
}
