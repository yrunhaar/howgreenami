/** howgreenami insights: the shared engine plus this site's chrome, for every locale. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { loadInsights, parseInsight, type Insight } from "@family/insights/loader";
import { INSIGHT_LABELS } from "@family/insights/labels";
import type { InsightChrome } from "@family/insights/InsightArticle";
import { buildMetadata } from "@family/seo/metadata";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { INSIGHTS_HUB_ALL } from "@/lib/insights-hub";
import { insightLinkLabels } from "@/lib/insights-links";

export { INSIGHTS_HUB_ALL };
export const INSIGHTS_HUB = INSIGHTS_HUB_ALL.en;

/** "(accessed 8 Dec 2026)" and its es/it spellings, rewritten into the reader's language. */
const ACCESSED: Readonly<Record<LocaleCode, string>> = {
  en: "accessed 8 Dec 2026", de: "abgerufen am 8. Dez. 2026", es: "consultado el 8 dic 2026", fr: "consulté le 8 déc. 2026",
  "zh-cn": "访问日期：2026年12月8日", ja: "2026年12月8日閲覧", pt: "acedido em 8 dez. 2026", it: "consultato l'8 dic 2026",
};
const ACCESSED_RE = /\((?:accessed|consultado el|consultato l')\s?8 (?:Dec|dic) 2026\)/;

/** Fullwidth question marks end CJK FAQ questions; the engine only matches "?", so tag them for the parse and restore after. */
const FW = "";
const protectFaq = (raw: string): string => raw.replace(/^(\*\*[^\n]*?)？(\*\*)/gm, `$1${FW}?$2`);
const restore = (s: string): string => s.split(`${FW}?`).join("？");

/** Site-level fixes to a parsed post: bold markers out of In short (rendered as plain text), localized "accessed". */
function finish(p: Insight, locale: LocaleCode): Insight {
  return {
    ...p,
    inShort: p.inShort.replace(/\*\*/g, ""),
    faq: p.faq.map((f) => ({ q: restore(f.q), a: f.a })),
    sources: p.sources.map((s) => ({ ...s, text: s.text.replace(ACCESSED_RE, `(${ACCESSED[locale]})`) })),
  };
}

export function parseLocaleInsight(raw: string, locale: LocaleCode): Insight {
  return finish(parseInsight(protectFaq(raw), locale), locale);
}

const cache = new Map<LocaleCode, readonly Insight[]>();
export function insights(locale: LocaleCode = "en"): readonly Insight[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  let list: readonly Insight[];
  if (locale === "en") {
    list = loadInsights(process.cwd()).map((p) => finish(p, "en"));
  } else {
    const dir = join(process.cwd(), "content", "insights", locale);
    const drafts = process.env.GUIDES_DRAFTS === "1";
    list = !existsSync(dir) ? [] : readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
      const p = parseLocaleInsight(readFileSync(join(dir, f), "utf8"), locale);
      if (`${p.slug}.md` !== f) throw new Error(`insight ${locale}/${f}: slug "${p.slug}" must match the file name`);
      return p;
    }).filter((p) => drafts || !p.draft).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  }
  cache.set(locale, list);
  return list;
}

/** Locales with at least one post (English first). */
export const insightLocales = (): readonly LocaleCode[] => LOCALE_CODES.filter((l) => insights(l).length > 0);
/** Locales in which `slug` exists. */
export const insightSlugLocales = (slug: string): readonly LocaleCode[] => LOCALE_CODES.filter((l) => insights(l).some((p) => p.slug === slug));

export const insightChrome = (locale: LocaleCode = "en"): InsightChrome => ({
  siteUrl: SITE_URL, brand: SEO_META[locale].brand, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: INSIGHT_LABELS[locale],
});

export const LINK_LABELS = insightLinkLabels("en", () => []);
export const linkLabelsFor = (locale: LocaleCode): Readonly<Record<string, string>> =>
  insightLinkLabels(locale, () => insights(locale).map((p) => ({ slug: p.slug, title: p.title })));

export function insightMetadata(p: Insight, locale: LocaleCode = "en"): Metadata {
  const m = buildMetadata({
    siteUrl: SITE_URL, brand: SEO_META[locale].brand, locale, defaultPath: `/insights/${p.slug}`, title: p.title, description: p.description,
    ogImage: SITE_OG_IMAGE, locales: insightSlugLocales(p.slug),
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.reviewed ?? p.date } };
}

export function insightsHubMetadata(locale: LocaleCode = "en"): Metadata {
  const c = INSIGHTS_HUB_ALL[locale];
  return buildMetadata({
    siteUrl: SITE_URL, brand: SEO_META[locale].brand, locale, defaultPath: "/insights", title: c.title, description: c.description,
    ogImage: SITE_OG_IMAGE, locales: insightLocales(),
  });
}
