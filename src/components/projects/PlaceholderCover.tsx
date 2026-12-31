import type { CoverMotif, Project } from "@/data/types";

const A = "var(--accent)";

/** Abstract motifs, drawn to suggest each project's domain. They are illustrations, never screenshots. */
function Motif({ kind }: { kind: CoverMotif }) {
  const line = { stroke: A, strokeOpacity: 0.55, strokeWidth: 1.4, fill: "none" } as const;
  const soft = { stroke: A, strokeOpacity: 0.22, strokeWidth: 1, fill: "none" } as const;
  const dot = { fill: A, fillOpacity: 0.85 } as const;

  switch (kind) {
    case "network":
      return (
        <g>
          {[[90, 70], [90, 180], [310, 70], [310, 180], [200, 40], [200, 210]].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <line x1={200} y1={125} x2={x} y2={y} {...line} />
              <circle cx={x} cy={y} r={14} {...soft} />
              <circle cx={x} cy={y} r={4} {...dot} />
            </g>
          ))}
          <circle cx={200} cy={125} r={34} {...soft} />
          <circle cx={200} cy={125} r={20} {...line} />
          <circle cx={200} cy={125} r={6} {...dot} />
        </g>
      );
    case "documents":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={50 + i * 14} y={70 + i * 12} width={70} height={90} rx={8} {...(i === 2 ? line : soft)} />
          ))}
          <path d="M140 125 H190" {...line} />
          <path d="M184 119 L192 125 L184 131" {...line} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={215 + c * 16} cy={100 + r * 16} r={3} {...dot} fillOpacity={0.35 + c * 0.18} />),
          )}
          <path d="M290 125 H320" {...line} />
          <rect x={322} y={95} width={50} height={60} rx={12} {...line} />
        </g>
      );
    case "bars":
      return (
        <g>
          <rect x={60} y={50} width={110} height={150} rx={10} {...line} />
          {[75, 95, 115, 135, 155].map((y, i) => (
            <line key={y} x1={78} y1={y} x2={i % 2 ? 140 : 152} y2={y} {...soft} strokeWidth={2} />
          ))}
          {[60, 100, 80, 130].map((h, i) => (
            <rect key={i} x={205 + i * 36} y={200 - h} width={20} height={h} rx={4} fill={A} fillOpacity={0.25 + i * 0.15} />
          ))}
        </g>
      );
    case "rings":
      return (
        <g>
          {[90, 66, 42, 20].map((r, i) => (
            <circle key={r} cx={200} cy={125} r={r} {...(i === 1 ? line : soft)} />
          ))}
          <path d="M200 35 A90 90 0 0 1 290 125" stroke={A} strokeWidth={3} strokeLinecap="round" fill="none" strokeOpacity={0.8} />
          <circle cx={200} cy={125} r={5} {...dot} />
          {[60, 90, 120].map((x, i) => (
            <rect key={x} x={x - 100 + 60} y={200 - (i + 1) * 14} width={10} height={(i + 1) * 14} rx={3} fill={A} fillOpacity={0.35} />
          ))}
        </g>
      );
    case "grid":
      return (
        <g>
          {[110, 80, 50].map((rx, i) => (
            <ellipse key={rx} cx={200} cy={125} rx={rx} ry={rx * 0.62} {...(i === 1 ? line : soft)} />
          ))}
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <circle key={i} cx={200 + Math.cos(a) * 80} cy={125 + Math.sin(a) * 50} r={2.6} {...dot} fillOpacity={0.3 + (i % 5) * 0.14} />;
          })}
        </g>
      );
    case "strokes":
      return (
        <g>
          <path d="M70 170 C120 60 170 200 220 110 S320 60 340 150" {...line} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M70 200 C130 150 190 220 250 170" {...soft} strokeWidth={2} strokeLinecap="round" />
          {[[70, 170], [220, 110], [340, 150]].map(([x, y]) => (
            <g key={`${x}`}>
              <circle cx={x} cy={y} r={10} {...soft} />
              <circle cx={x} cy={y} r={3.5} {...dot} />
            </g>
          ))}
        </g>
      );
    case "text":
      return (
        <g>
          {[70, 100, 130, 160].map((y, i) => (
            <line key={y} x1={70} y1={y} x2={i === 3 ? 220 : 330} y2={y} {...soft} strokeWidth={4} strokeLinecap="round" />
          ))}
          <line x1={140} y1={100} x2={230} y2={100} stroke={A} strokeOpacity={0.8} strokeWidth={4} strokeLinecap="round" />
          <path d="M255 168 q10 -14 20 0 t20 0" {...line} />
        </g>
      );
    case "wave":
      return (
        <g>
          {Array.from({ length: 21 }).map((_, i) => {
            const h = 20 + Math.abs(Math.sin(i * 0.7)) * 90;
            return <rect key={i} x={65 + i * 14} y={125 - h / 2} width={6} height={h} rx={3} fill={A} fillOpacity={0.25 + (h / 110) * 0.6} />;
          })}
        </g>
      );
    case "chat":
      return (
        <g>
          <rect x={60} y={60} width={170} height={52} rx={18} {...line} />
          <rect x={170} y={130} width={170} height={52} rx={18} fill={A} fillOpacity={0.18} stroke={A} strokeOpacity={0.55} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={82 + i * 14} cy={86} r={3} {...dot} />
          ))}
        </g>
      );
  }
}

type Props = { project: Pick<Project, "title" | "coverMotif" | "screenshots">; className?: string };

export function PlaceholderCover({ project, className = "" }: Props) {
  const shot = project.screenshots[0];
  if (shot) {
    return (
      <div className={`relative overflow-hidden bg-raised ${className}`}>
        {/* Real screenshot, never altered: only cropped by the frame, anchored top-left where the UI's title and nav sit. */}
        <img src={shot.src} alt={shot.alt} className="h-full w-full object-cover object-left-top" loading="lazy" decoding="async" />
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg)_35%,transparent)] via-transparent to-transparent" />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Illustrative placeholder for ${project.title}. Not a screenshot.`}
      className={`relative overflow-hidden bg-gradient-to-br from-raised via-surface to-raised ${className}`}
    >
      <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <Motif kind={project.coverMotif} />
      </svg>
      <span className="absolute bottom-3 left-3 rounded-full border border-line bg-bg/70 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
        Illustrative placeholder
      </span>
    </div>
  );
}
