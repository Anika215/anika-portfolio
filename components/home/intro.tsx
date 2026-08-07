"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/site.config";
import { ScribbleUnderline } from "@/components/ui/scribble-underline";

export function Intro() {
  const reduce = useReducedMotion();
  const { hero } = siteConfig;

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative border-b border-rule">
      <div className="mx-auto max-w-[1240px] px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24">
        {/* Standing head — mono metadata, magazine masthead energy */}
        <motion.div
          {...rise(0)}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-rule pb-5"
        >
          <span className="label text-fg-muted">{siteConfig.role}</span>
          <span aria-hidden="true" className="label text-fg-faint">/</span>
          <span className="label text-fg-muted">{siteConfig.location}</span>
          <span aria-hidden="true" className="label text-fg-faint">/</span>
          <span className="label" style={{ color: "var(--color-exp)" }}>
            Open to new work
          </span>
        </motion.div>

        <div className="grid gap-x-16 gap-y-12 pt-12 lg:grid-cols-[1.55fr_1fr] lg:items-end">
          <div>
            <motion.h1
              {...rise(0.08)}
              className="display text-[3.35rem] leading-[0.94] sm:text-[5.25rem] lg:text-[6.5rem]"
            >
              {hero.lineOne}{" "}
              <span className="relative inline-block">
                <em className="italic">{hero.emphasis}</em>
                <ScribbleUnderline />
              </span>{" "}
              {hero.lineTwo}
            </motion.h1>

            <motion.p
              {...rise(0.16)}
              className="prose-measure mt-9 text-pretty text-[1.0625rem] text-fg-muted sm:text-lg"
            >
              {hero.intro}
            </motion.p>

            <motion.div {...rise(0.22)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href="#work"
                className="group inline-flex items-baseline gap-2 text-[0.9375rem] font-medium text-fg"
              >
                <span className="link-rule">Selected work</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#lab"
                className="group inline-flex items-baseline gap-2 text-[0.9375rem] font-medium text-fg-muted transition-colors hover:text-fg"
              >
                <span className="link-rule">The lab</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </motion.div>
          </div>

          {/* Portrait as an editorial inset with a caption, not a hero object */}
          <motion.figure {...rise(0.3)} className="relative max-w-[340px] lg:justify-self-end">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-warm">
              {siteConfig.photoAvailable ? (
                <Image
                  src={siteConfig.photoPath}
                  alt={`${siteConfig.name}, portrait`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover object-[62%_center]"
                />
              ) : (
                <div className="paper-tooth flex size-full items-center justify-center">
                  <span className="display text-6xl text-fg-faint">
                    {siteConfig.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-rule pt-3">
              <span className="label text-fg-faint">{siteConfig.name}</span>
              <span className="font-mono text-[11px] italic text-fg-faint">{hero.marginNote}</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
