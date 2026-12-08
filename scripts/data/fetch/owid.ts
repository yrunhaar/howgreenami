import { defineFetcher, type FetchContext, type Row } from "@family/data";
import { latestBy, parseCsv } from "./csv";
import { decodeText, iso2FromIso3, round } from "./common";

const CO2_URL = "https://nyc3.digitaloceanspaces.com/owid-public/data/co2/owid-co2-data.csv";
const grapher = (slug: string) => `https://ourworldindata.org/grapher/${slug}.csv?v=1&csvType=full&useColumnShortNames=true`;
/** Years kept for the per-country history charts, plus the latest year of each country. */
export const HISTORY_YEARS: readonly number[] = [1960, 1970, 1980, 1990, 2000, 2010, 2015, 2019, 2020];
/** Observations older than this are not published. */
const MIN_YEAR = 2015;

interface Obs { geo: string; year: number; value: number }

function observations(rows: readonly Record<string, string>[], geoOf: (r: Record<string, string>) => string | null, col: string): Obs[] {
  const out: Obs[] = [];
  for (const r of rows) {
    const v = r[col];
    if (v === undefined || v === "") continue;
    const value = Number(v);
    const geo = geoOf(r);
    if (geo && Number.isFinite(value)) out.push({ geo, year: Number(r.year), value });
  }
  return out;
}

const vintageOf = (rows: readonly Row[]) => `y${Math.max(...rows.map((r) => r.year))}`;

function latestRows(obs: readonly Obs[], metric: string, unit: string, scale = 1): Row[] {
  return [...latestBy(obs, (o) => o.geo, MIN_YEAR).values()].map((o) => ({ geo: o.geo, year: o.year, metric, value: round(o.value * scale, 6), unit }));
}

/** Production-based CO2 (Global Carbon Project via OWID): per capita, total, population, history. */
export const owidCo2 = defineFetcher({
  id: "owid-co2",
  sourceId: "owid-co2",
  sourceUrl: "https://ourworldindata.org/co2-emissions",
  licence: "CC BY 4.0",
  fetcherVersion: 1,
  async fetch(ctx: FetchContext) {
    const raw = await ctx.get(CO2_URL, undefined);
    const csv = parseCsv(decodeText(raw));
    const geoOf = (r: Record<string, string>) => (r.country === "World" ? "WO" : iso2FromIso3(r.iso_code));
    const pc = observations(csv, geoOf, "co2_per_capita");
    const rows: Row[] = [
      ...latestRows(pc, "co2_pc", "tCO2 per person"),
      ...latestRows(observations(csv, geoOf, "co2"), "co2_total", "MtCO2"),
      ...latestRows(observations(csv, geoOf, "population"), "population", "people"),
      ...latestRows(observations(csv, geoOf, "ghg_per_capita"), "ghg_pc", "tCO2e per person"),
      ...pc.filter((o) => HISTORY_YEARS.includes(o.year)).map((o): Row => ({ geo: o.geo, year: o.year, metric: "co2_pc_hist", value: round(o.value, 4), unit: "tCO2 per person" })),
    ];
    return { raw, rows, vintage: vintageOf(rows.filter((r) => r.metric === "co2_pc")) };
  },
});

function grapherFetcher(opts: { id: string; slug: string; col: string; metric: string; unit: string; sourceUrl: string; licence: string; scale?: number }) {
  return defineFetcher({
    id: opts.id,
    sourceId: opts.id,
    sourceUrl: opts.sourceUrl,
    licence: opts.licence,
    fetcherVersion: 1,
    async fetch(ctx: FetchContext) {
      const raw = await ctx.get(grapher(opts.slug), undefined);
      const csv = parseCsv(decodeText(raw));
      if (csv.length === 0 || !(opts.col in csv[0])) throw new Error(`${opts.id}: column ${opts.col} missing (grapher schema changed)`);
      const obs = observations(csv, (r) => iso2FromIso3(r.code), opts.col);
      const rows = latestRows(obs, opts.metric, opts.unit, opts.scale);
      return { raw, rows, vintage: vintageOf(rows) };
    },
  });
}

/** Consumption-based CO2 per capita (trade-adjusted), OWID/Global Carbon Project. */
export const owidConsumption = grapherFetcher({
  id: "owid-consumption",
  slug: "consumption-co2-per-capita",
  col: "consumption_emissions_per_capita",
  metric: "consumption_co2_pc",
  unit: "tCO2 per person",
  sourceUrl: "https://ourworldindata.org/grapher/consumption-co2-per-capita",
  licence: "CC BY 4.0",
});

/** Electricity carbon intensity: Ember yearly electricity data, republished by OWID. */
export const emberGrid = grapherFetcher({
  id: "ember-grid",
  slug: "carbon-intensity-electricity",
  col: "co2_intensity__gco2_kwh",
  metric: "grid_gco2_kwh",
  unit: "gCO2 per kWh",
  sourceUrl: "https://ourworldindata.org/grapher/carbon-intensity-electricity",
  licence: "CC BY 4.0",
});

const FOOD_COL = "ghg_emissions_per_kilogram__poore__and__nemecek__2018";

/** Food GHG footprints per kg (Poore and Nemecek 2018), republished by OWID. Global rows, one per food. */
export const owidFood = defineFetcher({
  id: "owid-food",
  sourceId: "owid-food",
  sourceUrl: "https://ourworldindata.org/grapher/food-footprints",
  licence: "CC BY 4.0",
  fetcherVersion: 1,
  async fetch(ctx: FetchContext) {
    const raw = await ctx.get(grapher("food-footprints"), undefined);
    const csv = parseCsv(decodeText(raw));
    if (csv.length === 0 || !(FOOD_COL in csv[0])) throw new Error(`owid-food: column ${FOOD_COL} missing`);
    const rows: Row[] = [];
    for (const r of csv) {
      const value = Number(r[FOOD_COL]);
      if (r.entity && Number.isFinite(value)) {
        rows.push({ geo: "WO", year: Number(r.year), metric: `food_kg_${r.entity.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}`, value: round(value, 4), unit: "kgCO2e per kg", tag: r.entity });
      }
    }
    return { raw, rows, vintage: vintageOf(rows) };
  },
});
