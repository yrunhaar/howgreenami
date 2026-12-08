/** Build-time figures for landing copy: every number comes from the generated data, formatted per locale. */
import { COUNTRIES, GLOBAL_ANCHORS } from "@/data/carbon-data";
import { CAR_KG_CO2_PER_KM, DIET_EMISSIONS_T_CO2_PER_YEAR as DIET, FLIGHT_KG_CO2_PER_KM, FLIGHT_TYPICAL_DISTANCE_KM, EV_KWH_PER_KM, HEATING_KG_CO2_PER_KWH, HOME_DEFAULTS } from "@/data/emission-factors";
import world from "@/generated/world.json";
import type { LocaleCode } from "@family/i18n/locales";
import { fmtNumber } from "@family/lib/format";

const WORLD_GRID = Math.round((world.gridIntensity as { value: number }).value);
const COP = 3;

export function rawFigures() {
  const c = (iso: string) => COUNTRIES[iso];
  const all = Object.values(COUNTRIES);
  const gridNo = c("NO").gridIntensityGCO2PerKWh;
  const gridPl = c("PL").gridIntensityGCO2PerKWh;
  const kwh = HOME_DEFAULTS.heatingKWhPerYear;
  return {
    world: GLOBAL_ANCHORS.worldAverage, paris: GLOBAL_ANCHORS.parisAligned2030,
    below: all.filter((x) => x.perCapitaCO2 < GLOBAL_ANCHORS.parisAligned2030).length, total: all.length,
    us: c("US").perCapitaCO2, gb: c("GB").perCapitaCO2, de: c("DE").perCapitaCO2, in: c("IN").perCapitaCO2, cn: c("CN").perCapitaCO2, fr: c("FR").perCapitaCO2,
    chT: c("CH").perCapitaCO2, chC: c("CH").consumptionCO2PerCapita ?? 0, qa: c("QA").perCapitaCO2,
    gridNo, gridPl, gridFr: c("FR").gridIntensityGCO2PerKWh, gridWorld: WORLD_GRID, kettle: Math.round(gridPl / gridNo),
    vegan: DIET.vegan, medium: DIET.medium_meat, heavy: DIET.heavy_meat,
    car: (12_000 * CAR_KG_CO2_PER_KM.petrol) / 1000,
    evNo: (12_000 * EV_KWH_PER_KM * gridNo) / 1e6, evPl: (12_000 * EV_KWH_PER_KM * gridPl) / 1e6,
    dietGap: DIET.heavy_meat - DIET.vegan, dietGapMed: DIET.medium_meat - DIET.vegan,
    flightShort: (FLIGHT_TYPICAL_DISTANCE_KM.short * FLIGHT_KG_CO2_PER_KM.short) / 1000, flightMed: (FLIGHT_TYPICAL_DISTANCE_KM.medium * FLIGHT_KG_CO2_PER_KM.medium) / 1000,
    flightLong: (FLIGHT_TYPICAL_DISTANCE_KM.long * FLIGHT_KG_CO2_PER_KM.long) / 1000,
    gas: (kwh * HEATING_KG_CO2_PER_KWH.gas) / 1000,
    hpNo: (kwh * gridNo) / COP / 1e6, hpPl: (kwh * gridPl) / COP / 1e6,
    co2Year: c("US").co2Year, gridYear: c("NO").gridYear,
  } as const;
}

const INTEGERS = new Set(["below", "total", "gridNo", "gridPl", "gridFr", "gridWorld", "kettle", "co2Year", "gridYear"]);

export function figures(locale: LocaleCode): Readonly<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawFigures())) {
    out[k] = k.endsWith("Year") ? String(v) : fmtNumber(locale, v, INTEGERS.has(k) ? 0 : 1);
  }
  return out;
}

export const fill = (s: string, f: Readonly<Record<string, string>>): string => s.replace(/\{(\w+)\}/g, (m, k: string) => f[k] ?? m);
