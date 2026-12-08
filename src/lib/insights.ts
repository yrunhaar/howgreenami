/** howgreenami insights: the shared engine plus this site's chrome (English only for now). */
import type { Metadata } from "next";
import { loadInsights, type Insight } from "@family/insights/loader";
import { INSIGHT_LABELS } from "@family/insights/labels";
import type { InsightChrome } from "@family/insights/InsightArticle";
import { buildMetadata } from "@family/seo/metadata";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { SEO_META } from "@/lib/i18n/seo-meta";

let cache: readonly Insight[] | undefined;
export function insights(): readonly Insight[] {
  cache ??= loadInsights(process.cwd());
  return cache;
}

export const INSIGHTS_HUB = {
  title: "Insights: your footprint, in context",
  description: "Data-driven reads on carbon footprints: grids, diets, flights and who emits what, built on open data with the source and year for every number.",
  intro: "Short, sourced reads on carbon footprints. Every figure is bound to the data on this site, labelled with its year and linked to its source.",
} as const;

const brand = SEO_META.en.brand;
export const insightChrome: InsightChrome = { siteUrl: SITE_URL, brand, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: INSIGHT_LABELS.en };

export const LINK_LABELS: Readonly<Record<string, string>> = {
  "/how-much-do-i-pollute": "How much do I pollute?", "/is-my-footprint-high": "Is my carbon footprint high?",
  "/insights/what-2-3-tonnes-looks-like": "What a 2.3-tonne year looks like", "/diet": "Diet", "/flights": "Flights", "/heating": "Heating",
  "/electric-cars": "Electric cars", "/transport": "Transport", "/compare": "Compare countries", "/methodology": "Methodology", "/data": "Data", "/changelog": "Changelog",
  "/china": "China", "/germany": "Germany", "/nigeria": "Nigeria", "/norway": "Norway", "/poland": "Poland", "/switzerland": "Switzerland",
  "/united-kingdom": "United Kingdom", "/united-states": "United States", "/guides/production-vs-consumption-emissions": "Guide: production vs consumption emissions",
  "howaffordable.org/insights/square-metres-per-salary": "howaffordable.org: square metres per salary", "howpoorami.org/insights": "howpoorami.org: insights",
  "howpoorami.org/insights/who-owns-what": "howpoorami.org: who owns what",
};

export function insightMetadata(p: Insight): Metadata {
  const m = buildMetadata({ siteUrl: SITE_URL, brand, locale: "en", defaultPath: `/insights/${p.slug}`, title: p.title, description: p.description, ogImage: SITE_OG_IMAGE, locales: ["en"] });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.reviewed ?? p.date } };
}

export function insightsHubMetadata(): Metadata {
  return buildMetadata({ siteUrl: SITE_URL, brand, locale: "en", defaultPath: "/insights", title: INSIGHTS_HUB.title, description: INSIGHTS_HUB.description, ogImage: SITE_OG_IMAGE, locales: ["en"] });
}
