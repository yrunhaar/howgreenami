"use client";

import { fillTemplate } from "@family/i18n/country-phrases";
import { localizedCountryName } from "@/site/countries";
import DatasetBadges from "./DatasetBadges";
import { useMemo, useState } from "react";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/carbon-data";
import { formatTons, formatInteger } from "@/lib/format";

const DEFAULT_PICKS: CountryCode[] = ["US", "GB", "DE", "FR", "CN", "IN"];

export default function CompareContent() {
  const t = useDictionary();
  const { locale } = useLanguage();
  const nm = (code: CountryCode) => localizedCountryName(code, locale, COUNTRIES[code].name);
  const [picks, setPicks] = useState<CountryCode[]>(DEFAULT_PICKS);

  const sorted = useMemo(
    () =>
      [...COUNTRY_CODES].sort((a, b) =>
        nm(a).localeCompare(nm(b), locale),
      ),
    [],
  );

  const removeCountry = (code: CountryCode) => setPicks((p) => p.filter((c) => c !== code));
  const addCountry = (code: string) => {
    if (code in COUNTRIES) {
      const c = code as CountryCode;
      if (!picks.includes(c)) setPicks([...picks, c]);
    }
  };

  return (
    <main className="bg-surface text-fg container-page pt-10 sm:pt-16 pb-24">
      <article className="max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-4">
          {t.compare.heading}
        </h1>
        <p className="text-fg/80 text-lg leading-relaxed mb-10">{t.compare.intro}</p>

      <div className="rounded-2xl border border-hairline bg-surface-raised shadow-card p-6 mb-6 flex flex-wrap items-center gap-2">
        {picks.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => removeCountry(code)}
            aria-label={fillTemplate(t.compare.removeAria, { country: nm(code) })}
            className="inline-flex items-center gap-1 rounded-full border border-hairline px-3 py-1 text-sm hover:border-accent"
          >
            <span>{COUNTRIES[code].flag}</span>
            <span>{nm(code)}</span>
            <span className="text-fg-muted">×</span>
          </button>
        ))}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value) addCountry(e.target.value);
            e.currentTarget.value = "";
          }}
          className="px-3 py-1 rounded-full border border-hairline bg-surface-raised text-sm text-fg-muted"
        >
          <option value="">+ {t.compare.addCountry}</option>
          {sorted.filter((c) => !picks.includes(c)).map((code) => (
            <option key={code} value={code}>
              {COUNTRIES[code].flag} {nm(code)}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-raised shadow-card p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-fg-muted text-xs uppercase tracking-wider text-left border-b border-hairline">
              <th className="py-2 pr-3">{t.compare.columnCountry}</th>
              <th className="py-2 px-3 text-right">{t.compare.columnPerCapita}</th>
              <th className="py-2 px-3 text-right">{t.compare.columnTotal}</th>
              <th className="py-2 pl-3 text-right">{t.compare.columnGrid}</th>
            </tr>
          </thead>
          <tbody>
            {picks
              .map((code) => COUNTRIES[code])
              .sort((a, b) => b.perCapitaCO2 - a.perCapitaCO2)
              .map((c) => (
                <tr key={c.code} className="border-b border-hairline/50">
                  <td className="py-3 pr-3">
                    <span className="mr-2">{c.flag}</span>
                    <span className="text-fg">{nm(c.code as CountryCode)}</span>
                  </td>
                  <td className="py-3 px-3 text-right text-fg font-semibold">
                    {formatTons(c.perCapitaCO2, locale)} tCO2
                  </td>
                  <td className="py-3 px-3 text-right text-fg-muted">
                    {formatInteger(c.totalMtCO2, locale)} Mt
                  </td>
                  <td className="py-3 pl-3 text-right text-fg-muted">
                    {formatInteger(c.gridIntensityGCO2PerKWh, locale)} g/kWh
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <DatasetBadges ids={["owid-co2", "ember-grid"]} />
      </article>
    </main>
  );
}
