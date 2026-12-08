/** Resolved intent landings: definition + localized copy + data-bound figures + tables + related links. */
import type { IntentLink, IntentSection } from "@family/ui/IntentLanding";
import type { FaqItem } from "@family/ui/Faq";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";
import { COUNTRIES, GLOBAL_ANCHORS } from "@/data/carbon-data";
import { getCountryByIso2, getCountryBySlug } from "@/site/countries";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { GUIDES_HUB } from "@/lib/guides-hub";
import { INSIGHT_LABELS } from "@family/insights/labels";
import { fmtNumber } from "@family/lib/format";
import { LANDING_DEFS, type LandingDef, type TableKind } from "./defs";
import { fill, figures } from "./figures";
import { LANDING_UI, type LandingUi } from "./ui";
import type { LandingCopy, LandingCopySet } from "./copy/types";
import { COPY_EN } from "./copy/en";
import { COPY_ES } from "./copy/es";
import { COPY_DE } from "./copy/de";
import { COPY_FR } from "./copy/fr";
import { COPY_ZH } from "./copy/zh-cn";
import { COPY_JA } from "./copy/ja";
import { COPY_PT } from "./copy/pt";
import { COPY_IT } from "./copy/it";

const COPY: Readonly<Record<LocaleCode, LandingCopySet>> = { en: COPY_EN, es: COPY_ES, de: COPY_DE, fr: COPY_FR, "zh-cn": COPY_ZH, ja: COPY_JA, pt: COPY_PT, it: COPY_IT };
export const LANDING_SLUGS: readonly string[] = LANDING_DEFS.map((d) => d.slug);
const SAMPLE = ["US", "DE", "GB", "FR", "CN", "IN", "BR", "CH"] as const;
const GRID_SAMPLE = ["NO", "FR", "BR", "GB", "US", "DE", "CN", "PL"] as const;

export interface ResolvedLanding {
  readonly def: LandingDef;
  readonly locale: LocaleCode;
  readonly title: string;
  readonly seoTitle: string;
  readonly description: string;
  readonly answer: string;
  readonly sections: readonly IntentSection[];
  readonly faq: readonly FaqItem[];
  readonly related: readonly IntentLink[];
  readonly ui: LandingUi;
  readonly words: number;
}

export function landingDef(slug: string): LandingDef {
  const d = LANDING_DEFS.find((x) => x.slug === slug);
  if (!d) throw new Error(`unknown landing ${slug}`);
  return d;
}

const name = (iso: string, locale: LocaleCode): string => getCountryByIso2(iso)?.forms[locale].name ?? iso;

function table(kind: TableKind, locale: LocaleCode, ui: LandingUi): NonNullable<IntentSection["table"]> {
  const n1 = (v: number) => fmtNumber(locale, v, 1);
  if (kind === "countries") {
    return { head: [ui.country, ui.territorial, ui.consumption], rows: SAMPLE.map((iso) => [name(iso, locale), n1(COUNTRIES[iso].perCapitaCO2), COUNTRIES[iso].consumptionCO2PerCapita == null ? "n/a" : n1(COUNTRIES[iso].consumptionCO2PerCapita)]) };
  }
  if (kind === "grid") {
    return { head: [ui.country, ui.grid], rows: GRID_SAMPLE.map((iso) => [name(iso, locale), fmtNumber(locale, COUNTRIES[iso].gridIntensityGCO2PerKWh, 0)]) };
  }
  if (kind === "ranking") {
    const top = Object.entries(COUNTRIES).sort((a, b) => b[1].perCapitaCO2 - a[1].perCapitaCO2).slice(0, 5);
    return { head: [ui.country, ui.perPerson], rows: top.map(([iso, c]) => [name(iso, locale), n1(c.perCapitaCO2)]) };
  }
  return {
    head: [ui.level, ui.perPerson],
    rows: [[ui.world, n1(GLOBAL_ANCHORS.worldAverage)], [ui.parisLevel, n1(GLOBAL_ANCHORS.parisAligned2030)], ...(["US", "DE", "GB", "IN"] as const).map((iso) => [name(iso, locale), n1(COUNTRIES[iso].perCapitaCO2)])],
  };
}

function relatedLinks(def: LandingDef, locale: LocaleCode, ui: LandingUi, titles: Readonly<Record<string, string>>): readonly IntentLink[] {
  const seo = SEO_META[locale];
  const links: IntentLink[] = [{ href: "/", label: ui.calculator }];
  for (const href of def.related) {
    const slug = href.slice(1);
    if (href.startsWith("/insights/")) continue; // per-post links: English below; other locales get the localized hub
    if (href === "/guides") links.push({ href, label: GUIDES_HUB[locale].title });
    else if (LANDING_SLUGS.includes(slug)) links.push({ href, label: titles[slug] ?? slug });
    else if (getCountryBySlug(slug)) links.push({ href, label: name(getCountryBySlug(slug)?.iso2 ?? "", locale) });
    else if (slug in seo.sections) links.push({ href, label: seo.sections[slug as keyof typeof seo.sections][0] });
  }
  if (locale === "en") {
    for (const href of def.related.filter((h) => h.startsWith("/insights/"))) links.push({ href, label: `Insight: ${href.split("/").pop()?.replace(/-/g, " ") ?? href}` });
  }
  if (locale !== "en" && def.related.some((h) => h.startsWith("/insights/"))) links.push({ href: "/insights", label: INSIGHT_LABELS[locale].insights });
  links.push({ href: "https://howpoorami.org", label: ui.poorami, external: true }, { href: "https://howaffordable.org", label: ui.afford, external: true });
  return links;
}

export function titlesFor(locale: LocaleCode): Readonly<Record<string, string>> {
  return Object.fromEntries(LANDING_SLUGS.map((s) => [s, COPY[locale][s].t]));
}

export function resolveLanding(slug: string, locale: LocaleCode): ResolvedLanding {
  const def = landingDef(slug);
  const c: LandingCopy = COPY[locale][slug];
  if (!c) throw new Error(`landing ${slug} missing in ${locale}`);
  const f = figures(locale);
  const ui = LANDING_UI[locale];
  const sections: IntentSection[] = c.sec.map(([heading, ...paragraphs], i) => ({
    heading: fill(heading, f), paragraphs: paragraphs.map((p) => fill(p, f)), ...(i === def.table.section ? { table: table(def.table.kind, locale, ui) } : {}),
  }));
  const faq = c.faq.map(([question, answer]) => ({ question: fill(question, f), answer: fill(answer, f) }));
  const answer = fill(c.a, f);
  const words = [answer, ...sections.flatMap((s) => s.paragraphs), ...faq.flatMap((x) => [x.question, x.answer])].join(" ");
  return {
    def, locale, title: fill(c.t, f), seoTitle: fill(c.s, f), description: fill(c.d, f), answer, sections, faq,
    related: relatedLinks(def, locale, ui, titlesFor(locale)), ui,
    // CJK text has no spaces: count characters / 2 as a word proxy.
    words: locale === "zh-cn" || locale === "ja" ? Math.round(words.replace(/\s/g, "").length / 2) : words.split(/\s+/).length,
  };
}

export const ALL_LOCALES = LOCALE_CODES;
