import { siteConfig } from "@/site.config";
import { SignalChart } from "@/components/charts/signal-chart";
import { Reveal } from "@/components/ui/motion-safe";

/**
 * The one inverted surface on the page. Everything else is quiet paper, so
 * the Signal reads as a genuine change in register — a magazine spread
 * dropped into the middle of the notebook.
 */
export function Signal() {
  const { signal } = siteConfig;
  const issue = signal.latest;

  return (
    <section id="signal" className="scroll-mt-20 bg-ink text-ink-on-dark">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-28">
        {/* Publication masthead */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-b border-rule-dark pb-6">
          <h2 className="display text-[2rem] sm:text-[2.5rem]">{signal.title}</h2>
          <p className="label text-ink-on-dark/50">{signal.tagline}</p>
        </div>

        {/* Issue line */}
        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <span className="label" style={{ color: "var(--color-data)" }}>
            Issue {issue.issue}
          </span>
          <span className="label text-ink-on-dark/45">{issue.date}</span>
          <span className="label text-ink-on-dark/45">{issue.readingTime} read</span>
        </div>

        <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[1.05fr_1fr]">
          {/* The question + standfirst */}
          <div>
            <Reveal>
              <h3 className="display text-[2.5rem] leading-[1.02] sm:text-[3.5rem]">
                {issue.question}
              </h3>
              <p className="prose-measure mt-7 text-[1.0625rem] text-ink-on-dark/70">
                {issue.standfirst}
              </p>

              <dl className="mt-10 space-y-7 border-t border-rule-dark pt-8">
                <div>
                  <dt className="label" style={{ color: "var(--color-data)" }}>
                    The finding
                  </dt>
                  <dd className="mt-2.5 text-[1.25rem] leading-snug sm:text-[1.5rem]">
                    {issue.finding}
                  </dd>
                </div>
                <div>
                  <dt className="label text-ink-on-dark/45">Didn&rsquo;t expect</dt>
                  <dd className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-on-dark/70">
                    {issue.unexpected}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* The visualization */}
          <div className="lg:pt-3">
            <SignalChart
              bars={issue.chart.bars}
              unit={issue.chart.unit}
              caption={issue.chart.caption}
              average={34}
              averageLabel="34% average across all families"
            />

            {/* Dataset sits with the visualization it describes — and keeps
                the two columns from falling out of balance. */}
            <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-rule-dark pt-6 sm:grid-cols-2">
              <div>
                <dt className="label text-ink-on-dark/45">Dataset</dt>
                <dd className="mt-2 font-mono text-[0.8125rem] leading-relaxed text-ink-on-dark/70">
                  {issue.dataset}
                </dd>
              </div>
              <div>
                <dt className="label text-ink-on-dark/45">Method</dt>
                <dd className="mt-2 font-mono text-[0.8125rem] leading-relaxed text-ink-on-dark/70">
                  Keyword match on title · manual coding of requirements
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Archive — an editorial index, not a card list */}
        <div className="mt-20 border-t border-rule-dark pt-8">
          <p className="label text-ink-on-dark/45">Previously</p>
          <ul className="mt-5">
            {signal.archive.map((past) => (
              <li key={past.issue}>
                <div className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-rule-dark py-4 transition-colors hover:border-ink-on-dark/40">
                  <span className="label w-16 shrink-0 text-ink-on-dark/45">No. {past.issue}</span>
                  <span className="flex-1 text-[1.0625rem] text-ink-on-dark/80 transition-colors group-hover:text-ink-on-dark">
                    {past.question}
                  </span>
                  <span className="label text-ink-on-dark/35">{past.date}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs italic text-ink-on-dark/40">
            Back issues are being typeset — the archive opens with issue 05.
          </p>
        </div>
      </div>
    </section>
  );
}
