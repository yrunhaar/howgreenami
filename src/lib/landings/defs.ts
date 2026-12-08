/** Intent landing definitions: slug, calculator preset, table and related links. Copy lives in ./copy/<locale>.ts. */
import type { PresetKey } from "./presets";

export type TableKind = "countries" | "grid" | "ranking" | "bands";

export interface LandingDef {
  readonly slug: string;
  readonly preset: PresetKey;
  /** ISO2 of the country the calculator opens on. */
  readonly country: string;
  /** Appends a data table to this section index. */
  readonly table: { readonly section: number; readonly kind: TableKind };
  readonly quote?: "unequivocal" | "decade" | "deep" | "top10";
  /** Internal paths (localized by the template) or other landing slugs. */
  readonly related: readonly string[];
  readonly updated: string;
}

export const LANDING_DEFS: readonly LandingDef[] = [
  { slug: "how-much-do-i-pollute", preset: "default", country: "GB", table: { section: 1, kind: "countries" }, quote: "unequivocal", related: ["/is-my-footprint-high", "/how-to-reduce-my-carbon-footprint", "/methodology", "/united-kingdom", "/guides", "/insights/what-2-3-tonnes-looks-like"], updated: "2026-12-08" },
  { slug: "is-my-footprint-high", preset: "default", country: "US", table: { section: 1, kind: "bands" }, quote: "top10", related: ["/how-much-do-i-pollute", "/which-country-emits-most-per-person", "/compare", "/united-states", "/insights/emissions-and-income", "/guides"], updated: "2026-12-08" },
  { slug: "lifestyle-check", preset: "default", country: "DE", table: { section: 1, kind: "countries" }, related: ["/how-much-do-i-pollute", "/diet", "/transport", "/germany", "/how-to-reduce-my-carbon-footprint", "/methodology"], updated: "2026-12-08" },
  { slug: "how-to-reduce-my-carbon-footprint", preset: "reduce", country: "FR", table: { section: 1, kind: "countries" }, quote: "decade", related: ["/does-going-vegan-reduce-carbon-footprint", "/is-an-electric-car-greener", "/heat-pump-vs-gas-boiler", "/how-much-co2-does-a-flight-emit", "/insights/diet-swaps", "/guides"], updated: "2026-12-08" },
  { slug: "does-going-vegan-reduce-carbon-footprint", preset: "vegan", country: "US", table: { section: 1, kind: "countries" }, related: ["/diet", "/insights/diet-swaps", "/how-to-reduce-my-carbon-footprint", "/lifestyle-check", "/united-states", "/guides"], updated: "2026-12-08" },
  { slug: "heat-pump-vs-gas-boiler", preset: "heatpump", country: "DE", table: { section: 1, kind: "grid" }, related: ["/heating", "/how-clean-is-my-electricity", "/is-an-electric-car-greener", "/germany", "/poland", "/methodology"], updated: "2026-12-08" },
  { slug: "is-an-electric-car-greener", preset: "ev", country: "NO", table: { section: 1, kind: "grid" }, related: ["/electric-cars", "/how-clean-is-my-electricity", "/heat-pump-vs-gas-boiler", "/norway", "/poland", "/transport"], updated: "2026-12-08" },
  { slug: "how-much-co2-does-a-flight-emit", preset: "flight", country: "GB", table: { section: 1, kind: "countries" }, quote: "deep", related: ["/flights", "/how-to-reduce-my-carbon-footprint", "/insights/one-flight-in-context", "/how-much-do-i-pollute", "/united-kingdom", "/guides"], updated: "2026-12-08" },
  { slug: "how-clean-is-my-electricity", preset: "home", country: "NO", table: { section: 1, kind: "grid" }, related: ["/is-an-electric-car-greener", "/heat-pump-vs-gas-boiler", "/insights/same-kettle-different-footprint", "/norway", "/poland", "/map"], updated: "2026-12-08" },
  { slug: "which-country-emits-most-per-person", preset: "default", country: "IN", table: { section: 1, kind: "ranking" }, related: ["/is-my-footprint-high", "/compare", "/map", "/insights/made-here-or-bought-here", "/china", "/switzerland"], updated: "2026-12-08" },
];
