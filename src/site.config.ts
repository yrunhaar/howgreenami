/**
 * Site-level configuration for howgreenami. The only place that knows which
 * countries are published; everything else asks the router.
 */
import type { Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";
import { SITE_COUNTRIES } from "@/site/countries";

export const SITE_URL = "https://howgreenami.org";
export const SITE_NAME = "How Green Am I?";
export const SITE_OG_IMAGE = "/og/en/home.png";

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
  "data",
  "changelog",
] as const;

export type Section = (typeof SECTIONS)[number];
/** Sections with hand-written page content (data and changelog are generated). */
export type ContentSection = Exclude<Section, "data" | "changelog">;

/** howgreenami has no `/{section}/{country}` pages. */
export const NESTED_COUNTRY_SECTIONS: readonly string[] = [];

/** Which countries get pages: those with a complete sourced dataset (`SITE_COUNTRIES`). */
export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () => SITE_COUNTRIES;

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();

/** Publisher text shown on About and in citations. The single place to change it; no placeholder may ship. */
export const publisher = "an independent, non-commercial project";
export const REPO_URL = "https://github.com/yrunhaar/howgreenami";
