"use client";

import { useState } from "react";
import type { HistoricalPoint } from "@/data/carbon-data";
import { useWidth } from "./useWidth";

export interface TrendChartProps {
  readonly country: readonly HistoricalPoint[];
  readonly world: readonly HistoricalPoint[];
  readonly countryName: string;
  readonly worldLabel: string;
  readonly total: number;
  readonly youLabel: string;
  readonly fmt: (n: number) => string;
  readonly ariaLabel: string;
}

const H = 300;
const PAD = { l: 44, r: 112, t: 16, b: 32 };

/** Two per-capita CO2 series (draw-in, end labels, hover crosshair) with the reader's footprint as a reference line. */
export function TrendChart({ country, world, countryName, worldLabel, total, youLabel, fmt, ariaLabel }: TrendChartProps) {
  const [hostRef, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  if (country.length < 2) return null;
  const years = country.map((p) => p.year);
  const x0 = Math.min(...years);
  const x1 = Math.max(...years);
  const yMax = Math.max(...country.map((p) => p.perCapitaCO2), ...world.map((p) => p.perCapitaCO2), total) * 1.08;
  const iw = Math.max(120, width - PAD.l - PAD.r);
  const ih = H - PAD.t - PAD.b;
  const x = (yr: number) => PAD.l + ((yr - x0) / (x1 - x0)) * iw;
  const y = (v: number) => PAD.t + ih - (v / yMax) * ih;
  const path = (pts: readonly HistoricalPoint[]) =>
    pts.filter((p) => p.year >= x0 && p.year <= x1).map((p, i) => `${i ? "L" : "M"}${x(p.year).toFixed(1)},${y(p.perCapitaCO2).toFixed(1)}`).join(" ");
  const worldPts = world.filter((p) => p.year >= x0 && p.year <= x1);
  const lastC = country[country.length - 1];
  const lastW = worldPts[worldPts.length - 1];
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
  const yearTicks = [x0, Math.round((x0 + x1) / 2), x1];
  const hc = hover === null ? null : country[hover];
  const hw = hc ? worldPts.find((p) => p.year === hc.year) : undefined;
  const youY = y(total);
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const yr = x0 + ((e.clientX - rect.left - PAD.l) / iw) * (x1 - x0);
    let best = 0;
    country.forEach((q, i) => {
      if (Math.abs(q.year - yr) < Math.abs(country[best].year - yr)) best = i;
    });
    setHover(best);
  };
  return (
    <div ref={hostRef} className="relative">
      <svg role="img" aria-label={ariaLabel} width={width} height={H} viewBox={`0 0 ${width} ${H}`} className="block h-auto w-full overflow-visible font-sans" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ticks.map((v, i) => (
          <g key={v}>
            <line x1={PAD.l} x2={PAD.l + iw} y1={y(v)} y2={y(v)} className={i === 0 ? "stroke-fg" : "stroke-hairline"} />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="num fill-fg-subtle text-[12px] [font-stretch:85%]">{fmt(v)}</text>
          </g>
        ))}
        {yearTicks.map((yr, i) => (
          <text key={yr} x={x(yr)} y={H - 8} textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"} className="num fill-fg-subtle text-[12px] [font-stretch:85%]">{yr}</text>
        ))}
        <path d={path(worldPts)} pathLength={1} style={{ ["--i" as string]: 1 }} className="draw-line fill-none stroke-fg-subtle [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]" />
        <path d={path(country)} pathLength={1} className="draw-line fill-none stroke-accent [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3]" />
        {total > 0 && total < yMax ? (
          <g className="end-label" style={{ ["--i" as string]: 1 }}>
            <line x1={PAD.l} x2={PAD.l + iw} y1={youY} y2={youY} className="stroke-fg-muted [stroke-dasharray:2_4]" />
            <text x={PAD.l + iw + 8} y={youY + 4} className="fill-fg text-[13px] font-semibold">{youLabel}</text>
          </g>
        ) : null}
        <g className="end-label">
          <circle cx={x(lastC.year)} cy={y(lastC.perCapitaCO2)} r={4} className="fill-accent" />
          <text x={x(lastC.year) + 8} y={y(lastC.perCapitaCO2) - 8} className="fill-accent text-[13px] font-semibold">{countryName}</text>
          <text x={x(lastC.year) + 8} y={y(lastC.perCapitaCO2) + 8} className="num fill-fg-muted text-[13px]">{fmt(lastC.perCapitaCO2)}</text>
        </g>
        {lastW ? (
          <g className="end-label" style={{ ["--i" as string]: 1 }}>
            <circle cx={x(lastW.year)} cy={y(lastW.perCapitaCO2)} r={3.5} className="fill-fg-subtle" />
            <text x={x(lastW.year) + 8} y={y(lastW.perCapitaCO2) + 4} className="fill-fg-muted text-[13px] font-semibold">{worldLabel}</text>
          </g>
        ) : null}
        {hc ? (
          <g className="pointer-events-none">
            <line x1={x(hc.year)} x2={x(hc.year)} y1={PAD.t} y2={y(0)} className="stroke-fg" />
            <circle cx={x(hc.year)} cy={y(hc.perCapitaCO2)} r={5} className="fill-accent stroke-surface [stroke-width:2]" />
          </g>
        ) : null}
      </svg>
      {hc ? (
        <div className="pointer-events-none absolute top-0 grid min-w-[120px] -translate-x-1/2 rounded-[3px] bg-surface-inverse px-2.5 py-2 text-xs text-fg-inverse" style={{ left: x(hc.year) }}>
          <strong className="font-semibold">{hc.year}</strong>
          <span className="num">{countryName} {fmt(hc.perCapitaCO2)}</span>
          {hw ? <span className="num">{worldLabel} {fmt(hw.perCapitaCO2)}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
