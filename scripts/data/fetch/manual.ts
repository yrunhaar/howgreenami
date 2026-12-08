import { readFileSync } from "node:fs";
import { join } from "node:path";
import { defineFetcher, type Fetcher, type Row } from "@family/data";

/** Curated snapshot kept in data/manual/<file>.json; the file edition is the vintage. Reviewed by hand on each edition. */
export function manualFetcher(opts: { id: string; file: string; sourceUrl: string; licence: string; key: "factors" | "diets"; geo: string; unit: string; metricPrefix?: string }): Fetcher {
  return defineFetcher({
    id: opts.id,
    sourceId: opts.id,
    sourceUrl: opts.sourceUrl,
    licence: opts.licence,
    fetcherVersion: 1,
    async fetch() {
      const bytes = readFileSync(join(process.cwd(), "data", "manual", opts.file));
      const json = JSON.parse(bytes.toString("utf8")) as { edition: number; [k: string]: unknown };
      const values = json[opts.key] as Record<string, number>;
      const rows: Row[] = Object.entries(values).map(([k, v]) => ({ geo: opts.geo, year: json.edition, metric: `${opts.metricPrefix ?? ""}${k}`, value: v, unit: opts.unit }));
      return { raw: new Uint8Array(bytes), rows, vintage: `e${json.edition}` };
    },
  });
}

export const desnzFactors = manualFetcher({ id: "desnz-factors", file: "desnz-factors.json", sourceUrl: "https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2024", licence: "Open Government Licence v3.0", key: "factors", geo: "GB", unit: "kgCO2e per unit" });
export const dietModel = manualFetcher({ id: "diet-scarborough", file: "diet-scarborough.json", sourceUrl: "https://doi.org/10.1038/s43016-023-00795-w", licence: "CC BY 4.0", key: "diets", geo: "WO", unit: "tCO2e per person per year", metricPrefix: "diet_" });
