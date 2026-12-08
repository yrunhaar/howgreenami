import { describe, expect, it } from "vitest";
import { DATA_YEARS, withDataYears } from "@/lib/i18n/content/years";
import { METHODOLOGY } from "@/lib/i18n/content/methodology";
import { FAQ } from "@/lib/i18n/content/faq";
import { LOCALE_CODES } from "@family/i18n/locales";

describe("data years in prose", () => {
  it("fills placeholders deeply from provenance", () => {
    expect(withDataYears({ a: ["x {co2Year}", { b: "{desnzYear}/{popYear}" }] })).toEqual({
      a: [`x ${DATA_YEARS.co2Year}`, { b: `${DATA_YEARS.desnzYear}/${DATA_YEARS.popYear}` }],
    });
  });
  it("leaves no placeholder in any locale of methodology or FAQ", () => {
    for (const loc of LOCALE_CODES) {
      expect(JSON.stringify(METHODOLOGY[loc]), loc).not.toMatch(/\{(co2Year|popYear|desnzYear)\}/);
      expect(JSON.stringify(FAQ[loc]), loc).not.toMatch(/\{(co2Year|popYear|desnzYear)\}/);
    }
  });
  it("no longer hard-codes the stale 2022 data year", () => {
    expect(JSON.stringify(METHODOLOGY.en)).not.toContain("for 2022");
  });
});
