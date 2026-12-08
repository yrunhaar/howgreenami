/**
 * howgreenami's country list: the family country table filtered to the countries
 * with a complete sourced dataset (src/generated/countries.json). Slugs, names and
 * grammar come from the family; nothing is generated or hand-written here.
 */
import { COUNTRIES as FAMILY_COUNTRIES, type Country } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import countriesJson from "@/generated/countries.json";

const PUBLISHED = new Set((countriesJson as readonly { code: string }[]).map((c) => c.code));

/** Countries with sourced data: the only ones that get pages. */
export const SITE_COUNTRIES: readonly Country[] = FAMILY_COUNTRIES.filter((c) => PUBLISHED.has(c.iso2));

const BY_ISO2: ReadonlyMap<string, Country> = new Map(SITE_COUNTRIES.map((c) => [c.iso2, c]));
const BY_SLUG: ReadonlyMap<string, Country> = new Map(SITE_COUNTRIES.map((c) => [c.slug, c]));

export const getCountryByIso2 = (iso2: string): Country | undefined => BY_ISO2.get(iso2.toUpperCase());
export const getCountryBySlug = (slug: string): Country | undefined => BY_SLUG.get(slug);

/** URL slug for a country code: the English kebab name ("DE" -> "germany"). */
export const countrySlug = (code: string): string => getCountryByIso2(code)?.slug ?? code.toLowerCase();

/** Localized country name, or `fallback` when the country is unknown. */
export function localizedCountryName(code: string, locale: LocaleCode, fallback: string): string {
  return getCountryByIso2(code)?.forms[locale].name ?? fallback;
}
