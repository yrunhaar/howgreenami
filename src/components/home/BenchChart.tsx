"use client";

export interface BenchRow {
  readonly label: string;
  readonly value: number;
  readonly you?: boolean;
}

/** Horizontal bars: the reader's footprint against country, world and the 1.5 C-aligned share. */
export function BenchChart({ rows, fmt }: Readonly<{ rows: readonly BenchRow[]; fmt: (n: number) => string }>) {
  const max = Math.max(...rows.map((r) => r.value)) * 1.1;
  return (
    <ul className="m-0 grid list-none gap-4 p-0">
      {rows.map((r, i) => (
        <li key={r.label} className="grid grid-cols-[minmax(7rem,11rem)_1fr] items-center gap-4">
          <span className={`text-sm ${r.you ? "font-bold text-fg" : "font-medium text-fg-muted"}`}>{r.label}</span>
          <span className="relative flex h-9 items-center bg-surface-sunken">
            <span className={`draw-bar block h-full ${r.you ? "bg-accent" : "bg-fg-subtle"}`} style={{ width: `${(r.value / max) * 100}%`, ["--i" as string]: i }} />
            <span className="end-label num ml-2 text-sm font-semibold text-fg" style={{ ["--i" as string]: i - 6 }}>{fmt(r.value)} t</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
