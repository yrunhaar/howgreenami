/**
 * After `next build` (static export in out/): write sitemaps, robots.txt, llms.txt,
 * family.json, data/status.json, changelog feed and the per-page OG PNGs.
 * Everything is derived from src/generated/routes.json.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/site.config";
import { SITES } from "@family/sites";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { getCountryBySlug } from "@family/i18n/countries";
import { COUNTRIES, isCountryCode } from "@/data/carbon-data";
import { getDictionary } from "@/lib/i18n";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { fmtNumber } from "@family/lib/format";
import { CATALOG, CHANGELOG } from "@/lib/catalog";
import { buildSitemapIndex, buildSitemaps } from "@family/seo/sitemap";
import { buildRobots } from "@family/seo/robots";
import { buildLlmsFull, buildLlmsTxt } from "@family/seo/llms";
import { buildStatus } from "@family/seo/catalog";
import { renderOgPng } from "@family/og/render";
import { resolveLanding } from "@/lib/landings";
import type { ManifestEntry } from "@family/seo/manifest";

const root = process.cwd();
const out = join(root, "out");
const entries = JSON.parse(readFileSync(join(root, "src/generated/routes.json"), "utf8")) as ManifestEntry[];
const write = (rel: string, data: string | Buffer) => {
  const p = join(out, rel);
  mkdirSync(join(p, ".."), { recursive: true });
  writeFileSync(p, data);
};
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const site = SITES.howgreenami;

// Sitemaps (index + per kind/locale), robots, llms.
rmSync(join(out, "sitemaps"), { recursive: true, force: true });
const files = buildSitemaps(SITE_URL, entries);
for (const f of files) write(`sitemaps/${f.name}`, f.xml);
write("sitemap.xml", buildSitemapIndex(SITE_URL, files));
write("robots.txt", buildRobots(SITE_URL));
const llmsInput = { name: site.brand, siteUrl: SITE_URL, summary: "Estimate your personal carbon footprint and compare it with your country and the Paris-aligned target, using open data (Global Carbon Project, Ember, UK DESNZ) with sources and years on every figure.", entries };
write("llms.txt", buildLlmsTxt(llmsInput));
write("llms-full.txt", buildLlmsFull(llmsInput, [
  { heading: "Sources", text: CATALOG.map((c) => `- ${c.citation} (${c.licence}; latest year ${c.latestYear}; updated ${c.updatedAt})`).join("\n") },
]));

// Machine-readable index for the sister sites and verify-deploy.
const countries = entries.filter((e) => e.kind === "country" && e.indexable).flatMap((e) => {
  const c = getCountryBySlug(e.key);
  const d = c && isCountryCode(c.iso2) ? COUNTRIES[c.iso2] : undefined;
  if (!c || !d) return [];
  return [{ iso2: c.iso2, slug: c.slug, locales: e.locales, headline: { label: "CO2 emissions per person", value: d.perCapitaCO2, unit: "tCO2", year: d.co2Year } }];
});
write("family.json", JSON.stringify({ site: site.id, domain: site.domain, countries }));
write("data/status.json", JSON.stringify(buildStatus(CATALOG)));

// Changelog RSS.
const items = CHANGELOG.flatMap((mo) => mo.entries).map((e) => {
  const t = CATALOG.find((c) => c.id === e.dataset)?.title ?? e.dataset;
  return `<item><title>${esc(`${t}: ${e.kind} ${e.vintage_to}`)}</title><link>${SITE_URL}/data#${e.dataset}</link><guid isPermaLink="false">${esc(`${e.dataset}-${e.date}-${e.vintage_to}`)}</guid><pubDate>${new Date(`${e.date}T00:00:00Z`).toUTCString()}</pubDate></item>`;
}).join("");
write("changelog/feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(DATA_PAGES.en.changelog.h1)}</title><link>${SITE_URL}/changelog</link><description>${esc(DATA_PAGES.en.changelog.description)}</description>${items}</channel></rss>\n`);

// OG images: English only (the card font has no CJK glyphs); every locale points at /og/en/.
async function renderOg(): Promise<number> {
  let n = 0;
  for (const e of entries.filter((x) => x.og === "own")) {
    // Guide cards stay English (translated guides point at /og/en/ and the title text is English).
    const ogLocales = e.kind === "guide" || e.kind === "guides-hub" || e.kind === "insight" || e.kind === "insights-hub" ? e.locales.filter((l) => l === "en") : e.locales;
    for (const locale of ogLocales) {
      const dict = getDictionary(locale);
      const brand = SEO_META[locale].brand;
      let title = e.title.replace(/\s*\|.*$/, "").replace(/\.\s*How Green Am I\?$/i, "");
      let sentence = e.description;
      let number: string | undefined;
      let source = `Our World in Data \u00b7 ${site.domain}`;
      if (e.key === "home") {
        title = dict.meta.homeOgTitle;
        sentence = dict.meta.homeOgDescription;
      } else if (e.kind === "landing") {
        // Landings are translated: one card per locale (CJK falls back to the Noto subset faces).
        // The card fonts lack U+2082 (CO₂ renders as "CO "); satori does not break CJK lines without
        // spaces, so give it zero-width break opportunities between CJK characters.
        const l = resolveLanding(e.key, locale);
        const plain = (s: string) => s.replace(/\u2082/g, "2");
        const cjk = locale === "ja" || locale === "zh-cn";
        title = cjk ? [...plain(l.title)].join("\u200b") : plain(l.title);
        sentence = cjk ? [...plain(l.description)].join("\u200b") : plain(l.description);
      } else if (e.kind === "data" || e.kind === "changelog") {
        const c = DATA_PAGES[locale][e.kind];
        title = c.h1;
        sentence = c.description;
      } else if (e.kind === "country") {
        const c = getCountryBySlug(e.key);
        const d = c && isCountryCode(c.iso2) ? COUNTRIES[c.iso2] : undefined;
        if (c) title = c.forms[locale].name;
        if (d) {
          number = `${fmtNumber(locale, d.perCapitaCO2, 1)} tCO2`;
          sentence = `${dict.country.statPerCapitaLabel} \u00b7 ${fmtNumber(locale, d.gridIntensityGCO2PerKWh)} g/kWh`;
          source = `Our World in Data \u00b7 ${d.co2Year}`;
        }
      }
      const max = locale === "ja" || locale === "zh-cn" ? 60 : 120;
      if ([...sentence].length > max) sentence = `${[...sentence].slice(0, max - 1).join("").trimEnd()}\u2026`;
      write(`og/${locale}/${e.key}.png`, await renderOgPng({ locale, brand, domain: site.domain, title, number, sentence, source, accent: "#227358" }));
      n++;
    }
  }
  return n;
}

renderOg().then((n) => {
  console.log(`postbuild: ${files.length} sitemaps (${files.reduce((a, f) => a + f.urls, 0)} urls), ${countries.length} family countries, ${n} og images`);
});
