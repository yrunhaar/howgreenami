import { describe, expect, it } from "vitest";
import { getDictionary, interpolate } from "@/lib/i18n";
import { COUNTRY_CALLOUTS } from "@/lib/i18n/content/country-callouts";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fillTemplate } from "@family/i18n/country-phrases";
import { getCountryByIso2 } from "@family/i18n/countries";

const EXPECTED = {
  de: { US: "den Vereinigten Staaten", NL: "den Niederlanden", GB: "Vereinigten Königreich", DE: "Deutschland", FR: "Frankreich" },
  fr: { US: "aux États-Unis", NL: "aux Pays-Bas", GB: "au Royaume-Uni", DE: "en Allemagne", FR: "en France" },
} as const;
type Iso = keyof (typeof EXPECTED)["de"];

describe.each(["de", "fr"] as const)("country phrases in %s templates", (locale) => {
  const t = getDictionary(locale);
  const render = (iso: Iso): string => {
    const name = getCountryByIso2(iso)?.forms[locale].name ?? iso;
    const vars = { country: name, other: name, dirtier: name, grid: "300", otherGrid: "400", ratio: "2", base: "1", baseYear: "1990", latest: "2", year: "2023", terr: "1", terrYear: "2022", cons: "2", consYear: "2022", peakYear: "2000", peakValue: "9", todayValue: "5", trend: "", worldStart: "1", worldEnd: "2", firstValue: "1", firstYear: "1990", lastYear: "2023", lastValue: "2", direction: "", magnitude: "1", percent: "10" };
    return [
      interpolate(t.country.headlineTemplate, vars),
      interpolate(t.country.historyHeading, vars),
      interpolate(t.country.calculatorHeadingTemplate, vars),
      interpolate(COUNTRY_CALLOUTS[locale].grid, vars),
      interpolate(COUNTRY_CALLOUTS[locale].since, vars),
      interpolate(COUNTRY_CALLOUTS[locale].imports, vars),
      fillTemplate(UI_COPY[locale].medianExplain, vars),
    ].join("\n");
  };

  it.each(Object.keys(EXPECTED[locale]) as Iso[])("renders %s with the right preposition form", (iso) => {
    const out = render(iso);
    expect(out).not.toMatch(/\{[@\w]/);
    expect(out).toContain(EXPECTED[locale][iso]);
    if (locale === "de" && iso === "US") expect(out).not.toMatch(/[Ii]n Vereinigte Staaten/);
    if (locale === "fr" && iso !== "DE" && iso !== "FR") expect(out).not.toMatch(/en (États-Unis|Pays-Bas|Royaume-Uni)/);
  });
});
