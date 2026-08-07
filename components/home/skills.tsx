import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion-safe";

export function Skills() {
  return (
    <section className="border-t border-border bg-background-alt/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading eyebrow="Toolkit" title="What I work with" />

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.06}>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-brand-bright">
                  {group.group}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-border-bright hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
