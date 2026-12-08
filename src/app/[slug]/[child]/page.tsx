import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CountryHome from "@/components/CountryHome";
import { COUNTRIES } from "@/data/carbon-data";
import { countryMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { router } from "@/site.config";
import { JsonLd } from "@family/ui/JsonLd";
import { countryBlocks } from "@/lib/jsonld-site";
import CountryCrossLinks from "@/components/CountryCrossLinks";
import CountryGuides from "@/components/CountryGuides";
import { getCountryBySlug } from "@/site/countries";
import { isLocaleCode } from "@family/i18n/locales";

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

  return (
    <>
      <CountryHome country={COUNTRIES[code]} />
      <CountryGuides locale={slug} />
      <CountryCrossLinks slug={siteCountry.slug} locale={slug} />
      <JsonLd blocks={countryBlocks(slug, siteCountry, code)} />
    </>
  );
}
