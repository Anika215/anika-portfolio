"use client";

import { useState, useRef } from "react";
import { Shuffle } from "lucide-react";
import { siteConfig, DISCIPLINE, type DisciplineKey } from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";

const experiments = siteConfig.lab.experiments;

export function Lab() {
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  // "Surprise me" — picks an experiment at random, scrolls it into view and
  // holds a highlight on it briefly. Never repeats the current pick.
  const surpriseMe = () => {
    const candidates = experiments.map((_, i) => i).filter((i) => i !== highlighted);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setHighlighted(pick);
    itemRefs.current[pick]?.scrollIntoView({ block: "center", behavior: "smooth" });
    itemRefs.current[pick]?.focus({ preventScroll: true });
  };

  return (
    <section id="lab" className="scroll-mt-20 border-b border-rule bg-paper-warm">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-28">
        <SectionMarker index="02" title="The lab" />

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display max-w-[14ch] text-[2.75rem] sm:text-[4rem]">
              Smaller questions, <em className="italic">faster</em> answers.
            </h2>
            <p className="prose-measure mt-5 text-[0.9375rem] text-fg-muted">
              {siteConfig.lab.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={surpriseMe}
            className="group inline-flex items-center gap-2.5 border border-rule-strong bg-paper px-5 py-3 text-sm font-medium text-fg transition-colors hover:bg-ink hover:text-paper"
          >
            <Shuffle
              aria-hidden="true"
              className="size-4 transition-transform duration-500 group-hover:rotate-180"
            />
            Surprise me
          </button>
        </div>

        {/* Deliberately irregular: `wide` experiments take two columns */}
        <ul className="mt-14 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {experiments.map((x, i) => {
            const d = DISCIPLINE[x.discipline as DisciplineKey];
            const isHighlighted = highlighted === i;

            return (
              <li
                key={x.n}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                tabIndex={-1}
                onBlur={() => isHighlighted && setHighlighted(null)}
                className={`group relative flex flex-col bg-paper p-7 outline-none transition-colors duration-300 sm:p-8 ${
                  x.span === "wide" ? "lg:col-span-2" : ""
                } ${isHighlighted ? "bg-paper-raised" : ""}`}
              >
                {/* Accent rule that draws across on hover / random pick */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left transition-transform duration-500 ${
                    isHighlighted ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  style={{ background: d.color }}
                />

                <div className="flex items-baseline justify-between gap-4">
                  <span className="label" style={{ color: d.color }}>
                    EXP {x.n}
                  </span>
                  <span className="label text-fg-faint">{x.status}</span>
                </div>

                <h3
                  className={`display mt-5 ${
                    x.span === "wide" ? "text-[1.75rem] sm:text-[2.125rem]" : "text-[1.5rem] sm:text-[1.75rem]"
                  } leading-[1.1]`}
                >
                  {x.question}
                </h3>

                <dl className="mt-6 space-y-3.5 text-[0.875rem] leading-relaxed">
                  <div>
                    <dt className="label text-fg-faint">Hypothesis</dt>
                    <dd className="mt-1 italic text-fg-muted">{x.hypothesis}</dd>
                  </div>
                  <div>
                    <dt className="label text-fg-faint">Tried</dt>
                    <dd className="mt-1 text-fg-muted">{x.tried}</dd>
                  </div>
                </dl>

                <p
                  className="mt-auto border-t pt-4 text-[0.9375rem] font-medium leading-relaxed"
                  style={{ borderColor: "var(--color-rule)", color: d.color }}
                >
                  {x.result}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
