import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { legacyIso2ToSlug } from "@/lib/legacy-countries";
import { buildRedirects, legacyToNew, renderRedirectsFile, toPathname } from "@family/seo/redirects";
import { COUNTRIES as DATASET } from "@/data/carbon-data";
import { resolveCountryCode } from "@/lib/seo";
import { countryMetadata, homeMetadata, sectionMetadata } from "@/lib/page-meta";
import { createSiteRouter, router } from "@/site.config";
import { SITE_COUNTRIES, countrySlug, getCountryByIso2, getCountryBySlug, localizedCountryName } from "@/site/countries";

const root = resolve(__dirname, "../..");
const legacy = readFileSync(resolve(root, "data/legacy-urls.txt"), "utf8").split("\n").filter(Boolean);
const iso2ToSlug = legacyIso2ToSlug(legacy);
const ctx = { router, iso2ToSlug };
const existing = new Set(router.routes().map((r) => r.url));
const published = SITE_COUNTRIES;

describe("country list", () => {
  it("has the 196 sourced countries with unique slugs and codes", () => {
    expect(SITE_COUNTRIES).toHaveLength(196);
    expect(new Set(SITE_COUNTRIES.map((c) => c.slug)).size).toBe(196);
    expect(new Set(SITE_COUNTRIES.map((c) => c.iso2)).size).toBe(196);
    for (const c of SITE_COUNTRIES) {
      expect(c.slug, c.iso2).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      for (const loc of LOCALE_CODES) expect(c.forms[loc].name.length, `${c.iso2} ${loc}`).toBeGreaterThan(0);
    }
  });

  it("publishes exactly the countries in the generated dataset", () => {
    expect(published).toHaveLength(Object.keys(DATASET).length);
    expect(router.config.countrySlugs).toHaveLength(published.length);
  });

  it("localizes names with a fallback", () => {
    expect(localizedCountryName("DE", "fr", "x")).toBe("Allemagne");
    expect(localizedCountryName("ZZ", "fr", "Fallback")).toBe("Fallback");
  });
});

describe("slug <-> ISO mapping", () => {
  it("round-trips every published country", () => {
    for (const c of published) {
      expect(countrySlug(c.iso2)).toBe(c.slug);
      expect(resolveCountryCode(c.slug)).toBe(c.iso2);
      expect(getCountryBySlug(c.slug)?.iso2).toBe(c.iso2);
      expect(getCountryByIso2(c.iso2.toLowerCase())?.slug).toBe(c.slug);
    }
  });

  it("maps the colliding ISO codes to names, not locale codes", () => {
    expect(countrySlug("DE")).toBe("germany");
    expect(countrySlug("ES")).toBe("spain");
    expect(countrySlug("US")).toBe("united-states");
    expect(resolveCountryCode("us")).toBeNull();
  });

  it("serves English and every localized variant of every country and section", () => {
    for (const slug of [...router.config.countrySlugs, ...router.config.sections]) {
      for (const loc of LOCALE_CODES) {
        const url = loc === "en" ? `/${slug}` : `/${loc}/${slug}`;
        expect(existing.has(url), url).toBe(true);
      }
    }
    expect(existing.has("/de/de")).toBe(false);
    expect(existing.has("/de")).toBe(true);
  });

  it("is pluggable: a smaller source shrinks the route list", () => {
    const small = createSiteRouter(() => SITE_COUNTRIES.filter((c) => c.iso2 === "DE"));
    expect(small.config.countrySlugs).toEqual(["germany"]);
    expect(small.resolve(["us"])).toBeNull();
    expect(small.resolve(["united-states"])).toBeNull();
  });

  it("can publish all 196 countries without slug or locale clashes", () => {
    expect(() => createSiteRouter(() => SITE_COUNTRIES)).not.toThrow();
  });
});

