"use client";

import { useState } from "react";
import { Reveal } from "@family/ui/motion/Reveal";
import { HISTORICAL_WORLD, type CountryData } from "@/data/carbon-data";
import { GLOBAL_ANCHORS } from "@/data/carbon-data";
import { fillHome, type HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";
import { BenchChart } from "./BenchChart";
import { TrendChart } from "./TrendChart";

export interface HomeChartsProps {
  readonly country: CountryData;
  readonly countryName: string;
  readonly total: number;
  readonly copy: HomeBroadsheetCopy;
  readonly fmt: (n: number) => string;
  readonly source: string;
}

type Tab = "trend" | "bench";

/** Chapter 01: tabbed charts (country over time, benchmarks) with draw-in on scroll. */
export function HomeCharts({ country, countryName, total, copy, fmt, source }: HomeChartsProps) {
  const [tab, setTab] = useState<Tab>("trend");
  const tabs: readonly { id: Tab; label: string }[] = [
    { id: "trend", label: copy.tabTrend },
    { id: "bench", label: copy.tabBench },
  ];
  const caption = fillHome(tab === "trend" ? copy.capTrend : copy.capBench, { country: countryName });
  const rows = [
    { label: copy.you, value: total, you: true },
    { label: countryName, value: country.perCapitaCO2 },
    { label: copy.world, value: GLOBAL_ANCHORS.worldAverage },
    { label: copy.paris, value: GLOBAL_ANCHORS.parisAligned2030 },
  ];
  return (
    <Reveal as="section" className="container-page pt-12" aria-labelledby="ch-01">
      <header className="grid gap-x-6 border-t border-fg pt-6 md:grid-cols-[64px_minmax(0,1fr)]">
        <span className="num text-sm font-semibold leading-[1.9] text-accent-text">01</span>
        <h2 id="ch-01" className="m-0 font-display text-3xl font-medium">{copy.chartH2}</h2>
        <p className="mt-4 max-w-[46ch] text-lg text-fg-muted md:col-start-2">{copy.chartDek}</p>
      </header>
      <figure className="m-0 mt-12 md:pl-[88px]">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <figcaption className="text-base font-semibold">{caption}</figcaption>
          <div role="tablist" aria-label={copy.chartH2} className="flex gap-6">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`cursor-pointer py-1.5 text-sm font-medium transition-[color,box-shadow] duration-300 ${
                  tab === t.id ? "text-fg shadow-[inset_0_-2px_0_var(--accent)]" : "text-fg-subtle hover:text-fg"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <Reveal key={tab} fade={false} className="min-h-[250px]">
          {tab === "trend" ? (
            <TrendChart country={country.history} world={HISTORICAL_WORLD} countryName={countryName} worldLabel={copy.world} total={total} youLabel={copy.you} fmt={fmt} ariaLabel={caption} />
          ) : (
            <BenchChart rows={rows} fmt={fmt} />
          )}
        </Reveal>
        <p className="mt-4 text-xs text-fg-subtle">{source}. {copy.note}</p>
      </figure>
    </Reveal>
  );
}
