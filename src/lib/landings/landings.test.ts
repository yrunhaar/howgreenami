import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { getCountryBySlug } from "@/site/countries";
import { LANDING_DEFS } from "./defs";
import { resolveLanding } from "./index";
import { ABOUT, publisherFor } from "@/lib/about";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { loadInsights } from "@family/insights/loader";
import { QUOTES } from "@/lib/quotes";

const PLACEHOLDER = /\{[a-zA-Z]+\}|\{\{/;

describe("intent landings", () => {
  it("has at least 10 landings", () => expect(LANDING_DEFS.length).toBeGreaterThanOrEqual(10));
  for (const locale of LOCALE_CODES) {
    for (const def of LANDING_DEFS) {
      it(`${def.slug} [${locale}] is complete and thin-gate safe`, () => {
        const l = resolveLanding(def.slug, locale);
        const text = [l.title, l.seoTitle, l.description, l.answer, ...l.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...l.faq.flatMap((f) => [f.question, f.answer])].join(" ");
        expect(text).not.toMatch(PLACEHOLDER);
        expect(l.faq.length).toBeGreaterThanOrEqual(5);
        expect(l.sections.some((s) => s.table)).toBe(true);
        expect(l.words).toBeGreaterThanOrEqual(200);
        expect(l.related.length).toBeGreaterThanOrEqual(6);
        expect(l.description.length).toBeLessThanOrEqual(locale === "zh-cn" || locale === "ja" ? 170 : 260);
      });
    }
  }
  it("related internal links point at real pages", () => {
    const slugs = new Set(LANDING_DEFS.map((d) => d.slug));
    const sections = new Set(["compare", "flights", "diet", "electric-cars", "map", "heating", "transport", "report", "about", "faq", "methodology"]);
    for (const d of LANDING_DEFS) {
      for (const href of d.related) {
        const s = href.slice(1);
        const ok = href === "/guides" || href.startsWith("/insights/") || slugs.has(s) || sections.has(s) || Boolean(getCountryBySlug(s));
        expect(ok, `${d.slug} -> ${href}`).toBe(true);
      }
    }
  });
});

describe("home, about, quotes, insights", () => {
  it("home copy and about cover all locales without placeholders", () => {
    for (const l of LOCALE_CODES) {
      const h = HOME_COPY[l];
      expect(JSON.stringify(h).replace(/\{(year|world|below|total|paris)\}/g, "")).not.toMatch(/\{\w+\}/);
      const a = ABOUT[l];
      expect(a.sections.length).toBeGreaterThanOrEqual(9);
      const txt = JSON.stringify(a).replace(/\{(publisher|repo|year|url)\}/g, "");
      expect(txt).not.toMatch(/\{\{|\{\w+\}/);
      expect(publisherFor(l).length).toBeGreaterThan(5);
    }
  });
  it("quotes are verbatim PASS texts", () => {
    expect(QUOTES.guterres.text).toBe("the era of global boiling has arrived");
    expect(QUOTES.unequivocal.text.startsWith("Human activities, principally")).toBe(true);
  });
  it("loads all insight posts", () => {
    const posts = loadInsights(process.cwd());
    expect(posts.length).toBe(8);
    for (const p of posts) expect(p.faq.length).toBeGreaterThan(0);
  });
});
