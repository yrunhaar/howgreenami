/** howgreenami guides: the shared engine plus this site's chrome, per locale. */
import { loadGuides, type Guide } from "@family/guides/loader";
import { GUIDE_LABELS, GUIDES_HUB } from "@family/guides/labels";
import type { GuideChrome } from "@family/guides/GuideArticle";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { buildMetadata } from "@family/seo/metadata";
import type { Metadata } from "next";

export { GUIDES_HUB };

const cache = new Map<LocaleCode, Guide[]>();
export function guides(locale: LocaleCode = "en"): readonly Guide[] {
  if (!cache.has(locale)) cache.set(locale, loadGuides(process.cwd(), undefined, locale));
  return cache.get(locale) ?? [];
}

export const BRAND = "How Green Am I?";

export function guideChrome(locale: LocaleCode = "en"): GuideChrome {
  return { siteUrl: SITE_URL, brand: BRAND, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: GUIDE_LABELS[locale] };
}

/** Locales that have a translation of this guide (hreflang must only list real pages). */
export function guideLocales(slug: string): LocaleCode[] {
  return LOCALE_CODES.filter((l) => guides(l).some((g) => g.slug === slug));
}

export function guideMetadata(g: Guide, locale: LocaleCode = "en"): Metadata {
  const m = buildMetadata({
    siteUrl: SITE_URL, brand: BRAND, locale, defaultPath: `/guides/${g.slug}`, title: g.seoTitle, description: g.description,
    ogImage: `/og/en/guides-${g.slug}.png`, locales: guideLocales(g.slug),
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: g.date, modifiedTime: g.reviewed } };
}

export function hubMetadata(locale: LocaleCode = "en"): Metadata {
  const c = GUIDES_HUB[locale];
  return buildMetadata({
    siteUrl: SITE_URL, brand: BRAND, locale, defaultPath: "/guides", title: c.title, description: c.description,
    ogImage: "/og/en/guides.png", locales: LOCALE_CODES.filter((l) => guides(l).length > 0),
  });
}