describe("legacy redirect map", () => {
  it("sends every legacy URL to an existing page, or leaves it 404 on purpose", () => {
    for (const u of legacy) {
      const out = legacyToNew(toPathname(u), ctx);
      if (out.kind === "redirect") expect(existing.has(out.to), `${u} -> ${out.to}`).toBe(true);
      else expect(out.kind === "same" && existing.has(toPathname(u)), `${u}: ${out.kind}`).toBe(true);
    }
  });

  it("covers the required examples", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines).toContain("/en/de /germany 301");
    expect(lines).toContain("/us /united-states 301");
    expect(lines).toContain("/fr/us /fr/united-states 301");
    expect(lines).toContain("/de/de /de/germany 301");
  });

  it("never redirects a locale home or an existing page", () => {
    const sources = buildRedirects(legacy, ctx).lines.map((l) => l.split(" ")[0]);
    for (const loc of LOCALE_CODES.filter((l) => l !== "en")) expect(sources).not.toContain(`/${loc}`);
    for (const s of sources) expect(existing.has(s), s).toBe(false);
  });

  it("stays within the Workers limits and has no dynamic rules", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines.length).toBeLessThanOrEqual(2000);
    expect(lines.filter((l) => /[:*]/.test(l))).toHaveLength(0);
  });

  it("does not redirect a removed country", () => {
    const fewer = { router: createSiteRouter(() => published.filter((c) => c.iso2 !== "AU")), iso2ToSlug };
    const build = buildRedirects(legacy, fewer);
    expect(build.lines.some((l) => l.includes("australia"))).toBe(false);
    expect(build.gone).toEqual(expect.arrayContaining(["/au", "/de/au"]));
    expect(legacyToNew("/au", fewer)).toEqual({ kind: "gone" });
  });

  it("matches the committed public/_redirects", () => {
    const committed = readFileSync(resolve(root, "public/_redirects"), "utf8");
    expect(committed).toBe(renderRedirectsFile(buildRedirects(legacy, ctx)));
  });
});

describe("page metadata", () => {
  const title = (m: ReturnType<typeof homeMetadata>) => (m.title as { absolute: string }).absolute;

  it("localizes the country title with the in-country phrase", () => {
    expect(title(countryMetadata("fr", "united-states"))).toContain("aux États-Unis");
    expect(title(countryMetadata("de", "germany"))).toContain("in Deutschland");
    expect(title(countryMetadata("en", "united-states"))).toContain("in the United States");
    expect(title(countryMetadata("ja", "germany"))).toContain("ドイツで");
  });

  it("uses a grammar-free title for countries without curated in/of phrases", () => {
    const t = title(countryMetadata("de", "turkey"));
    expect(t).toContain("Türkei");
    expect(t).not.toContain("in Türkei");
    expect(title(countryMetadata("en", "kenya"))).toContain("Carbon footprint · Kenya");
  });

  it("localizes titles and descriptions for every locale", () => {
    const en = sectionMetadata("en", "faq");
    for (const loc of LOCALE_CODES.filter((l) => l !== "en")) {
      expect(sectionMetadata(loc, "faq").description).not.toBe(en.description);
      expect(countryMetadata(loc, "germany").description).not.toBe(countryMetadata("en", "germany").description);
    }
  });

  it("carries the brand exactly once on every page", () => {
    for (const loc of LOCALE_CODES) {
      const brand = (homeMetadata(loc).openGraph as { siteName: string }).siteName;
      const stem = brand.replace(/[\s?？]+$/u, "").toLowerCase();
      const titles = [
        title(homeMetadata(loc)),
        title(countryMetadata(loc, "germany")),
        ...router.config.sections.map((s) => title(sectionMetadata(loc, s))),
      ];
      for (const t of titles) expect(t.toLowerCase().split(stem).length - 1, `${loc}: ${t}`).toBe(1);
    }
  });

  it("emits 8 hreflang entries plus x-default on country pages", () => {
    const langs = countryMetadata("es", "germany").alternates?.languages as Record<string, string>;
    expect(Object.keys(langs)).toHaveLength(9);
    expect(langs["x-default"]).toBe("https://howgreenami.org/germany");
    expect(langs.de).toBe("https://howgreenami.org/de/germany");
    expect(countryMetadata("es", "germany").alternates?.canonical).toBe("https://howgreenami.org/es/germany");
  });
});
