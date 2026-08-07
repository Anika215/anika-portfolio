import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-brand-bright">
        <span className="h-px w-8 bg-gradient-to-r from-brand to-transparent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-balance text-3xl leading-[1.15] sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
