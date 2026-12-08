import { COUNTRIES } from "@family/i18n/countries";
import { decodeJson, type FetchContext } from "@family/data";

export const round = (n: number, d = 6): number => Math.round(n * 10 ** d) / 10 ** d;

const ISO3_TO_ISO2: ReadonlyMap<string, string> = new Map(COUNTRIES.map((c) => [c.iso3, c.iso2]));

/** OWID/WB ISO3 -> site ISO2. World -> "WO". Unknown codes and aggregates -> null. */
export function iso2FromIso3(iso3: string): string | null {
  if (iso3 === "OWID_WRL") return "WO";
  if (iso3 === "OWID_KOS") return "XK";
  if (!iso3 || iso3.startsWith("OWID")) return null;
  return ISO3_TO_ISO2.get(iso3) ?? null;
}

/** World Bank ISO3 -> ISO2 for real countries (no aggregates). */
export async function wbCountries(ctx: FetchContext): Promise<Map<string, string>> {
  const raw = await ctx.get("https://api.worldbank.org/v2/country?format=json&per_page=400");
  const [, rows] = decodeJson<[unknown, { id: string; iso2Code: string; region: { id: string } }[]]>(raw);
  const out = new Map<string, string>();
  for (const c of rows) if (c.region.id !== "NA") out.set(c.id, c.iso2Code);
  return out;
}

export const decodeText = (raw: Uint8Array): string => new TextDecoder().decode(raw);
