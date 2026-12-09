/**
 * Emission factors for individual lifestyle activities, in kg CO2e unless stated.
 *
 * Sourced values come from src/generated/factors.json (built by `pnpm data:generate`
 * from data/snapshots):
 * - Transport, flights, transit, heating: UK DESNZ factors (Greenhouse Gas Reporting
 *   Conversion Factors, Open Government Licence v3.0).
 * - Diet totals: Scarborough et al. (2023), Nature Food 4, 565-574.
 * - Food footprints per kg: Poore and Nemecek (2018) via Our World in Data.
 * - Electricity: country grid intensity from `carbon-data.ts` (Ember via OWID).
 *
 * The constants at the bottom are calculator assumptions, not statistics, and are
 * labelled as such in the UI and on the methodology page.
 */
import factorsJson from "@/generated/factors.json";

const factors = factorsJson as {
  desnz: Readonly<Record<string, number>>;
  diet: Readonly<Record<string, number>>;
  food: readonly { food: string; kgCO2ePerKg: number; year: number }[];
};
const f = (key: string): number => {
  const v = factors.desnz[key];
  if (v === undefined) throw new Error(`missing DESNZ factor ${key}; run pnpm data:generate`);
  return v;
};

export type DietType = "vegan" | "vegetarian" | "pescatarian" | "low_meat" | "medium_meat" | "heavy_meat";

export const DIET_EMISSIONS_T_CO2_PER_YEAR: Readonly<Record<DietType, number>> = {
  vegan: factors.diet.vegan,
  vegetarian: factors.diet.vegetarian,
  pescatarian: factors.diet.pescatarian,
  low_meat: factors.diet.low_meat,
  medium_meat: factors.diet.medium_meat,
  heavy_meat: factors.diet.heavy_meat,
};

/** Poore & Nemecek per-kg food footprints (global), highest first. */
export const FOOD_FOOTPRINTS = factors.food;

export type CarFuel = "petrol" | "diesel" | "hybrid" | "plugin_hybrid" | "electric" | "none";

/** Per-km tailpipe factors. Electric depends on the grid; see EV_KWH_PER_KM. */
export const CAR_KG_CO2_PER_KM: Readonly<Record<Exclude<CarFuel, "electric" | "none">, number>> = {
  petrol: f("car_petrol_kg_km"),
  diesel: f("car_diesel_kg_km"),
  hybrid: f("car_hybrid_kg_km"),
  plugin_hybrid: f("car_plugin_hybrid_kg_km"),
};

/** Flights per passenger-km, with radiative forcing. `medium` is the DESNZ "international (non-UK) average passenger" factor, not a distance band. */
export const FLIGHT_KG_CO2_PER_KM = {
  short: f("flight_short_kg_km"),
  medium: f("flight_intl_avg_kg_km"),
  long: f("flight_long_kg_km"),
} as const;

/** Public transport and taxi per passenger-km. */
export const TRANSIT_KG_CO2_PER_KM = {
  bus: f("transit_bus_kg_km"),
  rail: f("transit_rail_kg_km"),
  metro: f("transit_metro_kg_km"),
  taxi: f("transit_taxi_kg_km"),
} as const;

/** Heating fuels per kWh of energy delivered. "none" is zero by definition. */
export const HEATING_KG_CO2_PER_KWH = {
  gas: f("heat_gas_kg_kwh"),
  oil: f("heat_oil_kg_kwh"),
  district: f("heat_district_kg_kwh"),
  wood: f("heat_wood_kg_kwh"),
  none: 0,
} as const;

// ---- Calculator assumptions (not sourced statistics) ----

/** Assumed EV efficiency, kWh per km. */
export const EV_KWH_PER_KM = 0.18;

/** Typical one-way distances used to size short, medium and long flights, km. */
export const FLIGHT_TYPICAL_DISTANCE_KM = {
  short: 750,
  medium: 2500,
  long: 9000,
} as const;

/** Default home energy use when the visitor does not enter one. */
export const HOME_DEFAULTS = {
  heatingKWhPerYear: 12_000,
  electricityKWhPerYear: 3_800,
} as const;

/** Other consumption (goods, services) by spending level, t CO₂e per year. */
export const CONSUMPTION_T_CO2_PER_YEAR = {
  light: 0.6,
  moderate: 1.4,
  heavy: 2.6,
} as const;

export type ConsumptionLevel = keyof typeof CONSUMPTION_T_CO2_PER_YEAR;
