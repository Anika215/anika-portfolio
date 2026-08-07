import Image from "next/image";
import { siteConfig } from "@/site.config";

/**
 * Photo frame with a gradient ring. Renders the real photo once
 * `` is true in site.config.ts; until then it shows a styled
 * monogram so the layout reads as intentional rather than broken.
 */
export function ProfilePhoto({ size = 520 }: { size?: number }) {
  const initials = siteConfig.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Glow behind the frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "conic-gradient(from 180deg, var(--color-brand), var(--color-accent-cyan), var(--color-accent-pink), var(--color-brand))",
        }}
      />

      {/* Gradient ring */}
      <div
        className="relative size-full rounded-[2rem] p-[2px]"
        style={{
          background:
            "linear-gradient(140deg, var(--color-brand), var(--color-accent-cyan) 45%, var(--color-accent-pink))",
        }}
      >
        <div className="size-full overflow-hidden rounded-[calc(2rem-2px)] bg-surface">
          {siteConfig.photoAvailable ? (
            <Image
              src={siteConfig.photoPath}
              alt={`Portrait of ${siteConfig.name}`}
              width={size}
              height={size}
              priority
              className="size-full object-cover"
            />
          ) : (
            <div className="relative flex size-full flex-col items-center justify-center gap-3 bg-grid">
              <span
                aria-hidden="true"
                className="text-6xl font-semibold tracking-tight text-gradient"
              >
                {initials}
              </span>
              <span className="px-6 text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] text-muted-dim">
                Add public{siteConfig.photoPath}
                <br />
                then set photoAvailable: true
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
