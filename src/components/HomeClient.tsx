"use client";

import type { ReactNode } from "react";
import Link from "@family/ui/Link";
import { COUNTRIES, type CountryCode } from "@/data/carbon-data";
import provenance from "@/generated/provenance.json";
import CarbonCalculator from "./CarbonCalculator";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { PullQuote } from "@family/ui/PullQuote";
import { Reveal } from "@family/ui/motion/Reveal";
import { Faq } from "@family/ui/Faq";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { HOME_BROADSHEET } from "@/lib/i18n/content/home-broadsheet";
import { QUOTES } from "@/lib/quotes";
import { UI_COPY } from "@family/i18n/ui-copy";
import { localePath } from "@family/i18n/urls";
import { fmtNumber } from "@family/lib/format";
import { FAQ } from "@/lib/i18n/content/faq";
import { provenanceLabel } from "@/lib/i18n/provenance-labels";
import { getCountryByIso2 } from "@/site/countries";
import { HomeHero } from "@/components/home/HomeHero";
import { Chapter } from "@/components/home/Chapter";

const EXPLORE = ["US", "DE", "FR", "GB", "JP", "CN", "IN", "BR", "AU", "ES", "MX", "ZA"] as const;

interface HomeClientProps {
  readonly initialCountry: CountryCode;
  /** Server-rendered "explore by topic" links (guides). */
  readonly topics?: ReactNode;
}

/** Broadsheet home: hero + sentence calculator, charts, pull quote, billionaire teaser, then short chapters. */
export default function HomeClient({ initialCountry, topics }: HomeClientProps) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const faq = FAQ[locale];
  const prov = provenance["owid-co2"];
  const copy = HOME_COPY[locale];
  const bs = HOME_BROADSHEET[locale];
  const source = `${provenanceLabel(locale, "owid-co2") ?? prov.label}, ${prov.year}`;
  const [aboutHeading, aboutBody] = [copy.countsHeading, copy.counts[0]];

  return (
    <main id="main" className="flex-1">
      <HomeHero locale={locale} h1={copy.h1} copy={bs} initialCountry={initialCountry} dietLabels={t.calculator.diet.options} source={source}>
        <PullQuote {...QUOTES.top10} sourceLabel={copy.sourceLabel} />
      </HomeHero>

      <Chapter no="02" id="calculator" title={bs.refineH2}>
        <p className="m-0 mb-8 max-w-[62ch] text-lg leading-relaxed text-fg-muted">{bs.refineDek}</p>
        <div data-calculator className="max-w-4xl">
          <CarbonCalculator initialCountry={initialCountry} />
          <p className="mt-6 text-xs text-fg-muted">{ui.privacy}</p>
        </div>
      </Chapter>

      <Chapter no="03" title={ui.exploreCountries}>
        <ul className="m-0 grid list-none border-t border-hairline p-0 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE.map((iso) => {
            const c = getCountryByIso2(iso);
            const data = COUNTRIES[iso];
            if (!c || !data) return null;
            return (
              <li key={iso} className="border-b border-hairline">
                <Link href={localePath(locale, `/${c.slug}`)} className="group flex items-baseline justify-between gap-4 py-4 no-underline">
                  <span className="font-medium text-fg group-hover:text-accent-text">{c.forms[locale].name}</span>
                  <span className="num font-display text-xl text-fg-muted">{fmtNumber(locale, data.perCapitaCO2, 1)} t</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-fg-subtle">{t.country.statPerCapitaLabel} · {source}</p>
        <Link href={localePath(locale, "/compare")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
          {t.nav.compare} →
        </Link>
      </Chapter>

      {topics ? <Chapter no="04" title={ui.topics}>{topics}</Chapter> : null}

      <Chapter no={topics ? "05" : "04"} title={ui.faq}>
        <Reveal className="max-w-3xl">
          <Faq items={faq.entries.slice(0, 6).map((e) => ({ question: e.question, answer: e.answer.join(" ") }))} />
        </Reveal>
      </Chapter>

      <Chapter no={topics ? "06" : "05"} id="what-counts" title={aboutHeading}>
        <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-fg-muted">{aboutBody}</p>
        <Link href={localePath(locale, "/methodology")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
          {t.footer.methodology} →
        </Link>
      </Chapter>
      <div className="pb-24" />
    </main>
  );
}
