import type { MetricBounds } from "@family/data";

export interface DatasetSpec {
  readonly bounds: Record<string, MetricBounds>;
  readonly minRows: number;
  readonly minCountries: number;
}

const perCapita: MetricBounds = { min: 0, max: 100, maxDelta: 0.25 };
const factor: MetricBounds = { min: 0, max: 10, maxDelta: 0.5 };

/** Bounds for open-ended metric families (one metric per food item). */
function withPrefix(prefix: string, b: MetricBounds, fixed: Record<string, MetricBounds> = {}): Record<string, MetricBounds> {
  return new Proxy(fixed, { get: (t, k) => (typeof k === "string" && k.startsWith(prefix) ? b : t[k as string]) });
}

export const SPECS: Readonly<Record<string, DatasetSpec>> = {
  "owid-co2": {
    minRows: 800,
    minCountries: 190,
    bounds: {
      co2_pc: perCapita,
      co2_pc_hist: perCapita,
      co2_total: { min: 0, max: 60_000, maxDelta: 0.25 },
      population: { min: 0, max: 1e10, maxDelta: 0.1 },
      ghg_pc: { min: 0, max: 500, maxDelta: 0.25 },
    },
  },
  "owid-consumption": { minRows: 100, minCountries: 100, bounds: { consumption_co2_pc: perCapita } },
  "ember-grid": { minRows: 150, minCountries: 150, bounds: { grid_gco2_kwh: { min: 0, max: 1500, maxDelta: 0.3 } } },
  "owid-food": { minRows: 20, minCountries: 1, bounds: withPrefix("food_kg_", { min: 0, max: 500, maxDelta: 0.3 }) },
  "wb-edgar": { minRows: 150, minCountries: 150, bounds: { co2_pc_edgar: perCapita } },
  "desnz-factors": {
    minRows: 15,
    minCountries: 1,
    bounds: withPrefix("", factor),
  },
  "diet-scarborough": { minRows: 6, minCountries: 1, bounds: withPrefix("diet_", { min: 0, max: 10, maxDelta: 0.5 }) },
};
