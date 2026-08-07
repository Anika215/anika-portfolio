import { siteConfig, ACCENTS, type AccentKey } from "@/site.config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-safe";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-border bg-background-alt/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built"
          description="Six years across AI product, fintech infrastructure, global marketplaces, and hands-on engineering."
        />

        <ol className="mt-14 space-y-4">
          {siteConfig.experience.map((job, i) => {
            const accent = ACCENTS[job.accent as AccentKey];
            return (
              <Reveal key={job.company} delay={i * 0.06} as="li">
                <article className="group relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface p-7 transition-colors hover:border-border-bright sm:p-9">
                  {/* Left accent rail */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[3px] opacity-60 transition-opacity group-hover:opacity-100"
                    style={{ background: accent.color }}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-semibold text-foreground">{job.company}</h3>
                        {"current" in job && job.current && (
                          <span
                            className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]"
                            style={{ background: accent.soft, color: accent.color }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm font-medium" style={{ color: accent.color }}>
                        {job.role}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs text-muted">{job.period}</p>
                      <p className="mt-1 font-mono text-xs text-muted-dim">{job.location}</p>
                    </div>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{job.blurb}</p>

                  <ul className="mt-5 space-y-2.5">
                    {job.highlights.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] size-1 shrink-0 rounded-full"
                          style={{ background: accent.color }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
