import type { CountryData } from "@/data/carbon-data";
import type { DietType } from "@/data/emission-factors";
import { computeFootprint, defaultInputs, estimatePercentile, type FootprintResult } from "@/lib/carbon-estimate";

/** Spread of the per-country footprint distribution (matches `estimatePercentile`). */
export const SIGMA = 0.55;

/** Oxfam, "Carbon Billionaires" (2022): a billionaire's investments emit about this many t CO₂e a year. */
export const BILLIONAIRE_T_CO2 = 3_000_000;

export const DIETS: readonly DietType[] = ["heavy_meat", "medium_meat", "low_meat", "pescatarian", "vegetarian", "vegan"];

export interface HomeEstimate {
  readonly result: FootprintResult;
  readonly total: number;
  /** Share of people in the country with a smaller footprint (0-100). */
  readonly pctBelow: number;
}

/** The hero's footprint: the country's typical car, home and spending, plus the reader's diet and flights. */
export function homeEstimate(country: CountryData, diet: DietType, flights: number): HomeEstimate {
  const base = defaultInputs(country);
  const n = Math.max(0, Math.min(60, Math.round(flights)));
  const result = computeFootprint(
    { ...base, diet, flights: { short: n, medium: 0, long: 0 } },
    country,
  );
  return { result, total: result.totalTCO2, pctBelow: estimatePercentile(result.totalTCO2, country.perCapitaCO2) };
}

/** Four tiers: at or under the 1.5 C-aligned share, under the world average, up to 10 t, above. */
export function quipTier(total: number, world: number, paris: number): 0 | 1 | 2 | 3 {
  if (total <= paris) return 0;
  if (total < world) return 1;
  return total < 10 ? 2 : 3;
}

export interface LogFit {
  readonly mu: number;
  readonly sigma: number;
}

export function fitFootprint(mean: number): LogFit | null {
  if (!(mean > 0)) return null;
  return { mu: Math.log(mean) - (SIGMA * SIGMA) / 2, sigma: SIGMA };
}

/** Log-scale x range the curve covers (about +-2.3 sigma). */
export function curveRange(fit: LogFit): { readonly lo: number; readonly hi: number } {
  return { lo: fit.mu - 2.3 * fit.sigma, hi: fit.mu + 2.6 * fit.sigma };
}

/** Position of a value on the curve, 0..1. */
export function xFraction(fit: LogFit, t: number): number {
  const { lo, hi } = curveRange(fit);
  if (t <= 0) return 0;
  return Math.max(0, Math.min(1, (Math.log(t) - lo) / (hi - lo)));
}

/** SVG path of the log-normal density, scaled to fit w x h. */
export function densityPath(fit: LogFit, w: number, h: number, steps = 96): string {
  const { lo, hi } = curveRange(fit);
  const pts = Array.from({ length: steps + 1 }, (_, i) => {
    const x = lo + ((hi - lo) * i) / steps;
    const z = (x - fit.mu) / fit.sigma;
    return { i, d: Math.exp(-0.5 * z * z) };
  });
  const top = Math.max(...pts.map((p) => p.d));
  const line = pts.map((p) => `${p.i ? "L" : "M"}${((p.i / steps) * w).toFixed(1)},${(h - (p.d / top) * (h - 6)).toFixed(1)}`);
  return `${line.join(" ")} L${w},${h} L0,${h} Z`;
}
