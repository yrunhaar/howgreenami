/** Labels for the "keep exploring" links under an insight, per locale (English fallback for anything untranslated). */
import type { LocaleCode } from "@family/i18n/locales";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { titlesFor } from "@/lib/landings";
import { guides } from "@/lib/guides";
import { getCountryBySlug } from "@/site/countries";

const EN: Readonly<Record<string, string>> = {
  "/how-much-do-i-pollute": "How much do I pollute?", "/is-my-footprint-high": "Is my carbon footprint high?",
  "/insights/what-2-3-tonnes-looks-like": "What a 2.3-tonne year looks like", "/diet": "Diet", "/flights": "Flights", "/heating": "Heating",
  "/electric-cars": "Electric cars", "/transport": "Transport", "/compare": "Compare countries", "/methodology": "Methodology", "/data": "Data", "/changelog": "Changelog",
  "/china": "China", "/germany": "Germany", "/nigeria": "Nigeria", "/norway": "Norway", "/poland": "Poland", "/switzerland": "Switzerland",
  "/united-kingdom": "United Kingdom", "/united-states": "United States", "/guides/production-vs-consumption-emissions": "Guide: production vs consumption emissions",
  "howaffordable.org/insights/square-metres-per-salary": "howaffordable.org: square metres per salary", "howpoorami.org/insights": "howpoorami.org: insights",
  "howpoorami.org/insights/who-owns-what": "howpoorami.org: who owns what",
};

export function insightLinkLabels(locale: LocaleCode, posts: () => readonly { slug: string; title: string }[]): Readonly<Record<string, string>> {
  if (locale === "en") return EN;
  const seo = SEO_META[locale];
  const landings = titlesFor(locale);
  const out: Record<string, string> = { ...EN };
  for (const href of Object.keys(EN)) {
    const slug = href.slice(1);
    if (href.startsWith("/insights/")) {
      const post = posts().find((p) => p.slug === slug.slice("insights/".length));
      if (post) out[href] = post.title;
    } else if (href.startsWith("/guides/")) {
      const g = guides(locale).find((x) => x.slug === slug.slice("guides/".length));
      if (g) out[href] = g.title;
    } else if (slug in landings) out[href] = landings[slug];
    else if (slug in seo.sections) out[href] = seo.sections[slug as keyof typeof seo.sections][0];
    else {
      const c = getCountryBySlug(slug);
      if (c) out[href] = c.forms[locale].name;
    }
  }
  return out;
}
