import { siteConfig } from "@/site.config";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";

export function Contact() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-6 py-24 sm:px-10 sm:py-32">
        <h2 className="display max-w-[13ch] text-[3rem] leading-[0.98] sm:text-[5rem]">
          {contact.heading}
        </h2>

        <p className="prose-measure mt-8 text-[1.0625rem] text-fg-muted">{contact.body}</p>

        {/* The email is the primary object — oversized, not a button */}
        <a
          href={siteConfig.social.email}
          className="group mt-12 inline-block max-w-full break-words align-top text-[1.5rem] leading-tight text-fg sm:text-[2.25rem]"
        >
          <span className="link-rule display">{siteConfig.email}</span>
          <span
            aria-hidden="true"
            className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-1.5"
          >
            →
          </span>
        </a>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-rule pt-8">
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
          >
            <LinkedinIcon className="size-4" aria-hidden="true" />
            <span className="link-rule">LinkedIn</span>
          </a>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
          >
            <GithubIcon className="size-4" aria-hidden="true" />
            <span className="link-rule">GitHub</span>
          </a>
          {siteConfig.resumeAvailable && (
            <a
              href={siteConfig.resumePath}
              download
              className="text-[0.9375rem] text-fg-muted transition-colors hover:text-fg"
            >
              <span className="link-rule">Resume (PDF)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
