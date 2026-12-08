/**
 * howgreenami's country list: the shared family countries plus the rest of
 * the 196-country core set, with one lookup API for slug, ISO code and
 * localized names. The router only publishes the subset that has data
 * (see site.config.ts).
 */
import { COUNTRIES as FAMILY_COUNTRIES, type Country, type CountryForm } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { EXTRA_COUNTRY_ROWS, type ExtraCountryRow } from "./countries-data";
import { COUNTRY_PHRASES } from "./country-phrases";

const NAME_LOCALES: readonly LocaleCode[] = ["en", "es", "de", "fr", "zh-cn", "ja", "pt", "it"];
const LATIN = ["en", "es", "de", "fr", "pt", "it"] as const;
type LatinLocale = (typeof LATIN)[number];

/** Generic fallback for countries without hand-written phrases. */
const GENERIC: Readonly<Record<LatinLocale, (name: string) => readonly [string, string]>> = {
  en: (n) => [`in ${n}`, `of ${n}`],
  es: (n) => [`en ${n}`, `de ${n}`],
  de: (n) => [`in ${n}`, `von ${n}`],
  fr: (n) => [`en ${n}`, `de ${n}`],
  pt: (n) => [`em ${n}`, `de ${n}`],
  it: (n) => [`in ${n}`, `di ${n}`],
};

function buildExtra([iso2, iso3, slug, names]: ExtraCountryRow): Country {
  const nameOf = (l: LocaleCode): string => names[NAME_LOCALES.indexOf(l)];
  const phrases = COUNTRY_PHRASES[iso2];
  const latin = (l: LatinLocale): CountryForm => {
    const [inPhrase, ofPhrase] = phrases ? phrases[LATIN.indexOf(l)] : GENERIC[l](nameOf(l));
    return { name: nameOf(l), in: inPhrase, of: ofPhrase };
  };
  return {
    iso2,
    iso3,
    slug,
    forms: {
      en: latin("en"),
      es: latin("es"),
      de: latin("de"),
      fr: latin("fr"),
      pt: latin("pt"),
      it: latin("it"),
      ja: { name: nameOf("ja"), in: `${nameOf("ja")}で`, of: `${nameOf("ja")}の` },
      "zh-cn": { name: nameOf("zh-cn"), in: `在${nameOf("zh-cn")}`, of: `${nameOf("zh-cn")}的` },
    },
  };
}

/** The 196-country core set: 30 shared family entries + 166 site entries. */
export const SITE_COUNTRIES: readonly Country[] = [
  ...FAMILY_COUNTRIES,
  ...EXTRA_COUNTRY_ROWS.map(buildExtra),
];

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
