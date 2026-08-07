import { DISCIPLINE, type DisciplineKey } from "@/site.config";

/**
 * The recurring section signpost: a hairline, a mono index, a title.
 * Deliberately austere — the sections themselves carry the composition,
 * so the marker only needs to orient you.
 */
export function SectionMarker({
  index,
  title,
  accent,
  onDark = false,
}: {
  index: string;
  title: string;
  accent?: DisciplineKey;
  onDark?: boolean;
}) {
  const color = accent ? DISCIPLINE[accent].color : undefined;

  return (
    <div className="flex items-baseline gap-4">
      <span
        className="label shrink-0"
        style={{ color: color ?? (onDark ? "var(--color-fg-faint)" : "var(--color-fg-faint)") }}
      >
        {index}
      </span>
      <span className={`label ${onDark ? "text-ink-on-dark/70" : "text-fg-muted"}`}>{title}</span>
      <span
        aria-hidden="true"
        className={`h-px flex-1 ${onDark ? "bg-rule-dark" : "bg-rule"}`}
      />
    </div>
  );
}
