/** Country-page callout templates (copy deck #6–8) in all eight locales. Placeholders are filled from data. */
import { tokenizeLocaleTable } from "@family/i18n/country-phrases";
import type { LocaleCode } from "@family/i18n/locales";

export interface CountryCalloutCopy {
  /** #6: {country} {grid} {other} {otherGrid} {dirtier} {ratio} */
  readonly grid: string;
  /** #7: {country} {base} {baseYear} {latest} {year} */
  readonly since: string;
  /** #8: {country} {terr} {terrYear} {cons} {consYear} */
  readonly imports: string;
}

const RAW_COUNTRY_CALLOUTS: Readonly<Record<LocaleCode, CountryCalloutCopy>> = {
  en: {
    grid: "Electricity in {country}: {grid} g CO₂/kWh. In {other}: {otherGrid} g. Boil the same kettle in {dirtier} and it emits about {ratio}× as much.",
    since: "{country} emitted {base} t of CO₂ per person in {baseYear} and {latest} t in {year}.",
    imports: "{country} emits {terr} t of CO₂ per person at home ({terrYear}), but {cons} t once imports are counted ({consYear}).",
  },
  es: {
    grid: "Electricidad en {country}: {grid} g de CO₂/kWh. En {other}: {otherGrid} g. Hervir el mismo hervidor en {dirtier} emite unas {ratio} veces más.",
    since: "{country} emitía {base} t de CO₂ por persona en {baseYear} y {latest} t en {year}.",
    imports: "{country} emite {terr} t de CO₂ por persona dentro de sus fronteras ({terrYear}), pero {cons} t si se cuentan las importaciones ({consYear}).",
  },
  de: {
    grid: "Strom in {country}: {grid} g CO₂/kWh. In {other}: {otherGrid} g. Derselbe Wasserkocher verursacht in {dirtier} etwa {ratio}-mal so viel CO₂.",
    since: "{country} stieß {baseYear} {base} t CO₂ pro Person aus, {year} waren es {latest} t.",
    imports: "{country} stößt im Inland {terr} t CO₂ pro Person aus ({terrYear}), mit Importen gerechnet aber {cons} t ({consYear}).",
  },
  fr: {
    grid: "Électricité en {country} : {grid} g de CO₂/kWh. En {other} : {otherGrid} g. La même bouilloire émet environ {ratio} fois plus en {dirtier}.",
    since: "{country} émettait {base} t de CO₂ par habitant en {baseYear} et {latest} t en {year}.",
    imports: "{country} émet {terr} t de CO₂ par habitant sur son territoire ({terrYear}), mais {cons} t en comptant les importations ({consYear}).",
  },
  "zh-cn": {
    grid: "{country}的电力：每千瓦时 {grid} 克二氧化碳。{other}：{otherGrid} 克。同一个水壶在{dirtier}烧水，排放约为 {ratio} 倍。",
    since: "{country}在 {baseYear} 年人均排放 {base} 吨二氧化碳，{year} 年为 {latest} 吨。",
    imports: "{country}境内人均排放 {terr} 吨二氧化碳（{terrYear} 年），计入进口后为 {cons} 吨（{consYear} 年）。",
  },
  ja: {
    grid: "{country}の電力は1kWhあたり{grid}gのCO₂。{other}は{otherGrid}g。同じやかんでも、{dirtier}で沸かすと排出量は約{ratio}倍になります。",
    since: "{country}の1人あたりCO₂排出量は{baseYear}年に{base}t、{year}年は{latest}tでした。",
    imports: "{country}の国内排出は1人あたり{terr}t({terrYear}年)ですが、輸入分を含めると{cons}t({consYear}年)になります。",
  },
  pt: {
    grid: "Eletricidade em {country}: {grid} g de CO₂/kWh. Em {other}: {otherGrid} g. Ferver a mesma chaleira em {dirtier} emite cerca de {ratio} vezes mais.",
    since: "{country} emitia {base} t de CO₂ por pessoa em {baseYear} e {latest} t em {year}.",
    imports: "{country} emite {terr} t de CO₂ por pessoa dentro do território ({terrYear}), mas {cons} t contando as importações ({consYear}).",
  },
  it: {
    grid: "Elettricità in {country}: {grid} g di CO₂/kWh. In {other}: {otherGrid} g. Lo stesso bollitore in {dirtier} emette circa {ratio} volte tanto.",
    since: "{country} emetteva {base} t di CO₂ a persona nel {baseYear} e {latest} t nel {year}.",
    imports: "{country} emette {terr} t di CO₂ a persona sul proprio territorio ({terrYear}), ma {cons} t contando le importazioni ({consYear}).",
  },
};

export const COUNTRY_CALLOUTS: Readonly<Record<LocaleCode, CountryCalloutCopy>> = tokenizeLocaleTable(RAW_COUNTRY_CALLOUTS);
