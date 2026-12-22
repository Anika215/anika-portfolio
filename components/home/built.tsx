import Image from "next/image";
import { ArrowUpRight, Lock, Play } from "lucide-react";
import {
  siteConfig,
  DISCIPLINE,
  type DisciplineKey,
  type Media,
} from "@/site.config";
import { SectionMarker } from "@/components/ui/section-marker";
import { ProjectFigure } from "@/components/ui/project-figure";
import { LoopVideo } from "@/components/ui/loop-video";

type Build = (typeof siteConfig.builds)[number];

/**
 * The page's one inverted surface, and its reason to exist: things I built,
 * each with a picture and a link. The first build is featured and spans the
 * full row (media beside text on large screens); the next three sit below
 * it in one row. Keep `builds` at four so the grid stays full.
 */
export function Built() {
  const [featured, ...rest] = siteConfig.builds;

  return (
    <section id="built" className="scroll-mt-20 bg-ink text-ink-on-dark">
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:px-10 sm:py-24">
        <SectionMarker index="01" title="Built" onDark />

        <h2 className="display mt-6 text-[2.5rem] leading-[1.02] sm:text-[3.5rem]">
          Things I built <em className="italic">myself</em>.
        </h2>

        <ul className="mt-12 grid grid-cols-1 gap-px border border-rule-dark bg-rule-dark md:grid-cols-3">
          <Tile build={featured} index={0} featured />
          {rest.map((b, i) => (
            <Tile key={b.name} build={b} index={i + 1} />
          ))}
        </ul>

        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="label mt-6 inline-flex items-center gap-1.5 text-ink-on-dark/65 underline-offset-4 transition-colors hover:text-ink-on-dark hover:underline"
        >
          More on GitHub
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}

function Tile({
  build,
  index,
  featured = false,
}: {
  build: Build;
  index: number;
  featured?: boolean;
}) {
  const d = DISCIPLINE[build.discipline as DisciplineKey];

  return (
    <li
      className={`group flex flex-col bg-ink p-5 sm:p-6 ${
        featured
          ? "md:col-span-3 lg:grid lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-10"
          : ""
      }`}
    >
      <TileMedia
        media={build.media}
        index={index}
        color={d.color}
        tint={d.tint}
        featured={featured}
      />

      <div className="mt-5 flex flex-1 flex-col lg:mt-0">
        <div
          className={`flex items-baseline justify-between gap-4 ${featured ? "" : "lg:mt-5"}`}
        >
          <span className="label" style={{ color: d.onDark }}>
            {build.tag}
          </span>
          <span className="label shrink-0 text-ink-on-dark/40">
            {build.year}
          </span>
        </div>

        <h3
          className={`display mt-3 leading-[1.05] ${
            featured ? "text-[2rem] sm:text-[2.5rem]" : "text-[1.5rem]"
          }`}
        >
          {build.name}
        </h3>

        <p
          className={`mt-2 text-ink-on-dark/65 ${
            featured
              ? "text-[1rem] leading-relaxed"
              : "text-[0.875rem] leading-relaxed"
          }`}
        >
          {build.summary}
        </p>

        <div
          className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${featured ? "pt-5" : "mt-auto pt-5"}`}
        >
          {build.media?.fullSrc && (
            <a
              href={build.media.fullSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="label inline-flex items-center gap-1.5 text-ink-on-dark/75 underline-offset-4 transition-colors hover:text-ink-on-dark hover:underline"
            >
              <Play aria-hidden="true" className="size-3" />
              {build.media.fullLabel ?? "Watch the full demo"}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {build.href ? (
            <a
              href={build.href}
              target="_blank"
              rel="noopener noreferrer"
              className="label inline-flex items-center gap-1.5 text-ink-on-dark/75 underline-offset-4 transition-colors hover:text-ink-on-dark hover:underline"
            >
              Code
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
              <span className="sr-only">
                : {build.name} on GitHub (opens in a new tab)
              </span>
            </a>
          ) : (
            <span className="label inline-flex items-center gap-1.5 text-ink-on-dark/40">
              <Lock aria-hidden="true" className="size-3" />
              Private repo · ask me for a walkthrough
            </span>
          )}
        </div>
      </div>
    </li>
  );
}

function TileMedia({
  media,
  index,
  color,
  tint,
  featured,
}: {
  media: Media | null;
  index: number;
  color: string;
  tint: string;
  featured: boolean;
}) {
  const frame = "relative aspect-video w-full overflow-hidden bg-ink-soft";

  if (!media) {
    return (
      <div className={frame} style={{ background: tint }}>
        <div className="absolute inset-0 [&>div]:aspect-auto [&>div]:size-full">
          <ProjectFigure variant={index} color={color} tint={tint} />
        </div>
      </div>
    );
  }

  if (media.type === "video") {
    return (
      <div className={frame}>
        <LoopVideo
          src={media.src}
          poster={media.poster}
          label={media.alt}
          className="size-full object-cover object-top"
        />
        <Badge text={media.badge} />
      </div>
    );
  }

  return (
    <div className={frame}>
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 800px"
            : "(max-width: 640px) 100vw, 400px"
        }
        className="object-cover"
        style={{ objectPosition: media.position ?? "center top" }}
      />
      <Badge text={media.badge} />
    </div>
  );
}

function Badge({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <span className="label pointer-events-none absolute left-3 top-3 bg-ink/80 px-2 py-1 text-ink-on-dark/85 backdrop-blur-sm">
      {text}
    </span>
  );
}
