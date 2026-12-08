import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CountryHome from "@/components/CountryHome";
import HomeClient from "@/components/HomeClient";
import HomeTopics from "@/components/HomeTopics";
import HomeOtherWays from "@/components/HomeOtherWays";
import { COUNTRIES } from "@/data/carbon-data";
import { countryMetadata, homeMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { JsonLd } from "@family/ui/JsonLd";
import { countryBlocks, homeBlocks } from "@/lib/jsonld-site";
import CountryCrossLinks from "@/components/CountryCrossLinks";
import CountryGuides from "@/components/CountryGuides";
import { router } from "@/site.config";
import { getCountryBySlug } from "@/site/countries";

interface SlugPageProps {
  readonly params: Promise<{ slug: string }>;
}

/**
 * Dispatcher for the one dynamic segment at the root. `router.resolve` decides:
 *   - a non-default locale code  -> that locale's home (`/de`)
 *   - an English country slug    -> the English country page (`/germany`)
 * Country slugs are English names, so they never collide with locale codes.
 */
export function generateStaticParams() {
  return router.rootSlugParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug]);
  if (!route) return {};
  if (route.kind === "home") return homeMetadata(route.locale);
  return route.countrySlug ? countryMetadata(route.locale, route.countrySlug) : {};
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const route = router.resolve([slug]);
  if (!route) notFound();

  if (route.kind === "home") {
    return (
      <>
        <JsonLd blocks={homeBlocks(route.locale)} />
        <HomeClient initialCountry="US" topics={<HomeTopics locale={route.locale} />} otherWays={<HomeOtherWays locale={route.locale} />} />
      </>
    );
  }

  const code = route.countrySlug ? resolveCountryCode(route.countrySlug) : null;
  const siteCountry = route.countrySlug ? getCountryBySlug(route.countrySlug) : undefined;
  if (!code || !siteCountry) notFound();

  return (
    <>
      <CountryHome country={COUNTRIES[code]} />
      <CountryGuides locale={route.locale} />
      <CountryCrossLinks slug={siteCountry.slug} locale={route.locale} />
      <JsonLd blocks={countryBlocks(route.locale, siteCountry, code)} />
    </>
  );
}
