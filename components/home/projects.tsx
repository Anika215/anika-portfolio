import { ArrowUpRight, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { siteConfig, ACCENTS, type AccentKey } from "@/site.config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-safe";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Selected <span className="text-gradient">work</span>
            </>
          }
          description="Three slots reserved for the projects I'm putting together right now. Check back soon — or reach out if you'd like to hear about what I'm building."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {siteConfig.projects.map((project, i) => {
            const accent = ACCENTS[project.accent as AccentKey];
            const hasLinks = Boolean(project.liveUrl || project.repoUrl);

            return (
              <Reveal key={project.title} delay={i * 0.08}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all hover:-translate-y-1 hover:border-border-bright">
                  {/* Visual header — gradient field standing in for cover art */}
                  <div className="relative h-36 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-30 transition-opacity group-hover:opacity-50"
                      style={{
                        background: `radial-gradient(120% 120% at 20% 0%, ${accent.color}, transparent 70%)`,
                      }}
                    />
                    <div className="absolute inset-0 bg-grid" aria-hidden="true" />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" aria-hidden="true" />
                    <span
                      className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                      style={{ background: accent.soft, color: accent.color }}
                    >
                      <Sparkles className="size-3" aria-hidden="true" />
                      {project.kicker}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-4 p-7 pt-2">
                    <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background-alt px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-dim"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {hasLinks ? (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-bright hover:underline"
                          >
                            View project
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-foreground"
                          >
                            <GithubIcon className="size-4" aria-hidden="true" />
                            Code
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-dim">
                        Details coming soon
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
