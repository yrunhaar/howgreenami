"use client";

import provenance from "@/generated/provenance.json";
import { COUNTRIES, getCountry, type CountryData } from "@/data/carbon-data";
import { DataCallout } from "@family/ui/PullQuote";
import { SourceBadge } from "@family/ui/SourceBadge";
import { fmtNumber } from "@family/lib/format";
import { citationFor } from "@/lib/citation";
import { provenanceLabel } from "@/lib/i18n/provenance-labels";
import { interpolate } from "@/lib/i18n";
import { COUNTRY_CALLOUTS } from "@/lib/i18n/content/country-callouts";
import { gridContrast, hasImportGap, ratioDigits, since1990 } from "@/lib/country-callouts";
import { localizedCountryName } from "@/site/countries";
import { useDictionary, useLanguage } from "./LanguageProvider";

type DatasetKey = "owid-co2" | "ember-grid" | "owid-consumption";
export type CalloutKind = "grid" | "since" | "imports";

interface CountryCalloutProps {
  readonly country: CountryData;
  readonly kind: CalloutKind;
}

/** One copy-deck data callout (#6 grid contrast, #7 since 1990, #8 import gap); renders nothing when the data does not support it. */
export default function CountryCallout({ country, kind }: CountryCalloutProps) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const copy = COUNTRY_CALLOUTS[locale];
  const name = (code: string): string => localizedCountryName(code, locale, COUNTRIES[code]?.name ?? code);
  const badge = (key: DatasetKey, year: number) => (
    <SourceBadge
      source={provenanceLabel(locale, key) ?? provenance[key].label}
      year={year}
      updated={provenance[key].updated}
      href={provenance[key].url}
      labels={{ source: t.country.sourceLabel, updated: t.country.updatedLabel }}
      citation={citationFor(key, locale)}
      locale={locale}
    />
  );
  const wrap = (figure: string, text: string, key: DatasetKey, year: number) => (
    <div className="container-page mx-auto max-w-3xl">
      <DataCallout figure={figure} badge={badge(key, year)}>{text}</DataCallout>
    </div>
  );

  if (kind === "grid") {
    const c = gridContrast(country, getCountry);
    const other = c ? COUNTRIES[c.other] : undefined;
    if (!c || !other) return null;
    const ratio = fmtNumber(locale, c.ratio, ratioDigits(c.ratio));
    const text = interpolate(copy.grid, {
      country: name(country.code), grid: fmtNumber(locale, country.gridIntensityGCO2PerKWh), other: name(c.other),
      otherGrid: fmtNumber(locale, other.gridIntensityGCO2PerKWh), dirtier: name(c.selfCleaner ? c.other : country.code), ratio,
    });
    return wrap(`${ratio}×`, text, "ember-grid", country.gridYear);
  }
  if (kind === "since") {
    const s = since1990(country);
    if (!s) return null;
    const text = interpolate(copy.since, {
      country: name(country.code), base: fmtNumber(locale, s.baseValue, 1), baseYear: s.baseYear, latest: fmtNumber(locale, country.perCapitaCO2, 1), year: country.co2Year,
    });
    return wrap(`${fmtNumber(locale, s.baseValue, 1)} → ${fmtNumber(locale, country.perCapitaCO2, 1)} t`, text, "owid-co2", country.co2Year);
  }
  if (!hasImportGap(country) || country.consumptionCO2PerCapita === null || country.consumptionYear === null) return null;
  const text = interpolate(copy.imports, {
    country: name(country.code), terr: fmtNumber(locale, country.perCapitaCO2, 1), terrYear: country.co2Year,
    cons: fmtNumber(locale, country.consumptionCO2PerCapita, 1), consYear: country.consumptionYear,
  });
  return wrap(`${fmtNumber(locale, country.consumptionCO2PerCapita, 1)} t`, text, "owid-consumption", country.consumptionYear);
}
