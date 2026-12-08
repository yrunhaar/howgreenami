"use client";

import { useDictionary, useLanguage } from "./LanguageProvider";
import { GLOBAL_ANCHORS, type CountryData } from "@/data/carbon-data";
import { interpolate } from "@/lib/i18n";
import { formatTons } from "@/lib/format";
import { encodeShareState } from "@/lib/share-state";
import type { CountryCode } from "@/data/carbon-data";
import { BigNumber } from "@family/ui/BigNumber";
import { CompareBars, type CompareRow } from "@family/ui/CompareBars";
import { ShareSheet } from "@family/ui/ShareSheet";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtNumber } from "@family/lib/format";
import { RefreshCw } from "@family/icons";
import { localizedCountryName } from "@/site/countries";
import type { FootprintInputs, FootprintResult } from "@/lib/carbon-estimate";

interface Props {
  readonly country: CountryData;
  readonly inputs: FootprintInputs;
  readonly result: FootprintResult;
  readonly percentile: number;
  readonly onRecalculate: () => void;
}

export default function CarbonResult({ country, inputs, result, percentile, onRecalculate }: Props) {
  const t = useDictionary();
  const { locale } = useLanguage();

  const ui = UI_COPY[locale];
  const name = localizedCountryName(country.code, locale, country.name);
  const row = (label: string, value: number, role: CompareRow["role"]): CompareRow => ({
    label,
    value,
    display: `${formatTons(value, locale)} tCO2`,
    role,
  });
  const rows: readonly CompareRow[] = [
    row(t.result.compareYou, result.totalTCO2, "you"),
    row(interpolate(t.result.compareCountryAvg, { country: name }), country.perCapitaCO2, "ref"),
    row(t.result.compareWorldAvg, GLOBAL_ANCHORS.worldAverage, "other"),
    row(t.result.compareParisBudget, GLOBAL_ANCHORS.parisAligned2030, "other"),
    row(t.result.compareTop1, GLOBAL_ANCHORS.top1Average, "other"),
  ];

  type BreakdownKey = keyof FootprintResult["breakdown"];
  const breakdown: ReadonlyArray<{ key: BreakdownKey; value: number; label: string }> = (
    [
      { key: "diet", value: result.breakdown.diet, label: t.result.breakdownLabels.diet },
      { key: "transport", value: result.breakdown.transport, label: t.result.breakdownLabels.transport },
      { key: "flights", value: result.breakdown.flights, label: t.result.breakdownLabels.flights },
      { key: "home", value: result.breakdown.home, label: t.result.breakdownLabels.home },
      { key: "consumption", value: result.breakdown.consumption, label: t.result.breakdownLabels.consumption },
    ] as const
  ).slice().sort((a, b) => b.value - a.value);

  const breakdownTotal = breakdown.reduce((s, b) => s + b.value, 0) || 1;

  const percentileLabel = percentile >= 50
    ? interpolate(t.result.percentileTemplate, { percent: 100 - percentile, country: country.flag + " " + name })
    : interpolate(t.result.bottomPercentileTemplate, { percent: percentile, country: country.flag + " " + name });

  const sentence = percentileLabel;
  const shareText = `${formatTons(result.totalTCO2, locale)} tCO2e · ${percentileLabel}`;
  const url = typeof window === "undefined" ? "" : `${window.location.origin}${window.location.pathname}?${encodeShareState(country.code as CountryCode, inputs)}`;

  return (
    <section className="w-full space-y-8">
      <div className="chart-reveal rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8" aria-live="polite">
        <BigNumber
          eyebrow={t.result.heading}
          value={formatTons(result.totalTCO2, locale)}
          unit="tCO2e"
          sentence={`${sentence} · ${t.result.perYearLabel}`}
          actions={<ShareSheet url={url} title={t.result.heading} text={shareText} copy={ui} />}
        />
      </div>

      <div className="chart-reveal rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8">
        <h3 className="mb-6 font-display text-xl font-semibold text-fg">{t.result.compareHeading}</h3>
        <CompareBars rows={rows} />
      </div>

      <div className="chart-reveal rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8">
        <h3 className="mb-6 font-display text-xl font-semibold text-fg">{t.result.breakdownHeading}</h3>
        <CompareBars
          rows={breakdown.map((b, i) => ({
            label: b.label,
            value: b.value,
            display: `${formatTons(b.value, locale)} tCO2 · ${fmtNumber(locale, Math.round((b.value / breakdownTotal) * 100))}%`,
            role: i === 0 ? ("you" as const) : ("other" as const),
          }))}
        />
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={onRecalculate}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-hairline px-5 text-sm font-medium text-fg hover:border-accent"
        >
          <RefreshCw size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          {t.result.recalculate}
        </button>
      </div>
    </section>
  );
}
