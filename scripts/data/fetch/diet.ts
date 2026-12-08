import { defineFetcher, type Row } from "@family/data";
import { decodeText, round } from "./common";

/** Open-access full text (CC BY 4.0) from Europe PMC; nature.com serves bots a challenge page. */
const FULLTEXT_URL = "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10365988/fullTextXML";
const YEAR = 2023;

/** Table 3 row label -> calculator diet key. */
const GROUPS: readonly (readonly [string, string])[] = [
  ["Vegans", "vegan"], ["Vegetarians", "vegetarian"], ["Fish-eaters", "pescatarian"],
  ["Low meat-eaters", "low_meat"], ["Medium meat-eaters", "medium_meat"], ["High meat-eaters", "heavy_meat"],
];

const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;|&thinsp;| /g, " ").trim();

/** GWP100 kgCO2e per day at 2,000 kcal per diet group, from Scarborough et al. (2023) Table 3. */
export function parseTable3(xml: string): Record<string, number> {
  const wrap = [...xml.matchAll(/<table-wrap[ >][\s\S]*?<\/table-wrap>/g)].map((m) => m[0]).find((w) => /<label>\s*Table 3\s*<\/label>/.test(w) && w.includes("GWP100"));
  if (!wrap) throw new Error("diet: Table 3 not found");
  const out: Record<string, number> = {};
  for (const tr of wrap.matchAll(/<tr[\s\S]*?<\/tr>/g)) {
    const cells = [...tr[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => strip(c[1]));
    const key = GROUPS.find(([label]) => label === cells[0])?.[1];
    const value = key ? /^(\d+(?:\.\d+)?)/.exec(cells[1] ?? "")?.[1] : undefined;
    if (key && value) out[key] = Number(value);
  }
  for (const [, key] of GROUPS) if (!(key in out)) throw new Error(`diet: ${key} not found in Table 3`);
  return out;
}

export const perYearTonnes = (kgPerDay: number): number => round((kgPerDay * 365) / 1000, 4);

export const dietModel = defineFetcher({
  id: "diet-scarborough",
  sourceId: "diet-scarborough",
  sourceUrl: "https://doi.org/10.1038/s43016-023-00795-w",
  licence: "CC BY 4.0",
  fetcherVersion: 2,
  async fetch(ctx) {
    const raw = await ctx.get(FULLTEXT_URL);
    const perDay = parseTable3(decodeText(raw));
    const rows: Row[] = Object.entries(perDay).map(([k, v]) => ({ geo: "WO", year: YEAR, metric: `diet_${k}`, value: perYearTonnes(v), unit: "tCO2e per person per year" }));
    return { raw: new TextEncoder().encode(JSON.stringify(perDay)), rows, vintage: `e${YEAR}` };
  },
});
