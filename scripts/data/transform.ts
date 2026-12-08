/** Pure transforms from snapshot rows to the page models. Offline and unit-tested. */
import type { Row } from "@family/data";

export interface Obs { readonly year: number; readonly value: number }
export type Table = ReadonlyMap<string, ReadonlyMap<string, Obs>>;

/** Latest observation per (geo, metric). */
export function latestTable(rows: readonly Row[]): Table {
  const t = new Map<string, Map<string, Obs>>();
  for (const r of rows) {
    const m = t.get(r.geo) ?? new Map<string, Obs>();
    const cur = m.get(r.metric);
    if (!cur || r.year > cur.year) m.set(r.metric, { year: r.year, value: r.value });
    t.set(r.geo, m);
  }
  return t;
}

export const pick = (t: Table, geo: string, metric: string): Obs | null => t.get(geo)?.get(metric) ?? null;

/** A country is published only with population, CO2 per capita and grid intensity, each from `minYear` on. */
export const MIN_PUBLISH_YEAR = 2022;

export interface CountryRecord {
  readonly code: string;
  readonly population: number;
  readonly populationYear: number;
  readonly perCapitaCO2: number;
  readonly co2Year: number;
  readonly totalMtCO2: number;
  readonly gridIntensityGCO2PerKWh: number;
  readonly gridYear: number;
  readonly consumptionCO2PerCapita: number | null;
  readonly consumptionYear: number | null;
  readonly ghgPerCapita: number | null;
  readonly ghgYear: number | null;
  readonly history: readonly { readonly year: number; readonly perCapitaCO2: number }[];
}

const r1 = (n: number): number => Math.round(n * 10) / 10;

export function buildCountry(code: string, co2: Table, grid: Table, cons: Table, hist: readonly Row[], minYear = MIN_PUBLISH_YEAR): CountryRecord | null {
  const pop = pick(co2, code, "population");
  const pc = pick(co2, code, "co2_pc");
  const g = pick(grid, code, "grid_gco2_kwh");
  if (!pop || !pc || !g || pop.year < minYear || pc.year < minYear || g.year < minYear) return null;
  const total = pick(co2, code, "co2_total");
  const c = pick(cons, code, "consumption_co2_pc");
  const ghg = pick(co2, code, "ghg_pc");
  const cur = (o: Obs | null) => (o && o.year >= minYear ? o : null);
  return {
    code,
    population: Math.round(pop.value),
    populationYear: pop.year,
    perCapitaCO2: r1(pc.value),
    co2Year: pc.year,
    /** Sourced when OWID has it for a current year, otherwise per capita x population. */
    totalMtCO2: total && total.year >= minYear ? Math.round(total.value) : Math.round((pc.value * pop.value) / 1e6),
    gridIntensityGCO2PerKWh: Math.round(g.value),
    gridYear: g.year,
    consumptionCO2PerCapita: cur(c) ? r1(c!.value) : null,
    consumptionYear: cur(c)?.year ?? null,
    ghgPerCapita: cur(ghg) ? r1(ghg!.value) : null,
    ghgYear: cur(ghg)?.year ?? null,
    history: [...hist.filter((h) => h.geo === code).map((h) => ({ year: h.year, perCapitaCO2: r1(h.value) })), { year: pc.year, perCapitaCO2: r1(pc.value) }]
      .sort((a, b) => a.year - b.year)
      .filter((p, i, a) => i === 0 || a[i - 1].year !== p.year),
  };
}

export interface Divergence { readonly code: string; readonly owid: number; readonly edgar: number; readonly ratio: number }

/** EDGAR (World Bank) vs OWID per-capita CO2: report-only list of countries differing by more than `tol`. */
export function edgarDivergence(co2: Table, edgar: Table, codes: readonly string[], tol = 0.25): Divergence[] {
  const out: Divergence[] = [];
  for (const code of codes) {
    const a = pick(co2, code, "co2_pc");
    const b = pick(edgar, code, "co2_pc_edgar");
    if (!a || !b || a.value <= 0) continue;
    const ratio = b.value / a.value;
    if (Math.abs(ratio - 1) > tol) out.push({ code, owid: r1(a.value), edgar: r1(b.value), ratio: Math.round(ratio * 100) / 100 });
  }
  return out.sort((x, y) => Math.abs(y.ratio - 1) - Math.abs(x.ratio - 1));
}
