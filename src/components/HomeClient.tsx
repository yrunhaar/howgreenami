"use client";

import { SITE_COPY } from "@/lib/i18n/site-copy";
import type { ReactNode } from "react";
import Link from "@family/ui/Link";
import { COUNTRIES, GLOBAL_ANCHORS, type CountryCode } from "@/data/carbon-data";
import provenance from "@/generated/provenance.json";
import CarbonCalculator from "./CarbonCalculator";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { SourceBadge } from "@family/ui/SourceBadge";
import { DataCallout, PullQuote } from "@family/ui/PullQuote";
import { PurposeBlock } from "@family/ui/PurposeBlock";
import { HOME_COPY, fillHome } from "@/lib/i18n/content/home-copy";
import { QUOTES } from "@/lib/quotes";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { CountryCard, CountryGrid } from "@family/ui/CountryCard";
import { Faq } from "@family/ui/Faq";
import { ChevronRight } from "@family/icons";
import { UI_COPY } from "@family/i18n/ui-copy";
import { localePath } from "@family/i18n/urls";
import { fmtNumber } from "@family/lib/format";
import { FAQ } from "@/lib/i18n/content/faq";
import { citationFor } from "@/lib/citation";
import { provenanceLabel } from "@/lib/i18n/provenance-labels";
import { getCountryByIso2 } from "@/site/countries";

const EXPLORE = ["US", "DE", "FR", "GB", "JP", "CN", "IN", "BR", "AU", "ES", "MX", "ZA"] as const;
const H2 = "font-display text-3xl font-semibold text-fg sm:text-4xl";

interface HomeClientProps {
  readonly initialCountry: CountryCode;
  /** Server-rendered "explore by topic" cards. */
  readonly topics?: ReactNode;
  /** Server-rendered "Other ways to ask" row (intent landings). */
  readonly otherWays?: ReactNode;
}

/** Home: editorial hero with the calculator as the hero object, then countries, topics and FAQ. */
export default function HomeClient({ initialCountry, topics, otherWays }: HomeClientProps) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const faq = FAQ[locale];
  const prov = provenance["owid-co2"];
  const copy = HOME_COPY[locale];
  const world = fmtNumber(locale, GLOBAL_ANCHORS.worldAverage, 1);
  const vars = { year: String(prov.year), world };
  const below = Object.values(COUNTRIES).filter((c) => c.perCapitaCO2 < GLOBAL_ANCHORS.parisAligned2030).length;

  return (
    <main className="text-base sm:text-[1.0625rem]">
      <section className="container-page pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-label mb-5 text-fg-muted">{fillHome(copy.eyebrow, vars)} · Our World in Data · Global Carbon Project</p>
            <h1
              className="font-display font-semibold leading-[1.02] tracking-tight text-fg text-balance text-[clamp(2.5rem,5vw+1rem,5.5rem)]"
              style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
            >
              {copy.h1}
            </h1>
            <p className="mt-6 max-w-[36ch] text-xl leading-snug text-fg sm:text-2xl">{copy.heroValue}</p>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-fg/80">{fillHome(copy.heroSub, vars)}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <a href="#calculator" className="inline-flex min-h-11 items-center rounded-full bg-[color:var(--accent)] px-5 text-white hover:opacity-90">{copy.cta}</a>
              <a href="#what-counts" className="text-accent-text underline underline-offset-2">{copy.ctaSecondary}</a>
            </p>
            <dl data-global-average className="mt-8 inline-flex flex-col gap-1 border-l-2 border-accent pl-4">
              <dt className="text-label text-fg-muted">{t.result.compareWorldAvg}</dt>
              <dd className="num font-display text-4xl font-semibold text-accent-text sm:text-5xl">
                {fmtNumber(locale, GLOBAL_ANCHORS.worldAverage, 1)} <span className="text-xl text-fg-muted">tCO2e</span>
              </dd>
            </dl>
            <div className="mt-4">
              <SourceBadge
                source={provenanceLabel(locale, "owid-co2") ?? prov.label}
                year={prov.year}
                updated={prov.updated}
                href={prov.url}
                labels={{ source: ui.source, updated: ui.updated }}
                citation={citationFor("owid-co2", locale)}
                locale={locale}
              />
            </div>
          </header>
          <div id="calculator" className="scroll-mt-24 lg:col-span-7">
            <CalculatorShell eyebrow={t.calculator.heading} privacy={ui.privacy}>
              <CarbonCalculator initialCountry={initialCountry} />
            </CalculatorShell>
          </div>
        </div>
      </section>

      <PurposeBlock heading={copy.purposeHeading} paragraphs={copy.purpose} learnHeading={copy.learnHeading} learn={copy.learn} />
      <PullQuote {...QUOTES.unequivocal} sourceLabel={copy.sourceLabel} />
      <div className="container-page mx-auto max-w-3xl">
        <DataCallout
          figure={`${fmtNumber(locale, below, 0)} / ${fmtNumber(locale, Object.keys(COUNTRIES).length, 0)}`}
          badge={<SourceBadge source={provenanceLabel(locale, "owid-co2") ?? prov.label} year={prov.year} updated={prov.updated} href={prov.url} labels={{ source: ui.source, updated: ui.updated }} citation={citationFor("owid-co2", locale)} locale={locale} />}
        >
          {fillHome(copy.callout, { below: fmtNumber(locale, below, 0), total: fmtNumber(locale, Object.keys(COUNTRIES).length, 0), paris: fmtNumber(locale, GLOBAL_ANCHORS.parisAligned2030, 1) })}
        </DataCallout>
      </div>

      <section className="container-page border-t border-hairline py-16 sm:py-20">
        <h2 className={`${H2} mb-8`}>{ui.exploreCountries}</h2>
        <CountryGrid label={ui.exploreCountries}>
          {EXPLORE.map((iso) => {
            const c = getCountryByIso2(iso);
            const data = COUNTRIES[iso];
            if (!c || !data) return null;
            return (
              <CountryCard
                key={iso}
                iso2={iso}
                name={c.forms[locale].name}
                href={localePath(locale, `/${c.slug}`)}
                stat={`${fmtNumber(locale, data.perCapitaCO2, 1)} tCO2`}
                context={`${t.country.statPerCapitaLabel} · ${data.co2Year}`}
                cta={ui.viewCountry}
              />
            );
          })}
        </CountryGrid>
        <Link href={localePath(locale, "/compare")} className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-text hover:underline">
          {SITE_COPY[locale].compareCountries}
          <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </Link>
      </section>

      <PurposeBlock id="what-counts" heading={copy.countsHeading} paragraphs={copy.counts} />
      <PullQuote {...QUOTES.decade} sourceLabel={copy.sourceLabel} />

      {topics ? (
        <section className="container-page border-t border-hairline py-16 sm:py-20">
          <h2 className={`${H2} mb-8`}>{ui.topics}</h2>
          {topics}
        </section>
      ) : null}

      {otherWays}

      <section className="container-page border-t border-hairline pb-24 pt-16 sm:pt-20">
        <div className="max-w-3xl">
          <h2 className={`${H2} mb-8`}>{ui.faq}</h2>
          <Faq items={faq.entries.slice(0, 6).map((e) => ({ question: e.question, answer: e.answer.join(" ") }))} />
        </div>
      </section>
    </main>
  );
}
