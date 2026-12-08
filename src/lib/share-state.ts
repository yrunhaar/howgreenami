import { COUNTRIES, type CountryCode } from "@/data/carbon-data";
import type { CarFuel, ConsumptionLevel, DietType } from "@/data/emission-factors";
import type { HeatingFuel } from "@/data/carbon-data";
import { defaultInputs, type FootprintInputs } from "@/lib/carbon-estimate";

const DIETS: readonly DietType[] = ["heavy_meat", "medium_meat", "low_meat", "pescatarian", "vegetarian", "vegan"];
const CAR_FUELS: readonly CarFuel[] = ["petrol", "diesel", "hybrid", "plugin_hybrid", "electric", "none"];
const HEATING: readonly HeatingFuel[] = ["gas", "oil", "electric", "district", "wood", "none"];
const LEVELS: readonly ConsumptionLevel[] = ["light", "moderate", "heavy"];

export interface SharedResult {
  readonly country: CountryCode;
  readonly inputs: FootprintInputs;
}

/** Serialises a calculator result into a short query string (no leading "?"). */
export function encodeShareState(country: CountryCode, i: FootprintInputs): string {
  const p = new URLSearchParams({
    c: country, d: i.diet, cf: i.car.fuel, ck: String(i.car.kmPerYear),
    fs: String(i.flights.short), fm: String(i.flights.medium), fl: String(i.flights.long),
    tr: String(i.transit.kmPerYearRail), tb: String(i.transit.kmPerYearBus),
    hs: String(i.home.householdSize), hf: i.home.heatingFuel,
    hk: String(i.home.heatingKWhPerYear), ek: String(i.home.electricityKWhPerYear), cs: i.consumption,
  });
  return p.toString();
}

const pick = <T extends string>(v: string | null, allowed: readonly T[], fallback: T): T =>
  allowed.find((a) => a === v) ?? fallback;

const num = (v: string | null, fallback: number, max: number): number => {
  if (v === null || v.trim() === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : fallback;
};

/** Parses a query string back into a result; returns null unless it names a known country and a diet. */
export function decodeShareState(search: string): SharedResult | null {
  const p = new URLSearchParams(search);
  const code = (p.get("c") ?? "").toUpperCase();
  if (!Object.hasOwn(COUNTRIES, code) || !DIETS.some((d) => d === p.get("d"))) return null;
  const country = code as CountryCode;
  const base = defaultInputs(COUNTRIES[country]);
  const inputs: FootprintInputs = {
    diet: pick(p.get("d"), DIETS, base.diet),
    car: { fuel: pick(p.get("cf"), CAR_FUELS, base.car.fuel), kmPerYear: num(p.get("ck"), base.car.kmPerYear, 200_000) },
    flights: { short: num(p.get("fs"), base.flights.short, 200), medium: num(p.get("fm"), base.flights.medium, 200), long: num(p.get("fl"), base.flights.long, 200) },
    transit: { kmPerYearRail: num(p.get("tr"), base.transit.kmPerYearRail, 200_000), kmPerYearBus: num(p.get("tb"), base.transit.kmPerYearBus, 200_000) },
    home: {
      householdSize: Math.max(1, num(p.get("hs"), base.home.householdSize, 20)),
      heatingFuel: pick(p.get("hf"), HEATING, base.home.heatingFuel),
      heatingKWhPerYear: num(p.get("hk"), 0, 500_000),
      electricityKWhPerYear: num(p.get("ek"), 0, 500_000),
    },
    consumption: pick(p.get("cs"), LEVELS, base.consumption),
  };
  return { country, inputs };
}
