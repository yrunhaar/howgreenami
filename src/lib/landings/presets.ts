/** Calculator presets for intent landings: the real calculator, opened on the relevant step with a scenario. */
import type { FootprintInputs } from "@/lib/carbon-estimate";

export type PresetKey = "default" | "vegan" | "ev" | "heatpump" | "flight" | "home" | "reduce";

export interface Preset {
  readonly step: number;
  readonly apply: (base: FootprintInputs) => FootprintInputs;
}

const same = (b: FootprintInputs) => b;

export const PRESETS: Readonly<Record<PresetKey, Preset>> = {
  default: { step: 0, apply: same },
  vegan: { step: 0, apply: (b) => ({ ...b, diet: "vegan" }) },
  ev: { step: 1, apply: (b) => ({ ...b, car: { ...b.car, fuel: "electric" } }) },
  heatpump: { step: 2, apply: (b) => ({ ...b, home: { ...b.home, heatingFuel: "electric" } }) },
  flight: { step: 1, apply: (b) => ({ ...b, flights: { short: 2, medium: 1, long: 1 } }) },
  home: { step: 2, apply: same },
  reduce: { step: 1, apply: (b) => ({ ...b, car: { ...b.car, kmPerYear: 8_000 } }) },
};
