import { siteConfig, DISCIPLINE, type DisciplineKey } from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";
import { Reveal } from "@/components/ui/motion-safe";

/**
 * The quietest section on the page by design — after the inverted Signal
 * spread, this is meant to feel like exhaling. Oversized type, almost no
 * supporting copy, a lot of air.
 */
export function Thinking() {
  return (
    <section id="thinking" className="scroll-mt-20 border-b border-rule">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-32">
        <SectionMarker index="04" title="How I think" />

        <ol className="mt-16">
          {siteConfig.principles.map((p) => {
            const d = DISCIPLINE[p.discipline as DisciplineKey];
            return (
              <Reveal key={p.n} as="li">
                <div className="grid gap-x-10 gap-y-4 border-t border-rule py-12 sm:py-16 lg:grid-cols-12">
                  <span className="label lg:col-span-1" style={{ color: d.color }}>
                    {p.n}
                  </span>
                  <h3 className="display text-[2.25rem] leading-[1.02] sm:text-[3.25rem] lg:col-span-7">
                    {p.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-fg-muted lg:col-span-4 lg:pt-3">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
