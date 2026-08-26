"use client";

import { useState, useRef } from "react";
import { Shuffle } from "lucide-react";
import { siteConfig, DISCIPLINE, type DisciplineKey } from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";
import { BarFigure } from "@/components/charts/bar-figure";

const experiments = siteConfig.lab.experiments;

/**
 * The page's one inverted surface. Everything else is quiet paper, so the
 * Lab reads as a genuine change in register — the room where the work
 * happens, not another sheet of the notebook.
 *
 * Accents switch to their `onDark` pair here; the paper values fail
 * contrast on ink. See DISCIPLINE in site.config.ts.
 */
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
    <section id="lab" className="scroll-mt-20 bg-ink text-ink-on-dark">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-28">
        <SectionMarker index="02" title="The lab" onDark />

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display max-w-[14ch] text-[2.75rem] sm:text-[4rem]">
              Smaller questions, <em className="italic">faster</em> answers.
            </h2>
            <p className="prose-measure mt-5 text-[0.9375rem] text-ink-on-dark/65">
              {siteConfig.lab.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={surpriseMe}
            className="group inline-flex items-center gap-2.5 border border-ink-on-dark/25 px-5 py-3 text-sm font-medium text-ink-on-dark transition-colors hover:bg-ink-on-dark hover:text-ink"
          >
            <Shuffle
              aria-hidden="true"
              className="size-4 transition-transform duration-500 group-hover:rotate-180"
            />
            Surprise me
          </button>
        </div>

        {/* Deliberately irregular: the one experiment with a chart takes two
            columns, which fills the 5-card grid exactly at every breakpoint. */}
        <ul className="mt-14 grid grid-cols-1 gap-px border border-rule-dark bg-rule-dark sm:grid-cols-2 lg:grid-cols-3">
          {experiments.map((x, i) => {
            const d = DISCIPLINE[x.discipline as DisciplineKey];
            const accent = d.onDark;
            const isHighlighted = highlighted === i;
            const wide = x.span === "wide";

            return (
              <li
                key={x.n}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                tabIndex={-1}
                onBlur={() => isHighlighted && setHighlighted(null)}
                className={`group relative flex flex-col p-7 outline-none transition-colors duration-300 sm:p-8 ${
                  wide ? "sm:col-span-2" : ""
                } ${isHighlighted ? "bg-ink-soft" : "bg-ink"}`}
              >
                {/* Accent rule that draws across on hover / random pick */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left transition-transform duration-500 ${
                    isHighlighted ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  style={{ background: accent }}
                />

                <div className="flex items-baseline justify-between gap-4">
                  <span className="label" style={{ color: accent }}>
                    EXP {x.n}
                  </span>
                  <span className="label text-ink-on-dark/40">{x.status}</span>
                </div>

                {/* The charted experiment splits into two columns; the rest
                    are a single column of running text. */}
                <div
                  className={
                    wide ? "mt-5 grid flex-1 gap-x-12 gap-y-8 lg:grid-cols-2" : "contents"
                  }
                >
                  <div className={wide ? "flex flex-col" : "contents"}>
                    <h3
                      className={`display ${wide ? "" : "mt-5"} ${
                        wide
                          ? "text-[1.75rem] sm:text-[2.125rem]"
                          : "text-[1.5rem] sm:text-[1.75rem]"
                      } leading-[1.1]`}
                    >
                      {x.question}
                    </h3>

                    <dl className="mt-6 space-y-3.5 text-[0.875rem] leading-relaxed">
                      <div>
                        <dt className="label text-ink-on-dark/40">Hypothesis</dt>
                        <dd className="mt-1 italic text-ink-on-dark/65">{x.hypothesis}</dd>
                      </div>
                      <div>
                        <dt className="label text-ink-on-dark/40">Tried</dt>
                        <dd className="mt-1 text-ink-on-dark/65">{x.tried}</dd>
                      </div>
                      {"unexpected" in x && (
                        <div>
                          <dt className="label text-ink-on-dark/40">Didn&rsquo;t expect</dt>
                          <dd className="mt-1 text-ink-on-dark/65">{x.unexpected}</dd>
                        </div>
                      )}
                    </dl>

                    <p
                      className="mt-auto border-t pt-4 text-[0.9375rem] font-medium leading-relaxed"
                      style={{ borderColor: "var(--color-rule-dark)", color: accent }}
                    >
                      {x.result}
                    </p>
                  </div>

                  {"chart" in x && (
                    <div className="flex flex-col">
                      <BarFigure
                        bars={x.chart.bars}
                        unit={x.chart.unit}
                        caption={x.chart.caption}
                        average={x.chart.average}
                        averageLabel={x.chart.averageLabel}
                        color={accent}
                      />

                      {/* Method sits with the figure it describes. */}
                      <dl className="mt-auto grid gap-x-8 gap-y-4 border-t border-rule-dark pt-5 sm:grid-cols-2">
                        <div>
                          <dt className="label text-ink-on-dark/40">Dataset</dt>
                          <dd className="mt-1.5 font-mono text-[0.75rem] leading-relaxed text-ink-on-dark/65">
                            {x.dataset}
                          </dd>
                        </div>
                        <div>
                          <dt className="label text-ink-on-dark/40">Method</dt>
                          <dd className="mt-1.5 font-mono text-[0.75rem] leading-relaxed text-ink-on-dark/65">
                            {x.method}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
