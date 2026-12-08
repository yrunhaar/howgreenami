import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { insights, insightLocales, linkLabelsFor } from "@/lib/insights";

const TRANSLATED = LOCALE_CODES.filter((l) => l !== "en");
const english = insights("en");

describe("translated insights", () => {
  it("has 8 English posts and 7 x 8 translations (56 files)", () => {
    expect(english).toHaveLength(8);
    expect(TRANSLATED.flatMap((l) => insights(l))).toHaveLength(56);
    expect(insightLocales()).toEqual(LOCALE_CODES);
  });

  for (const locale of TRANSLATED) {
    it(`${locale}: every post parses, has a FAQ, keeps the English sources and has no bold markers in In short`, () => {
      const posts = insights(locale);
      expect(posts.map((p) => p.slug).sort()).toEqual(english.map((p) => p.slug).sort());
      for (const p of posts) {
        const en = english.find((e) => e.slug === p.slug);
        expect(p.faq.length, `${locale}/${p.slug} FAQ`).toBeGreaterThan(0);
        expect(p.sources.length, `${locale}/${p.slug} sources`).toBe(en?.sources.length);
        expect(p.sources.map((s) => s.url)).toEqual(en?.sources.map((s) => s.url));
        expect(p.inShort).not.toContain("**");
        expect(p.sources.some((s) => /\(accessed/.test(s.text))).toBe(false);
      }
    });

    it(`${locale}: link labels are resolved`, () => {
      expect(linkLabelsFor(locale)["/diet"]).toBeTruthy();
    });
  }
});
