import { siteConfig } from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";
import { Reveal } from "@/components/ui/motion-safe";

export function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="scroll-mt-20 border-b border-rule bg-paper-warm">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-28">
        <SectionMarker index="05" title="About" accent="personal" />

        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div>
              <p className="display text-[1.875rem] leading-[1.2] sm:text-[2.375rem]">{about.lead}</p>
              <p className="prose-measure mt-7 text-[0.9375rem] text-fg-muted">{about.body}</p>

              {/* Credentials as a compact editorial line — not a skills grid */}
              <div className="mt-12 border-t border-rule pt-7">
                <p className="label text-fg-faint">Previously</p>
                <ul className="mt-4 space-y-2.5">
                  {siteConfig.experience.map((job) => (
                    <li key={job.company} className="flex items-baseline gap-4 text-[0.9375rem]">
                      <span className="font-medium text-fg">{job.company}</span>
                      <span className="hidden flex-1 border-b border-dotted border-rule-strong sm:block" />
                      <span className="text-fg-muted">{job.role}</span>
                      <span className="label shrink-0 text-fg-faint">{job.period}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-rule pt-7">
                <p className="label text-fg-faint">Studied</p>
                <ul className="mt-4 space-y-2.5">
                  {siteConfig.education.map((e) => (
                    <li key={e.school} className="flex items-baseline gap-4 text-[0.9375rem]">
                      <span className="font-medium text-fg">{e.school}</span>
                      <span className="hidden flex-1 border-b border-dotted border-rule-strong sm:block" />
                      <span className="text-fg-muted">{e.detail}</span>
                      <span className="label shrink-0 text-fg-faint">{e.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="lg:pt-2">
              <p className="label" style={{ color: "var(--color-personal)" }}>
                Currently exploring
              </p>
              <ul className="mt-5">
                {about.exploring.map((item) => (
                  <li
                    key={item}
                    className="border-b border-rule py-3.5 text-[0.9375rem] leading-relaxed text-fg-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* Playful metadata — the desk, not the résumé */}
              <div className="mt-12">
                <p className="label text-fg-faint">At the moment</p>
                <dl className="mt-5 space-y-3">
                  {about.nowPlaying.map((row) => (
                    <div key={row.k} className="flex items-baseline gap-4">
                      <dt className="label w-24 shrink-0 text-fg-faint">{row.k}</dt>
                      <dd className="font-mono text-[0.8125rem] text-fg-muted">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
