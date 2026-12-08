"use client";

import {
  COUNTRIES,
  COUNTRY_CODES,
  GLOBAL_ANCHORS,
  HISTORICAL_WORLD,
  type CountryData,
} from "@/data/carbon-data";
import provenance from "@/generated/provenance.json";
import LiveGbGrid from "./LiveGbGrid";
import { SourceBadge } from "@family/ui/SourceBadge";
import { BigNumber } from "@family/ui/BigNumber";
import { CompareBars } from "@family/ui/CompareBars";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { ShareSheet } from "@family/ui/ShareSheet";
import type { LocaleCode } from "@family/i18n/locales";
import { UI_COPY } from "@family/i18n/ui-copy";
import { localePath } from "@family/i18n/urls";
import { fmtNumber } from "@family/lib/format";
import { SITE_URL } from "@/site.config";
import { citationFor } from "@/lib/citation";
import { provenanceLabel } from "@/lib/i18n/provenance-labels";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { interpolate } from "@/lib/i18n";
import { countrySlug, localizedCountryName } from "@/site/countries";
import CarbonCalculator from "./CarbonCalculator";
import CountryCallout from "./CountryCallouts";
import { PullQuote } from "@family/ui/PullQuote";
import { QUOTES } from "@/lib/quotes";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";

interface Props {
  readonly country: CountryData;
}

/**
 * Country-specific landing page rendered at `/{country}` and
 * `/{locale}/{country}`. All copy reads from `t.country.*` so each locale
 * presents native text and Google indexes it as a real translated page.
 */
