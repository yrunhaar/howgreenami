import type { Metadata } from "next";
import { buildMetadata } from "@family/seo/metadata";
import type { LocaleCode } from "@family/i18n/locales";
import { SITE_OG_IMAGE, SITE_URL } from "@/site.config";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { resolveLanding } from "@/lib/landings";

export function landingMetadata(slug: string, locale: LocaleCode): Metadata {
  const l = resolveLanding(slug, locale);
  return buildMetadata({
    siteUrl: SITE_URL, brand: SEO_META[locale].brand, locale, defaultPath: `/${slug}`, title: l.seoTitle, description: l.description, ogImage: SITE_OG_IMAGE,
  });
}
