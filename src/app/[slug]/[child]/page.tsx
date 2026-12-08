import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CountryHome from "@/components/CountryHome";
import { COUNTRIES } from "@/data/carbon-data";
import { countryMetadata } from "@/lib/page-meta";
import { resolveCountryCode, SITE_URL } from "@/lib/seo";
import { router } from "@/site.config";
import { SEO_META } from "@/lib/i18n/seo-meta";
import { getCountryBySlug } from "@/site/countries";
import { isLocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";

interface ChildPageProps {
  readonly params: Promise<{ slug: string; child: string }>;
}

export const dynamicParams = false;

/** Locale-prefixed country pages: `/{locale}/{country}` (e.g. `/de/united-states`). */
export function generateStaticParams() {
  return router.localeCountryParams();
}

export async function generateMetadata({ params }: ChildPageProps): Promise<Metadata> {
  const { slug, child } = await params;
  if (!isLocaleCode(slug) || slug === "en") return {};
  return countryMetadata(slug, child);
}

export default async function LocaleCountryPage({ params }: ChildPageProps) {
  const { slug, child } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  const code = resolveCountryCode(child);
  const siteCountry = getCountryBySlug(child);
  if (!code || !siteCountry) notFound();

  const url = `${SITE_URL}${localePath(slug, `/${child}`)}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SEO_META[slug].brand, item: `${SITE_URL}${localePath(slug, "/")}` },
      { "@type": "ListItem", position: 2, name: siteCountry.forms[slug].name, item: url },
    ],
  };

  return (
    <>
      <CountryHome country={COUNTRIES[code]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
