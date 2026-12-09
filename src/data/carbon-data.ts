/**
 * Country reference data, read from src/generated/countries.json (built by
 * `pnpm data:generate` from the committed snapshots in data/snapshots).
 *
 * Sources (see data/registry.json and the methodology page):
 * - Territorial CO2, population: Our World in Data / Global Carbon Project (CC BY 4.0)
 * - Electricity carbon intensity: Ember, via Our World in Data (CC BY 4.0)
 * - Consumption-based CO2 per capita: Our World in Data / Global Carbon Project (CC BY 4.0)
 *
 * A country is published only with population, CO2 per capita and grid
 * intensity all from 2022 or later. Optional rows are null and hidden in the UI.
 */
import { getCountryByIso2 } from "@family/i18n/countries";
import countriesJson from "@/generated/countries.json";
import worldJson from "@/generated/world.json";
import { DEFAULT_HEATING_FUEL } from "./heating-defaults";

export type CountryCode = string;
export type HeatingFuel = "gas" | "oil" | "electric" | "district" | "wood" | "none";

export interface HistoricalPoint {
  readonly year: number;
  readonly perCapitaCO2: number;
}

interface GeneratedCountry {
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
  readonly history: readonly HistoricalPoint[];
}

export interface CountryData extends GeneratedCountry {
  readonly name: string;
  readonly flag: string;
  /** Default heating fuel of the calculator (a UI default, not a statistic). */
  readonly defaultHeatingFuel: HeatingFuel;
}

/** Regional-indicator flag emoji from an ISO 3166-1 alpha-2 code. */
export const flagEmoji = (iso2: string): string =>
  String.fromCodePoint(...[...iso2.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

const toData = (g: GeneratedCountry): CountryData => ({
  ...g,
  name: getCountryByIso2(g.code)?.forms.en.name ?? g.code,
  flag: flagEmoji(g.code),
  defaultHeatingFuel: DEFAULT_HEATING_FUEL[g.code] ?? "none",
});

export const COUNTRIES: Readonly<Record<CountryCode, CountryData>> = Object.freeze(
  Object.fromEntries((countriesJson as readonly GeneratedCountry[]).map((g) => [g.code, toData(g)])),
);

export const COUNTRY_CODES: CountryCode[] = Object.keys(COUNTRIES);

const world = worldJson as {
  perCapitaCO2: { year: number; value: number } | null;
  history: readonly HistoricalPoint[];
};

/**
 * Global anchors. The world average comes from the snapshots. The 2030 Paris-aligned
 * figure is NOT an IPCC per-capita number: it applies the IPCC AR6 WGIII 1.5C pathway
 * cut (about -48% CO2 by 2030 vs 2019) to the world average per capita, as an
 * illustrative equal-share target. The earlier unsourced top 1% / top 10% / bottom 50%
 * anchors were removed until they can be sourced through the pipeline.
 */
export const GLOBAL_ANCHORS = {
  /** World average per-capita CO2 (t CO₂/yr), latest OWID/GCP year. */
  worldAverage: Math.round((world.perCapitaCO2?.value ?? 4.7) * 10) / 10,
  worldAverageYear: world.perCapitaCO2?.year ?? 2023,
  /** Illustrative equal-share 2030 target derived from the IPCC AR6 1.5C pathway (t CO₂/yr). */
  parisAligned2030: 2.3,
} as const;

/** World per-capita CO2 series (fallback and global comparison). */
export const HISTORICAL_WORLD: readonly HistoricalPoint[] = world.history;

export function getCountry(code: string): CountryData | null {
  return Object.hasOwn(COUNTRIES, code) ? COUNTRIES[code] : null;
}

export function isCountryCode(code: string): code is CountryCode {
  return Object.hasOwn(COUNTRIES, code);
}
