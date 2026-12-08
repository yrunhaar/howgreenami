/** Fills `{co2Year}`, `{popYear}` and `{desnzYear}` in prose from the generated provenance, so no year is hand-written. */
import provenance from "@/generated/provenance.json";
import countries from "@/generated/countries.json";

const popYear = Math.max(...(countries as readonly { populationYear: number }[]).map((c) => c.populationYear));

export const DATA_YEARS: Readonly<Record<string, string>> = {
  co2Year: String(provenance["owid-co2"].year),
  popYear: String(popYear),
  desnzYear: String(provenance["desnz-factors"].year),
};

/** Deep-maps every string in `value`, replacing the year placeholders. */
export function withDataYears<T>(value: T): T {
  if (typeof value === "string") return value.replace(/\{(co2Year|popYear|desnzYear)\}/g, (_, k: string) => DATA_YEARS[k]) as T;
  if (Array.isArray(value)) return value.map(withDataYears) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withDataYears(v)])) as T;
  return value;
}
