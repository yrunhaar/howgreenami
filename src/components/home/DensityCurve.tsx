"use client";

import { useInView } from "@family/ui/motion/useInView";
import { curveRange, densityPath, fitFootprint, xFraction } from "@/lib/home-viz";

export interface DensityCurveProps {
  readonly mean: number;
  readonly total: number;
  readonly youLabel: string;
  readonly fmt: (n: number) => string;
}

const W = 400;
const H = 120;

/** Live footprint distribution for the country, the reader's share filled in accent with a "you" pin. */
export function DensityCurve({ mean, total, youLabel, fmt }: DensityCurveProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const fit = fitFootprint(mean);
  if (!fit) return null;
  const d = densityPath(fit, W, H);
  const you = `${(xFraction(fit, total) * 100).toFixed(2)}%`;
  const { lo, hi } = curveRange(fit);
  const meanAt = `${(xFraction(fit, mean) * 100).toFixed(2)}%`;
  const svg = (cls: string) => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" className={`absolute left-0 top-0 h-[120px] w-full ${cls}`}>
      <path d={d} />
    </svg>
  );
  return (
    <div ref={ref} className="mt-8" data-density>
      <div className="relative h-[156px]">
        {svg("fill-surface-sunken stroke-hairline [vector-effect:non-scaling-stroke]")}
        <div
          className="absolute left-0 top-0 h-[120px] w-full overflow-hidden transition-[clip-path] duration-[1100ms] ease-[var(--ease-out)]"
          style={{ clipPath: inView ? `inset(0 calc(100% - ${you}) 0 0)` : "inset(0 100% 0 0)" }}
        >
          {svg("fill-accent opacity-90")}
        </div>
        <div
          className="absolute top-0 h-[120px] border-l-[1.5px] border-fg transition-[left,opacity] duration-[1100ms] ease-[var(--ease-out)]"
          style={{ left: inView ? you : "0%", opacity: inView ? 1 : 0 }}
        >
          <b className="absolute -top-1 left-2 whitespace-nowrap bg-surface py-0.5 text-xs font-semibold">{youLabel}</b>
        </div>
        <div className="num absolute inset-x-0 top-[130px] text-xs font-medium text-fg-subtle">
          <span className="absolute left-0">{fmt(Math.exp(lo))}</span>
          <span className="absolute -translate-x-1/2" style={{ left: meanAt }}>{fmt(mean)}</span>
          <span className="absolute right-0">{fmt(Math.exp(hi))}</span>
        </div>
      </div>
    </div>
  );
}
