import { siteConfig } from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";

/** One line per role. The resume carries the detail; this only orients. */
export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-rule">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-24">
        <SectionMarker index="02" title="Experience" />

        <ul className="mt-10">
          {siteConfig.experience.map((job) => (
            <li
              key={job.company}
              className="grid gap-x-10 gap-y-1 border-t border-rule py-6 md:grid-cols-[14rem_1fr_auto]"
            >
              <div>
                <p className="display text-[1.5rem] leading-tight">{job.company}</p>
                <p className="mt-1 text-[0.875rem] text-fg-muted">{job.role}</p>
              </div>
              <p className="text-[0.9375rem] leading-relaxed text-fg md:pt-1.5">{job.line}</p>
              <p className="label text-fg-faint md:pt-2.5">{job.period}</p>
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-x-10 gap-y-2 border-t border-rule pt-6">
          {siteConfig.education.map((e) => (
            <li key={e.school} className="text-[0.875rem] text-fg-muted">
              <span className="font-medium text-fg">{e.school}</span> · {e.detail} · {e.year}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