export default function CountryHome({ country }: Props) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];

  const ranked = [...COUNTRY_CODES].sort(
    (a, b) => COUNTRIES[b].perCapitaCO2 - COUNTRIES[a].perCapitaCO2,
  );
  const rank = ranked.indexOf(country.code) + 1;
  const total = ranked.length;

  const vsWorld = country.perCapitaCO2 / GLOBAL_ANCHORS.worldAverage;
  const vsParis = country.perCapitaCO2 / GLOBAL_ANCHORS.parisAligned2030;

  const verdict =
    country.perCapitaCO2 < GLOBAL_ANCHORS.parisAligned2030
      ? { color: "var(--accent-600)", label: t.country.verdictBelowParis }
      : country.perCapitaCO2 < GLOBAL_ANCHORS.worldAverage
        ? { color: "var(--accent-400)", label: t.country.verdictBelowWorld }
        : country.perCapitaCO2 < 10
          ? { color: "var(--pair-400)", label: t.country.verdictAboveWorld }
          : { color: "var(--pair-600)", label: t.country.verdictHighest };

  const localeName = localizedCountryName(country.code, locale, country.name);

  const worldComparison =
    vsWorld >= 1
      ? interpolate(t.country.bodyMultiplierAbove, { factor: fmtNumber(locale, vsWorld, 1) })
      : interpolate(t.country.bodyMultiplierBelow, { factor: fmtNumber(locale, 1 / vsWorld, 1) });
  const parisComparison =
    vsParis >= 1
      ? interpolate(t.country.bodyParisAbove, { factor: fmtNumber(locale, vsParis, 1) })
      : t.country.bodyParisBelow;

  const histSeries = country.history;
  const peakPoint = histSeries.length > 0
    ? histSeries.reduce(
        (peak, p) => (p.perCapitaCO2 > peak.perCapitaCO2 ? p : peak),
        histSeries[0],
      )
    : null;
  const trendDelta =
    histSeries.length >= 2 && histSeries[0].perCapitaCO2 > 0
      ? country.perCapitaCO2 - histSeries[0].perCapitaCO2
      : 0;
  const trendPct =
    histSeries.length >= 2 && histSeries[0].perCapitaCO2 > 0
      ? Math.round((trendDelta / histSeries[0].perCapitaCO2) * 100)
      : 0;
  const trendNarrative =
    trendPct < -2
      ? interpolate(t.country.historyTrendDropTemplate, {
          pct: Math.abs(trendPct),
          startYear: histSeries[0]?.year ?? "",
        })
      : trendPct > 2
        ? interpolate(t.country.historyTrendRiseTemplate, {
            pct: trendPct,
            startYear: histSeries[0]?.year ?? "",
          })
        : t.country.historyTrendFlat;

  const labels = { source: t.country.sourceLabel, updated: t.country.updatedLabel };
  const badge = (key: "owid-co2" | "ember-grid" | "owid-consumption", year: number) => (
    <SourceBadge
      source={provenanceLabel(locale, key) ?? provenance[key].label}
      year={year}
      updated={provenance[key].updated}
      href={provenance[key].url}
      labels={labels}
      citation={citationFor(key, locale)}
      locale={locale}
    />
  );
  const heroSentence = interpolate(t.country.bodyTemplate, {
    country: localeName,
    value: fmtNumber(locale, country.perCapitaCO2, 1),
    worldComparison,
    parisComparison,
    rank,
    total,
  });
  const pageUrl = `${SITE_URL}${localePath(locale, `/${countrySlug(country.code)}`)}`;
  const compareRows = [
    { label: localeName, value: country.perCapitaCO2, display: fmtNumber(locale, country.perCapitaCO2, 1), role: "you" as const },
    { label: t.result.compareWorldAvg, value: GLOBAL_ANCHORS.worldAverage, display: fmtNumber(locale, GLOBAL_ANCHORS.worldAverage, 1), role: "ref" as const },
    { label: t.result.compareParisBudget, value: GLOBAL_ANCHORS.parisAligned2030, display: fmtNumber(locale, GLOBAL_ANCHORS.parisAligned2030, 1), role: "other" as const },
  ];

  return (
    <main className="text-base sm:text-[1.0625rem]">
      <section className="container-page pb-12 pt-10 sm:pb-16 sm:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-7">
            <p className="text-label mb-4 text-fg-muted">
              <span aria-hidden="true">{country.flag}</span> {localeName}
            </p>
            <h1
              className="font-display font-semibold leading-[1.04] tracking-tight text-fg text-balance text-[clamp(2.25rem,4.5vw+1rem,4.75rem)]"
              style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
            >
              {interpolate(t.country.headlineTemplate, { country: localeName })}
            </h1>
            <p className="hairline-pill mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg">
              <span className="size-2 rounded-full" style={{ background: verdict.color }} aria-hidden="true" />
              {verdict.label}
            </p>
          </header>
          <div className="chart-reveal rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8 lg:col-span-5">
            <BigNumber
              size="card"
              eyebrow={t.country.statPerCapitaLabel}
              value={fmtNumber(locale, country.perCapitaCO2, 1)}
              unit="tCO2"
              sentence={heroSentence}
              source={badge("owid-co2", country.co2Year)}
              actions={<ShareSheet url={pageUrl} title={interpolate(t.country.headlineTemplate, { country: localeName })} text={heroSentence} copy={ui} variant="ghost" />}
            />
          </div>
        </div>

        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label={t.country.statTotalLabel} value={`${fmtNumber(locale, country.totalMtCO2)} Mt`} sub={interpolate(t.country.statTotalSub, { population: fmtNumber(locale, country.population / 1_000_000, 1) })} />
          <Stat label={t.country.statGridLabel} value={`${fmtNumber(locale, country.gridIntensityGCO2PerKWh)} g/kWh`} sub={t.country.statGridSub} />
          {country.consumptionCO2PerCapita !== null && (
            <Stat label={t.country.statConsumptionLabel} value={`${fmtNumber(locale, country.consumptionCO2PerCapita, 1)} tCO2`} sub={t.country.statConsumptionSub} />
          )}
          {country.ghgPerCapita !== null && (
            <Stat label={t.country.statGhgLabel} value={`${fmtNumber(locale, country.ghgPerCapita, 1)} tCO2e`} sub={t.country.statGhgSub} />
          )}
        </dl>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {badge("ember-grid", country.gridYear)}
          {country.consumptionYear !== null && badge("owid-consumption", country.consumptionYear)}
          {country.code === "GB" && <LiveGbGrid label={t.country.liveGridLabel} source="Carbon Intensity API (National Grid ESO)" />}
        </div>
      </section>

      <CountryCallout country={country} kind="grid" />

      <section className="container-page border-t border-hairline py-12 sm:py-16">
        <h2 className="mb-8 font-display text-2xl font-semibold text-fg sm:text-3xl">{t.result.compareHeading}</h2>
        <div className="chart-reveal max-w-3xl rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8">
          <CompareBars rows={compareRows} />
        </div>
      </section>

      <CountryCallout country={country} kind="imports" />
      <PullQuote {...QUOTES.deep} sourceLabel={HOME_COPY[locale].sourceLabel} />

      {histSeries.length > 0 && peakPoint && (
        <section className="container-page border-t border-hairline py-12 sm:py-16">
          <h2 className="mb-4 font-display text-2xl font-semibold text-fg sm:text-3xl">
            {interpolate(t.country.historyHeading, { country: localeName })}
          </h2>
          <div className="chart-reveal max-w-3xl rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8">
            <p className="leading-relaxed text-fg-muted">
              {interpolate(t.country.historyBodyTemplate, {
                country: localeName,
                peakValue: fmtNumber(locale, peakPoint.perCapitaCO2, 1),
                peakYear: peakPoint.year,
                todayValue: fmtNumber(locale, country.perCapitaCO2, 1),
                trend: trendNarrative,
                worldStart: fmtNumber(locale, HISTORICAL_WORLD[0].perCapitaCO2, 1),
                worldYear: HISTORICAL_WORLD[0].year,
                worldToday: fmtNumber(locale, GLOBAL_ANCHORS.worldAverage, 1),
              })}
            </p>
            <HistoricalSparkline series={histSeries} countryName={localeName} locale={locale} />
          </div>
        </section>
      )}

      <CountryCallout country={country} kind="since" />

      <section className="container-page border-t border-hairline pb-24 pt-12 sm:pt-16">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-fg sm:text-3xl">
            {interpolate(t.country.calculatorHeadingTemplate, { country: localeName })}
          </h2>
          <p className="mb-8 mt-2 leading-relaxed text-fg-muted">
            {interpolate(t.country.calculatorSubheadingTemplate, { country: localeName })}
          </p>
          <CalculatorShell eyebrow={localeName} privacy={ui.privacy}>
            <CarbonCalculator initialCountry={country.code} />
          </CalculatorShell>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value, sub }: { readonly label: string; readonly value: string; readonly sub: string }) {
  return (
    <div className="rounded-lg border border-hairline bg-surface-raised p-5">
      <dt className="text-label text-fg-muted">{label}</dt>
      <dd className="num mt-2 font-display text-2xl font-semibold text-fg">{value}</dd>
      <dd className="mt-1 text-sm text-fg-muted">{sub}</dd>
    </div>
  );
}

