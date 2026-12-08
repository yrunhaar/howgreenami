/**
 * howgreenami page metadata: picks the localized strings and hands them to
 * the family builder, which owns brand, canonical and hreflang.
 */
import type { Metadata } from "next";
import { COUNTRIES, GLOBAL_ANCHORS } from "@/data/carbon-data";
import { getDictionary, interpolate } from "@/lib/i18n";
import { SEO_META } from "@/lib/i18n/seo-meta";
import type { LocaleCode } from "@family/i18n/locales";
import { buildMetadata } from "@family/seo/metadata";
import { getCountryBySlug } from "@/site/countries";
import { SITE_OG_IMAGE, SITE_URL, SECTIONS, type ContentSection, type Section } from "@/site.config";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { resolveCountryCode } from "@/lib/seo";

const isSection = (s: string): s is Section => (SECTIONS as readonly string[]).includes(s);

function common(locale: LocaleCode, defaultPath: string) {
  return {
    siteUrl: SITE_URL,
    brand: SEO_META[locale].brand,
    locale,
    defaultPath,
    ogImage: `/og/${locale}/home.png`,
  };
}

export function homeMetadata(locale: LocaleCode): Metadata {
  const { meta } = getDictionary(locale);
  return buildMetadata({
    ...common(locale, "/"),
    title: SEO_META[locale].homeTitle,
    description: meta.homeDescription,
    ogTitle: meta.homeOgTitle,
    ogDescription: meta.homeOgDescription,
  });
}

export function sectionMetadata(locale: LocaleCode, section: string): Metadata {
  if (!isSection(section)) return {};
  if (section === "data" || section === "changelog") {
    const c = DATA_PAGES[locale][section];
    const base = common(locale, `/${section}`);
    return buildMetadata({ ...base, title: c.title, description: c.description, ogImage: `/og/${locale}/${section === "data" ? "data" : "home"}.png` });
  }
  const [title, description] = SEO_META[locale].sections[section as ContentSection];
  return buildMetadata({ ...common(locale, `/${section}`), title, description });
}

export function countryMetadata(locale: LocaleCode, countrySlug: string): Metadata {
  const country = getCountryBySlug(countrySlug);
  const code = resolveCountryCode(countrySlug);
  if (!country || !code) return {};
  const form = country.forms[locale];
  const value = COUNTRIES[code].perCapitaCO2;
  const vars = {
    country: form.name,
    inCountry: form.in,
    value,
    ratio: (value / GLOBAL_ANCHORS.worldAverage).toFixed(1),
  };
  const strings = SEO_META[locale];
  return buildMetadata({
    ...common(locale, `/${countrySlug}`),
    ogImage: `/og/${locale}/${countrySlug}.png`,
    title: interpolate(country.grammar === "neutral" ? strings.countryTitleNeutral : strings.countryTitle, vars),
    description: interpolate(strings.countryDescription, vars),
  });
}
