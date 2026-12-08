import { IntentLanding } from "@family/ui/IntentLanding";
import { PullQuote } from "@family/ui/PullQuote";
import type { LocaleCode } from "@family/i18n/locales";
import { SITE_URL } from "@/site.config";
import { resolveLanding } from "@/lib/landings";
import { QUOTES } from "@/lib/quotes";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { SEO_META } from "@/lib/i18n/seo-meta";
import LandingCalculator from "@/components/LandingCalculator";

export default function LandingPage({ slug, locale }: { readonly slug: string; readonly locale: LocaleCode }) {
  const l = resolveLanding(slug, locale);
  return (
    <IntentLanding
      locale={locale} siteUrl={SITE_URL} path={`/${slug}`} brand={SEO_META[locale].brand} homeLabel={l.ui.home} title={l.title} description={l.description}
      category="EducationalApplication" answer={l.answer} calculator={<LandingCalculator country={l.def.country} preset={l.def.preset} />}
      sections={l.sections} faqHeading={l.ui.faq} faq={l.faq} relatedHeading={l.ui.related} related={l.related}
      footer={l.def.quote ? <PullQuote {...QUOTES[l.def.quote]} sourceLabel={HOME_COPY[locale].sourceLabel} /> : undefined}
    />
  );
}
