import Image from "next/image";
import { GraduationCap } from "lucide-react";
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
              className="grid gap-x-10 gap-y-1 border-t border-rule py-6 md:grid-cols-[17rem_1fr_auto]"
            >
              <div className="flex items-start gap-3">
                <CompanyMark logo={job.logo} company={job.company} />
                <div>
                  <p className="display text-[1.5rem] leading-tight">{job.company}</p>
                  <p className="mt-1 text-[0.875rem] text-fg-muted">{job.role}</p>
                </div>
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

/** A small square mark beside the company name. "professor" draws an icon in place of a logo. */
function CompanyMark({ logo, company }: { logo: string; company: string }) {
  if (logo === "professor") {
    return (
      <span
        aria-hidden
        className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-md border border-rule text-fg-muted"
      >
        <GraduationCap className="size-[18px]" strokeWidth={1.75} />
      </span>
    );
  }
  return (
    <Image
      src={logo}
      alt={`${company} logo`}
      width={32}
      height={32}
      className="mt-1 size-8 shrink-0 rounded-md object-contain"
    />
  );
}
