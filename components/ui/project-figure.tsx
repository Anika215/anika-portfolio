/**
 * Bespoke, data-inspired figures standing in for project imagery — a
 * diagram of the project's *shape* rather than a screenshot. All values are
 * fixed (never random) so server and client render identically.
 *
 * Each figure animates on hover of its parent `.group`, and is purely
 * decorative: the surrounding copy carries all meaning.
 */

type FigureProps = { color: string; tint: string };

/** Routing: intent enters, policy checks fan out, one path settles. */
function RouteFigure({ color, tint }: FigureProps) {
  const nodes = [
    { x: 40, y: 110 },
    { x: 150, y: 55 },
    { x: 150, y: 110 },
    { x: 150, y: 165 },
    { x: 262, y: 110 },
  ];

  return (
    <svg viewBox="0 0 300 220" className="size-full" aria-hidden="true">
      <rect width="300" height="220" fill={tint} />
      {/* candidate routes */}
      {[55, 110, 165].map((y) => (
        <path
          key={y}
          d={`M40,110 C95,110 95,${y} 150,${y} C205,${y} 205,110 262,110`}
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity="0.28"
        />
      ))}
      {/* the chosen route, drawn in on hover */}
      <path
        d="M40,110 C95,110 95,55 150,55 C205,55 205,110 262,110"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeDasharray="340"
        strokeDashoffset="340"
        className="transition-[stroke-dashoffset] duration-[900ms] ease-out group-hover:[stroke-dashoffset:0]"
      />
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i === 0 || i === 4 ? 6 : 4}
          fill={i === 0 || i === 4 ? color : "var(--color-paper)"}
          stroke={color}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

/** Scatter that resolves into a trend line — noise becoming signal. */
function ConvergeFigure({ color, tint }: FigureProps) {
  const pts = [
    [34, 168], [58, 140], [76, 158], [98, 126], [120, 138],
    [142, 108], [164, 122], [186, 92], [210, 104], [236, 74], [262, 86],
  ];
  // y on the ideal line, for the same x — the "resolved" position.
  const lineY = (x: number) => 182 - (x - 34) * 0.42;

  return (
    <svg viewBox="0 0 300 220" className="size-full" aria-hidden="true">
      <rect width="300" height="220" fill={tint} />
      {[60, 105, 150].map((y) => (
        <line key={y} x1="24" y1={y} x2="276" y2={y} stroke={color} strokeWidth="0.5" opacity="0.2" />
      ))}
      <line
        x1="34"
        y1={lineY(34)}
        x2="262"
        y2={lineY(262)}
        stroke={color}
        strokeWidth="2"
        opacity="0"
        className="transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* Each point crossfades from its scattered position to the trend line,
          staggered so the cloud appears to settle rather than snap. */}
      {pts.map(([x, y], i) => (
        <g key={i} style={{ transitionDelay: `${i * 30}ms` }}>
          <circle
            cx={x}
            cy={y}
            r="4"
            fill={color}
            opacity="0.75"
            style={{ transitionDelay: `${i * 30}ms` }}
            className="transition-opacity duration-500 group-hover:opacity-0"
          />
          <circle
            cx={x}
            cy={lineY(x)}
            r="4"
            fill={color}
            opacity="0"
            style={{ transitionDelay: `${i * 30}ms` }}
            className="transition-opacity duration-500 group-hover:opacity-100"
          />
        </g>
      ))}
    </svg>
  );
}

/** A contact sheet being scored — cells qualify on hover. */
function GridFigure({ color, tint }: FigureProps) {
  const cols = 6;
  const rows = 4;
  const passing = new Set([1, 3, 6, 9, 10, 14, 15, 19, 20, 22]);

  return (
    <svg viewBox="0 0 300 220" className="size-full" aria-hidden="true">
      <rect width="300" height="220" fill={tint} />
      {Array.from({ length: rows * cols }).map((_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const isPass = passing.has(i);
        return (
          <rect
            key={i}
            x={26 + c * 42}
            y={26 + r * 42}
            width="34"
            height="34"
            fill={isPass ? color : "transparent"}
            stroke={color}
            strokeWidth="1"
            opacity={isPass ? 0.25 : 0.3}
            style={{ transitionDelay: `${i * 22}ms` }}
            className={isPass ? "transition-opacity duration-300 group-hover:opacity-100" : ""}
          />
        );
      })}
    </svg>
  );
}

const FIGURES = [RouteFigure, ConvergeFigure, GridFigure];

export function ProjectFigure({
  variant,
  color,
  tint,
}: {
  variant: number;
  color: string;
  tint: string;
}) {
  const Figure = FIGURES[variant % FIGURES.length];
  return (
    <div className="aspect-[300/220] w-full overflow-hidden">
      <Figure color={color} tint={tint} />
    </div>
  );
}