function HistoricalSparkline({
  series,
  countryName,
  locale,
}: {
  series: ReadonlyArray<{ year: number; perCapitaCO2: number }>;
  countryName: string;
  locale: LocaleCode;
}) {
  if (series.length === 0) return null;
  const W = 600;
  const H = 140;
  const PAD = { top: 8, right: 8, bottom: 18, left: 28 };

  const minYear = series[0].year;
  const maxYear = series[series.length - 1].year;
  const maxV = Math.max(...series.map((p) => p.perCapitaCO2));

  const xScale = (y: number) =>
    PAD.left + ((y - minYear) / (maxYear - minYear)) * (W - PAD.left - PAD.right);
  const yScale = (v: number) =>
    PAD.top + (1 - v / (maxV * 1.1)) * (H - PAD.top - PAD.bottom);

  const path = series
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(p.year)} ${yScale(p.perCapitaCO2)}`)
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto mt-4"
      role="img"
      aria-label={`${countryName}: ${minYear}-${maxYear}, ${fmtNumber(locale, series[0].perCapitaCO2, 1)} → ${fmtNumber(locale, series[series.length - 1].perCapitaCO2, 1)} tCO2`}
    >
      <line
        x1={PAD.left}
        x2={W - PAD.right}
        y1={H - PAD.bottom}
        y2={H - PAD.bottom}
        stroke="var(--hairline)"
        strokeWidth={1}
      />
      <text x={PAD.left} y={H - 4} fontSize="10" fill="var(--fg-muted)">
        {minYear}
      </text>
      <text x={W - PAD.right} y={H - 4} fontSize="10" textAnchor="end" fill="var(--fg-muted)">
        {maxYear}
      </text>
      <path d={path} pathLength={1} className="line-draw" fill="none" stroke="var(--accent)" strokeWidth={2} />
      <circle
        cx={xScale(series[series.length - 1].year)}
        cy={yScale(series[series.length - 1].perCapitaCO2)}
        r={4}
        fill="var(--accent)"
        stroke="var(--surface-raised)"
        strokeWidth={2}
      />
    </svg>
  );
}
