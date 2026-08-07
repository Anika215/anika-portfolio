import { siteConfig, ACCENTS, type AccentKey } from "@/site.config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-safe";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              Product manager with an{" "}
              <span className="text-gradient">engineer&rsquo;s instincts</span>
            </>
          }
          description="I started as an engineer building ML pipelines, moved into product, and never stopped caring about how the thing actually works. That combination is where I do my best work: close enough to the system to make real tradeoffs, far enough back to keep the user in frame."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {siteConfig.focusAreas.map((area, i) => {
            const accent = ACCENTS[area.accent as AccentKey];
            return (
              <Reveal key={area.title} delay={i * 0.07}>
                <div className="group relative h-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface p-7 transition-colors hover:border-border-bright">
                  {/* Accent wash that warms on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
                    style={{ background: accent.color }}
                  />
                  <span
                    aria-hidden="true"
                    className="block h-1 w-10 rounded-full"
                    style={{ background: accent.color }}
                  />
                  <h3 className="relative mt-5 text-lg font-semibold text-foreground">{area.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-muted">{area.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Education */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {siteConfig.education.map((edu) => (
            <div
              key={edu.school}
              className="flex items-baseline justify-between gap-4 rounded-2xl border border-border bg-background-alt px-6 py-5"
            >
              <div>
                <p className="font-semibold text-foreground">{edu.school}</p>
                <p className="mt-1 text-sm text-muted">{edu.detail}</p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted-dim">{edu.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
