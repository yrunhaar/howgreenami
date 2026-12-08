/** About page for howgreenami in all eight locales, rendered through the family AboutPage template. */
import { AboutPage, type AboutSection } from "@family/ui/AboutPage";
import { PullQuote } from "@family/ui/PullQuote";
import type { LocaleCode } from "@family/i18n/locales";
import { REPO_URL, SITE_OG_IMAGE, SITE_URL, publisher } from "@/site.config";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { QUOTES } from "@/lib/quotes";
import { localePath } from "@family/i18n/urls";
import { LANDING_UI } from "@/lib/landings/ui";
import { ABOUT_EN } from "./en";
import { ABOUT_ES, ABOUT_DE, ABOUT_FR, ABOUT_IT } from "./es-de-fr-it";
import { ABOUT_ZH, ABOUT_JA, ABOUT_PT } from "./zh-ja-pt";
import type { AboutCopy } from "./types";

export const ABOUT: Readonly<Record<LocaleCode, AboutCopy>> = { en: ABOUT_EN, es: ABOUT_ES, de: ABOUT_DE, fr: ABOUT_FR, "zh-cn": ABOUT_ZH, ja: ABOUT_JA, pt: ABOUT_PT, it: ABOUT_IT };
const DEFAULT_PUBLISHER = "an independent, non-commercial project";

/** The publisher comes from site.config; the localized default text is used only while the config holds the English default. */
export const publisherFor = (locale: LocaleCode): string => (publisher === DEFAULT_PUBLISHER ? ABOUT[locale].publisherDefault : publisher);

export default function AboutV2({ locale }: { readonly locale: LocaleCode }) {
  const c = ABOUT[locale];
  const year = "2026";
  const url = `${SITE_URL}${localePath(locale, "/about")}`;
  const bind = (s: string) => s.replace("{publisher}", publisherFor(locale)).replace("{repo}", REPO_URL);
  const sections: AboutSection[] = c.sections.map((s) => ({
    id: s.id, heading: s.heading, paragraphs: s.paragraphs?.map(bind), bullets: s.bullets?.map(bind),
    ...(s.id === "what-we-believe" ? { extra: <PullQuote {...QUOTES.top10} sourceLabel={c.quoteLabel} /> } : {}),
  }));
  sections.push({ id: "cite", heading: c.citeHeading, paragraphs: [c.cite.replace("{publisher}", publisherFor(locale)).replace("{year}", year).replace("{url}", url)] });
  return (
    <AboutPage
      locale={locale} siteUrl={SITE_URL} brand={SEO_META[locale].brand} homeLabel={LANDING_UI[locale].home} title={c.title} description={c.description} inShort={c.inShort}
      sections={sections} logo={`${SITE_URL}${SITE_OG_IMAGE}`} sameAs={[REPO_URL, "https://howpoorami.org", "https://howaffordable.org"]}
    />
  );
}
