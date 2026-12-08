/**
 * Generate src/generated/routes.json, the page manifest. Sitemaps, llms.txt,
 * OG rendering, IndexNow and family.json all read it; nothing else lists URLs.
 * Runs after data:generate (needs countries.json, catalog.json).
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { router, SECTIONS } from "@/site.config";
import { getCountryBySlug } from "@family/i18n/countries";
import { LOCALE_CODES } from "@family/i18n/locales";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { COUNTRIES, isCountryCode } from "@/data/carbon-data";
import { CATALOG } from "@/lib/catalog";
import { countryMetadata, sectionMetadata } from "@/lib/page-meta";
import { loadGuides } from "@family/guides/loader";
import { GUIDES_HUB } from "@/lib/guides-hub";
import { loadInsights, insightReviewed } from "@family/insights/loader";
import { LANDING_DEFS } from "@/lib/landings/defs";
import { resolveLanding } from "@/lib/landings";
import { INSIGHTS_HUB, insightLocales, insightSlugLocales } from "@/lib/insights";

const guidesHub = GUIDES_HUB.en;
import { lastmodOf } from "@family/seo/sitemap";
import { assess, type QualityModel } from "@family/seo/quality";
import { COUNTRY_TEMPLATE_WORDS } from "@family/seo/page-model";
import type { ManifestEntry } from "@family/seo/manifest";

/** Bump by hand when a template changes materially; never the build time. */
export const TEMPLATE_VERSION = "2026-12-08";

const updated = (ids: readonly string[]) => CATALOG.filter((c) => ids.includes(c.id)).map((c) => c.updatedAt);
const text = (v: unknown): string => (typeof v === "string" ? v : typeof v === "object" && v !== null && "absolute" in v ? String((v as { absolute: unknown }).absolute) : "");
const finite = (n: number | null | undefined): n is number => typeof n === "number" && Number.isFinite(n);

const entries: ManifestEntry[] = [];
const CORE_DATASETS = ["owid-co2", "ember-grid"];

entries.push({
  key: "home", kind: "core", path: "/", locales: LOCALE_CODES, indexable: true, lastmod: lastmodOf(updated(CORE_DATASETS), TEMPLATE_VERSION),
  og: "own", title: "How Green Am I?", description: "Estimate your personal carbon footprint and compare it with your country and the Paris-aligned target.",
  datasets: CORE_DATASETS, facts: 0, words: 0, links: 0,
});

for (const section of SECTIONS) {
  const md = sectionMetadata("en", section);
  const isData = section === "data" || section === "changelog";
  entries.push({
    key: section, kind: section === "data" ? "data" : section === "changelog" ? "changelog" : "core", path: `/${section}`,
    locales: LOCALE_CODES, indexable: true,
    lastmod: lastmodOf(isData || section === "methodology" ? CATALOG.map((c) => c.updatedAt) : [], TEMPLATE_VERSION),
    og: section === "data" ? "own" : "home",
    title: isData ? DATA_PAGES.en[section].title : text(md.title) || section,
    description: isData ? DATA_PAGES.en[section].description : String(md.description ?? ""), datasets: [], facts: 0, words: 0, links: 0,
  });
}

let thin = 0;
for (const slug of router.config.countrySlugs) {
  const country = getCountryBySlug(slug);
  const d = country && isCountryCode(country.iso2) ? COUNTRIES[country.iso2] : undefined;
  if (!country || !d) throw new Error(`routes: ${slug} has no dataset row`);
  const facts = [d.population, d.perCapitaCO2, d.totalMtCO2, d.gridIntensityGCO2PerKWh, d.consumptionCO2PerCapita, d.ghgPerCapita].filter(finite).length + Math.min(d.history.length, 10);
  const model: QualityModel = {
    facts, series: d.history.length >= 5 ? 1 : 0, hasComparison: d.history.length >= 5, sources: 2, links: 5,
    words: COUNTRY_TEMPLATE_WORDS, nullHeadline: !finite(d.perCapitaCO2), tier: "core",
  };
  const q = assess(model);
  if (!q.indexable) thin++;
  if (!q.emit) continue;
  const md = countryMetadata("en", slug);
  entries.push({
    key: slug, kind: "country", path: `/${slug}`, locales: LOCALE_CODES, indexable: q.indexable, lastmod: lastmodOf(updated(CORE_DATASETS), TEMPLATE_VERSION),
    og: "own", title: text(md.title) || slug, description: String(md.description ?? ""), datasets: CORE_DATASETS,
    facts, words: COUNTRY_TEMPLATE_WORDS, links: 5,
  });
}

const all = loadGuides();
const localesWith = (slug?: string): typeof LOCALE_CODES[number][] =>
  LOCALE_CODES.filter((l) => l === "en" || loadGuides(process.cwd(), undefined, l).some((g) => slug === undefined || g.slug === slug));
if (all.length > 0) {
  entries.push({
    key: "guides", kind: "guides-hub", path: "/guides", locales: localesWith(), indexable: true,
    lastmod: all.map((g) => g.reviewed).sort().at(-1) ?? TEMPLATE_VERSION, og: "own", title: guidesHub.title, description: guidesHub.description,
    datasets: [], facts: 0, words: 0, links: 0,
  });
  for (const g of all) {
    entries.push({
      key: `guides-${g.slug}`, kind: "guide", path: `/guides/${g.slug}`, locales: localesWith(g.slug), indexable: true, lastmod: g.reviewed, og: "own",
      title: g.title, description: g.description, datasets: [], facts: 0, words: 0, links: g.related.length,
    });
  }
}

const insightPosts = loadInsights(process.cwd());
if (insightPosts.length > 0) {
  entries.push({
    key: "insights", kind: "insights-hub", path: "/insights", locales: insightLocales(), indexable: true,
    lastmod: insightPosts.map(insightReviewed).sort().at(-1) ?? TEMPLATE_VERSION, og: "home", title: "Insights", description: INSIGHTS_HUB.description,
    datasets: [], facts: 0, words: 0, links: insightPosts.length,
  });
  for (const p of insightPosts) {
    entries.push({
      key: `insights-${p.slug}`, kind: "insight", path: `/insights/${p.slug}`, locales: insightSlugLocales(p.slug), indexable: true, lastmod: insightReviewed(p), og: "home",
      title: p.title, description: p.description, datasets: [], facts: 3, words: p.body.split(/\s+/).length, links: p.links.length,
    });
  }
}
for (const def of LANDING_DEFS) {
  const l = resolveLanding(def.slug, "en");
  entries.push({
    key: def.slug, kind: "landing", path: `/${def.slug}`, locales: LOCALE_CODES, indexable: true, lastmod: def.updated, og: "own",
    title: l.title, description: l.description, datasets: CORE_DATASETS, facts: 3, words: l.words, links: l.related.length,
  });
}

writeFileSync(join(process.cwd(), "src/generated/routes.json"), JSON.stringify(entries));
console.log(`routes: ${entries.length} entries (${entries.filter((e) => e.kind === "country").length} countries, ${thin} noindex)`);
