import { Mail, ArrowUpRight, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { siteConfig } from "@/site.config";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-16 text-center sm:px-14">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
            style={{ background: "var(--color-brand)" }}
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-bright">Contact</p>
            <h2 className="mt-5 text-balance text-4xl leading-[1.1] sm:text-5xl">
              Let&rsquo;s build something{" "}
              <span className="text-gradient">worth shipping</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Working on an AI product, an agentic system, or payments infrastructure? I&rsquo;d love to
              hear about it.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href={siteConfig.social.email}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-all hover:bg-brand-bright glow-brand"
              >
                <Mail className="size-4" aria-hidden="true" />
                {siteConfig.email}
              </a>
              {siteConfig.resumeAvailable && (
                <a
                  href={siteConfig.resumePath}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-border-bright bg-background-alt px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand"
                >
                  <FileDown className="size-4" aria-hidden="true" />
                  Download resume
                </a>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <LinkedinIcon className="size-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="size-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
