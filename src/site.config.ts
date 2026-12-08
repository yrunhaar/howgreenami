/**
 * Site-level configuration for howgreenami. The only place that knows which
 * countries are published; everything else asks the router.
 */
import { COUNTRIES as DATASET } from "@/data/carbon-data";
import type { Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";
import { SITE_COUNTRIES } from "@/site/countries";

export const SITE_URL = "https://howgreenami.org";
export const SITE_NAME = "How Green Am I?";
export const SITE_OG_IMAGE = "/opengraph-image";

/** Top-level static pages (each has an English and a localized version). */
export const SECTIONS = [
  "compare",
  "flights",
  "diet",
  "electric-cars",
  "map",
  "heating",
  "transport",
  "report",
  "about",
  "faq",
  "methodology",
] as const;

export type Section = (typeof SECTIONS)[number];

/** howgreenami has no `/{section}/{country}` pages. */
export const NESTED_COUNTRY_SECTIONS: readonly string[] = [];

/**
 * Which countries get pages. Today: every country in the bundled dataset.
 * WP G2 swaps this for the 196 countries with sourced data in the registry
 * (`SITE_COUNTRIES`); nothing else needs to change.
 */
export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () =>
  SITE_COUNTRIES.filter((c) => c.iso2 in DATASET);

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();
