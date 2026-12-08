import { unzipSync, strFromU8 } from "fflate";
import { defineFetcher, type FetchContext, type Row } from "@family/data";
import { decodeText, round } from "./common";

const PUBLICATION = (year: number) => `https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-${year}`;

/** One calculator factor -> the flat-file row it is read from (level 1..4 and the "Column Text" qualifier). */
export interface FactorSelector {
  readonly metric: string;
  readonly l1: string; readonly l2: string; readonly l3: string; readonly l4?: string; readonly text?: string;
  readonly uom: string;
}

/** Calculator assumptions on top of DESNZ: UK averages, kg CO2e including radiative forcing for flights. */
export const SELECTORS: readonly FactorSelector[] = [
  { metric: "car_petrol_kg_km", l1: "Passenger vehicles", l2: "Cars (by size)", l3: "Average car", text: "Petrol", uom: "km" },
  { metric: "car_diesel_kg_km", l1: "Passenger vehicles", l2: "Cars (by size)", l3: "Average car", text: "Diesel", uom: "km" },
  { metric: "car_hybrid_kg_km", l1: "Passenger vehicles", l2: "Cars (by size)", l3: "Average car", text: "Hybrid", uom: "km" },
  { metric: "car_plugin_hybrid_kg_km", l1: "Passenger vehicles", l2: "Cars (by size)", l3: "Average car", text: "Plug-in Hybrid Electric Vehicle", uom: "km" },
  { metric: "flight_short_kg_km", l1: "Business travel- air", l2: "Flights", l3: "Short-haul, to/from UK", l4: "Average passenger", text: "With RF", uom: "passenger.km" },
  { metric: "flight_intl_avg_kg_km", l1: "Business travel- air", l2: "Flights", l3: "International, to/from non-UK", l4: "Average passenger", text: "With RF", uom: "passenger.km" },
  { metric: "flight_long_kg_km", l1: "Business travel- air", l2: "Flights", l3: "Long-haul, to/from UK", l4: "Average passenger", text: "With RF", uom: "passenger.km" },
  { metric: "transit_bus_kg_km", l1: "Business travel- land", l2: "Bus", l3: "Average local bus", uom: "passenger.km" },
  { metric: "transit_rail_kg_km", l1: "Business travel- land", l2: "Rail", l3: "National rail", uom: "passenger.km" },
  { metric: "transit_metro_kg_km", l1: "Business travel- land", l2: "Rail", l3: "London Underground", uom: "passenger.km" },
  { metric: "transit_taxi_kg_km", l1: "Business travel- land", l2: "Taxis", l3: "Regular taxi", uom: "passenger.km" },
  { metric: "heat_gas_kg_kwh", l1: "Fuels", l2: "Gaseous fuels", l3: "Natural gas", uom: "kWh (Gross CV)" },
  { metric: "heat_oil_kg_kwh", l1: "Fuels", l2: "Liquid fuels", l3: "Burning oil", uom: "kWh (Gross CV)" },
  { metric: "heat_district_kg_kwh", l1: "Heat and steam", l2: "Heat and steam", l3: "District heat and steam", uom: "kWh" },
  { metric: "heat_wood_kg_kwh", l1: "Bioenergy", l2: "Biomass", l3: "Wood logs", uom: "kWh" },
];

type SheetRow = Readonly<Record<string, string>>;

/** Minimal xlsx reader: shared strings + one worksheet to sparse rows keyed by column letter. */
export function readSheet(files: Readonly<Record<string, Uint8Array>>, sheetPath: string): SheetRow[] {
  const shared = [...strFromU8(files["xl/sharedStrings.xml"]).matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map((m) => [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join("").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&apos;/g, "'").replace(/&quot;/g, '"'));
  return [...strFromU8(files[sheetPath]).matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)].map((r) => {
    const out: Record<string, string> = {};
    for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = c[3] ? /<v>([\s\S]*?)<\/v>/.exec(c[3])?.[1] : undefined;
      if (v !== undefined) out[c[1]] = c[2].includes('t="s"') ? shared[Number(v)] : v;
    }
    return out;
  });
}

export function selectFactors(rows: readonly SheetRow[]): { id: string; metric: string; value: number }[] {
  const header = rows.find((r) => r.A === "ID");
  if (!header) throw new Error("desnz: header row not found");
  const valueCol = Object.entries(header).find(([, v]) => /^GHG Conversion Factor \d{4}$/.test(v))?.[0];
  if (!valueCol) throw new Error("desnz: factor column not found");
  return SELECTORS.map((s) => {
    const hits = rows.filter((r) => r.C === s.l1 && r.D === s.l2 && r.E === s.l3 && (s.l4 === undefined || r.F === s.l4) && (s.text === undefined || r.G === s.text) && r.H === s.uom && r.I === "kg CO2e");
    if (hits.length !== 1) throw new Error(`desnz: ${s.metric} matched ${hits.length} rows`);
    return { id: hits[0].A, metric: s.metric, value: round(Number(hits[0][valueCol]), 5) };
  });
}

/** Newest published edition whose flat-format xlsx can be found on its gov.uk publication page. */
async function findFlatFile(ctx: FetchContext): Promise<{ year: number; url: string }> {
  const first = ctx.now.getUTCFullYear();
  for (let year = first; year >= first - 2; year--) {
    try {
      const html = decodeText(await ctx.get(PUBLICATION(year)));
      const urls = [...html.matchAll(/https:\/\/assets\.publishing\.service\.gov\.uk\/[^"]*flat-format[^"]*\.xlsx/g)].map((m) => m[0]);
      // Prefer the "revised" file when both exist.
      const url = urls.find((u) => u.includes("revised")) ?? urls[0];
      if (url) return { year, url };
    } catch { /* try the previous edition */ }
  }
  throw new Error("desnz: no flat-format file found");
}

export const desnzFactors = defineFetcher({
  id: "desnz-factors",
  sourceId: "desnz-factors",
  sourceUrl: PUBLICATION(new Date().getUTCFullYear()),
  licence: "Open Government Licence v3.0",
  fetcherVersion: 2,
  async fetch(ctx) {
    const { year, url } = await findFlatFile(ctx);
    const files = unzipSync(await ctx.get(url));
    const picked = selectFactors(readSheet(files, "xl/worksheets/sheet2.xml"));
    const rows: Row[] = picked.map((p) => ({ geo: "GB", year, metric: p.metric, value: p.value, unit: "kgCO2e per unit" }));
    return { raw: new TextEncoder().encode(JSON.stringify({ url, picked })), rows, vintage: `e${year}` };
  },
});
