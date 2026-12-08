import { type CountryCode, isCountryCode } from "@/data/carbon-data";
import { getCountryBySlug } from "@/site/countries";

export { SITE_URL, SITE_NAME } from "@/site.config";
import { SITE_URL } from "@/site.config";

export const SITE_OG_IMAGE = `${SITE_URL}/opengraph-image`;

/** Dataset country code for an English URL slug ("germany" -> "DE"), or null. */
export function resolveCountryCode(slug: string): CountryCode | null {
  const iso2 = getCountryBySlug(slug)?.iso2;
  return iso2 && isCountryCode(iso2) ? iso2 : null;
}
