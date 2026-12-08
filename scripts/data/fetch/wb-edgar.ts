import { decodeJson, defineFetcher, type Row } from "@family/data";
import { round, wbCountries } from "./common";

/**
 * World Bank EN.GHG.CO2.PC.CE.AR5 (EDGAR, JRC): CO2 per capita excluding LULUCF.
 * Cross-check only: generate.ts reports divergence from OWID, nothing is displayed from it.
 */
export const wbEdgar = defineFetcher({
  id: "wb-edgar",
  sourceId: "wb-edgar",
  sourceUrl: "https://data.worldbank.org/indicator/EN.GHG.CO2.PC.CE.AR5",
  licence: "CC BY 4.0",
  fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await ctx.get("https://api.worldbank.org/v2/country/all/indicator/EN.GHG.CO2.PC.CE.AR5?format=json&per_page=20000&date=2015:2026&mrnev=1");
    const iso = await wbCountries(ctx);
    const [, data] = decodeJson<[unknown, { countryiso3code: string; date: string; value: number | null }[]]>(raw);
    const rows: Row[] = [];
    for (const r of data ?? []) {
      const geo = iso.get(r.countryiso3code);
      if (geo && r.value != null && r.value >= 0) rows.push({ geo, year: Number(r.date), metric: "co2_pc_edgar", value: round(r.value, 4), unit: "tCO2 per person" });
    }
    return { raw, rows, vintage: `y${Math.max(...rows.map((r) => r.year))}` };
  },
});
