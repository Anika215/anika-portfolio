"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, FileDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ProfilePhoto } from "@/components/ui/profile-photo";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Cursor-tracked spotlight. Pointer-only and skipped under reduced motion;
  // the section is fully readable without it.
  useEffect(() => {
    if (shouldReduceMotion) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [shouldReduceMotion]);

  const rise = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ ["--mx" as string]: "70%", ["--my" as string]: "20%" }}
    >
      {/* Layered background: grid, cursor spotlight, corner blooms */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx) var(--my), color-mix(in srgb, var(--color-brand) 18%, transparent), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full opacity-25 blur-[100px]"
        style={{ background: "var(--color-brand)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 right-0 size-[30rem] rounded-full opacity-20 blur-[100px]"
        style={{ background: "var(--color-accent-cyan)" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <motion.div {...rise} transition={{ duration: 0.6, ease: "easeOut" }}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-bright bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-lime opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent-lime" />
              </span>
              {siteConfig.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-dim">
              <MapPin className="size-3.5" aria-hidden="true" />
              {siteConfig.location}
            </span>
          </div>

          <h1 className="mt-7 text-balance text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {siteConfig.tagline}{" "}
            <span className="text-gradient">{siteConfig.taglineAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{siteConfig.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-all hover:bg-brand-bright glow-brand"
            >
              See my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border-bright bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:bg-surface-raised"
            >
              Get in touch
            </a>
            {siteConfig.resumeAvailable && (
              <a
                href={siteConfig.resumePath}
                download
                className="inline-flex items-center gap-2 px-2 py-3.5 text-sm font-semibold text-muted transition-colors hover:text-foreground"
              >
                <FileDown className="size-4" aria-hidden="true" />
                Resume
              </a>
            )}
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-8">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-muted-dim">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          {...rise}
          transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <ProfilePhoto size={450} />
        </motion.div>
      </div>
    </section>
  );
}
