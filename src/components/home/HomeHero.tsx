"use client";

import { useId, useMemo, useState } from "react";
import Link from "@family/ui/Link";
import { CountUp } from "@family/ui/motion/CountUp";
import { RiseWords, toRiseWords } from "@family/ui/motion/RiseWords";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { fmtNumber } from "@family/lib/format";
import { COUNTRIES, GLOBAL_ANCHORS, type CountryCode } from "@/data/carbon-data";
import type { DietType } from "@/data/emission-factors";
import { getCountryByIso2 } from "@/site/countries";
import { DIETS, homeEstimate, quipTier } from "@/lib/home-viz";
import { fillHome, type HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";
import { DensityCurve } from "./DensityCurve";
import { HomeCharts } from "./HomeCharts";
import { Teaser } from "./Teaser";

export interface HomeHeroProps {
  readonly locale: LocaleCode;
  readonly h1: string;
  readonly copy: HomeBroadsheetCopy;
  readonly initialCountry: CountryCode;
  readonly dietLabels: Readonly<Record<DietType, string>>;
  readonly source: string;
  readonly children?: React.ReactNode;
}

const FIELD = "mx-0.5 inline-flex items-baseline border-b-2 border-accent transition-colors focus-within:bg-accent-soft";
const CONTROL = "cursor-pointer appearance-none border-0 bg-transparent px-0.5 pr-5 font-sans text-[0.82em] font-semibold text-fg outline-none";
const CHEVRON = { background: "linear-gradient(45deg, transparent 50%, var(--accent) 50%) right 6px top 55% / 5px 5px no-repeat, linear-gradient(-45deg, transparent 50%, var(--accent) 50%) right 1px top 55% / 5px 5px no-repeat" };

/** Hero (H1, one line, sentence calculator) and live result; then the charts and the teaser fed by the same state. */
export function HomeHero({ locale, h1, copy, initialCountry, dietLabels, source, children }: HomeHeroProps) {
  const id = useId();
  const bcp47 = LOCALES[locale].bcp47;
  const [iso, setIso] = useState<CountryCode>(initialCountry);
  const [diet, setDiet] = useState<DietType>("medium_meat");
  const [flights, setFlights] = useState(2);
  const [edited, setEdited] = useState(false);
  const data = COUNTRIES[iso] ?? COUNTRIES[initialCountry];
  const country = getCountryByIso2(data.code);
  const name = country?.forms[locale].name ?? data.name;
  const est = useMemo(() => homeEstimate(data, diet, flights), [data, diet, flights]);
  const options = useMemo(
    () =>
      Object.keys(COUNTRIES)
        .flatMap((k) => {
          const c = getCountryByIso2(k);
          return c ? [{ iso2: k, name: c.forms[locale].name }] : [];
        })
        .sort((a, b) => a.name.localeCompare(b.name, bcp47)),
    [locale, bcp47],
  );
  const one = (n: number) => fmtNumber(locale, n, 1);
  const world = GLOBAL_ANCHORS.worldAverage;
  const vars = { country: name, avg: one(data.perCapitaCO2), world: one(world) };
  const tier = quipTier(est.total, world, GLOBAL_ANCHORS.parisAligned2030);
  // Long unbroken CJK headings rise as one unit, so they get a smaller fluid size.
  const wide = !copy.lens && Array.from(h1).length > 6;
  const mark = (fn: () => void) => () => {
    fn();
    setEdited(true);
  };

  return (
    <>
      <section className="container-page grid items-end gap-12 pb-24 pt-[clamp(48px,10vh,120px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <RiseWords words={toRiseWords(h1, copy.lens || undefined)} className={`m-0 font-display font-medium leading-[0.94] text-balance ${wide ? "text-[length:clamp(1.75rem,1rem+2.4vw,3.6rem)]" : "text-hero"}`} />
          <p className="mt-6 max-w-[34ch] text-lg leading-[1.45] text-fg-muted">{copy.sub}</p>
          <div className="mt-12 border-t-2 border-fg pt-6">
            <p className="m-0 font-display text-xl leading-[2.1] [font-variation-settings:'opsz'_36]">
              {copy.s1}{" "}
              <label htmlFor={`${id}-cty`} className={FIELD}>
                <span className="sr-only">{copy.countryLabel}</span>
                <select id={`${id}-cty`} value={data.code} onChange={(e) => mark(() => setIso(e.target.value))()} className={`${CONTROL} max-w-[12em] [field-sizing:content]`} style={CHEVRON}>
                  {options.map((o) => (
                    <option key={o.iso2} value={o.iso2} className="text-[#15171A]">{o.name}</option>
                  ))}
                </select>
              </label>
              {copy.s2}{" "}
              <label htmlFor={`${id}-diet`} className={FIELD}>
                <span className="sr-only">{copy.dietLabel}</span>
                <select id={`${id}-diet`} value={diet} onChange={(e) => mark(() => setDiet(e.target.value as DietType))()} className={`${CONTROL} max-w-[12em] [field-sizing:content]`} style={CHEVRON}>
                  {DIETS.map((d) => (
                    <option key={d} value={d} className="text-[#15171A]">{dietLabels[d]}</option>
                  ))}
                </select>
              </label>{" "}
              {copy.s3}{" "}
              <label htmlFor={`${id}-fl`} className={FIELD}>
                <span className="sr-only">{copy.flightsLabel}</span>
                <input
                  id={`${id}-fl`}
                  inputMode="numeric"
                  autoComplete="off"
                  value={String(flights)}
                  size={Math.max(2, String(flights).length)}
                  onChange={(e) => mark(() => setFlights(Math.min(60, Number(e.target.value.replace(/[^0-9]/g, "").slice(0, 2)) || 0)))()}
                  className="num border-0 bg-transparent px-0.5 text-center font-sans text-[0.82em] font-semibold text-fg outline-none"
                />
              </label>{" "}
              {copy.s4}
            </p>
          </div>
        </div>
        <div className="border-t border-fg pt-4" aria-live="polite" data-result>
          <p className="m-0 text-xs font-medium text-fg-subtle">{copy.tag}</p>
          <p className="m-0 mt-6 flex items-baseline gap-2.5 text-accent-text">
            <CountUp value={est.total} format={one} className="num font-display text-[length:var(--text-num)] font-light leading-[0.9] tracking-[-0.04em] [font-variation-settings:'opsz'_72]" />
            <span className="text-lg font-semibold">{copy.unit}</span>
          </p>
          <p className="m-0 mt-2 max-w-[34ch] text-base font-medium leading-snug">{fillHome(copy.label, vars)}</p>
          <p className="m-0 mt-2 max-w-[38ch] text-sm text-fg-muted">{fillHome(copy.compare, vars)}</p>
          {edited ? (
            <p key={tier} className="fade-up m-0 mt-4 max-w-[34ch] border-l-[3px] border-accent pl-4 font-display text-lg italic leading-[1.35]">
              {fillHome(copy.quips[tier], vars)}
            </p>
          ) : null}
          <DensityCurve mean={data.perCapitaCO2} total={est.total} youLabel={copy.you} fmt={one} />
          {country ? (
            <Link href={localePath(locale, `/${country.slug}`)} className="link-draw mt-2 inline-block text-sm font-semibold text-accent-text">
              {copy.viewCountry}: {name} →
            </Link>
          ) : null}
        </div>
      </section>
      <HomeCharts country={data} countryName={name} total={est.total} copy={copy} fmt={one} source={source} />
      {children}
      <Teaser copy={copy} total={est.total} fmtInt={(n) => fmtNumber(locale, n, 0)} />
    </>
  );
}
