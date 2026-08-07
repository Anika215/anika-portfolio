import { siteConfig, DISCIPLINE, type DisciplineKey } from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";
import { ProjectFigure } from "@/components/ui/project-figure";
import { Reveal } from "@/components/ui/motion-safe";

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-rule">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-28">
        <SectionMarker index="01" title="Selected work" />

        <h2 className="display mt-6 max-w-[16ch] text-[2.75rem] sm:text-[4rem]">
          Three things I built <em className="italic">properly</em>.
        </h2>

        <div className="mt-12 sm:mt-16">
          {siteConfig.projects.map((project, i) => {
            const d = DISCIPLINE[project.discipline as DisciplineKey];
            const flipped = i % 2 === 1;

            return (
              <Reveal key={project.title} as="article">
                <div className="group grid gap-8 border-t border-rule py-12 sm:py-16 lg:grid-cols-12 lg:gap-10">
                  {/* Figure — alternates side on large screens */}
                  <div
                    className={`lg:col-span-5 ${
                      flipped ? "lg:order-last lg:col-start-8" : "lg:col-start-1"
                    }`}
                  >
                    <ProjectFigure variant={i} color={d.color} tint={d.tint} />
                  </div>

                  {/* Editorial column */}
                  <div className={`lg:col-span-6 ${flipped ? "lg:col-start-1" : "lg:col-start-7"}`}>
                    <div className="flex items-baseline gap-4">
                      <span className="label" style={{ color: d.color }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="label text-fg-faint">{project.year}</span>
                      <span className="label text-fg-faint">{d.label}</span>
                    </div>

                    <h3 className="display mt-4 text-[2.125rem] leading-[1.02] sm:text-[2.75rem]">
                      {project.title}
                    </h3>

                    <dl className="mt-7 space-y-5">
                      <div className="grid gap-1.5 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                        <dt className="label pt-1 text-fg-faint">Problem</dt>
                        <dd className="text-[0.9375rem] leading-relaxed text-fg-muted">
                          {project.problem}
                        </dd>
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                        <dt className="label pt-1 text-fg-faint">Built</dt>
                        <dd className="text-[0.9375rem] leading-relaxed text-fg">{project.built}</dd>
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                        <dt className="label pt-1 text-fg-faint">My part</dt>
                        <dd className="text-[0.9375rem] leading-relaxed text-fg-muted">
                          {project.contribution}
                        </dd>
                      </div>
                    </dl>

                    {/* Outcome carries the accent — the one saturated moment in the row */}
                    <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-rule pt-6">
                      <span
                        className="display text-[2.5rem] leading-none sm:text-[3rem]"
                        style={{ color: d.color }}
                      >
                        {project.outcome}
                      </span>
                      <span className="text-sm text-fg-muted">{project.outcomeDetail}</span>
                    </div>

                    <p className="label mt-6 text-fg-faint">{project.tech.join("  ·  ")}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="border-t border-rule pt-6 font-mono text-xs italic text-fg-faint">
          Full case studies in progress — ask me about any of these.
        </p>
      </div>
    </section>
  );
}
