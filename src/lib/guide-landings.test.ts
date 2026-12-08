import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { LANDING_SLUGS } from "@/lib/landings";
import { guides } from "@/lib/guides";
import { GUIDE_LANDINGS, landingsForGuide } from "./guide-landings";

describe("guide → landing links", () => {
  it("covers every English guide with at least two existing landings", () => {
    for (const g of guides("en")) {
      const slugs = GUIDE_LANDINGS[g.slug] ?? [];
      expect(slugs.length, g.slug).toBeGreaterThanOrEqual(2);
      for (const s of slugs) expect(LANDING_SLUGS, `${g.slug} -> ${s}`).toContain(s);
    }
  });
  it("titles links in every locale and ignores unknown guides", () => {
    for (const l of LOCALE_CODES) {
      for (const link of landingsForGuide("co2-vs-co2e", l)) expect(link.title.length).toBeGreaterThan(3);
    }
    expect(landingsForGuide("nope", "en")).toEqual([]);
  });
});
