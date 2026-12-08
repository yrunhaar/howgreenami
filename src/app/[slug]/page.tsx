import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CountryHome from "@/components/CountryHome";
import HomeClient from "@/components/HomeClient";
import { COUNTRIES } from "@/data/carbon-data";
import { countryMetadata, homeMetadata } from "@/lib/page-meta";
import { resolveCountryCode, SITE_URL } from "@/lib/seo";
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
    return <HomeClient initialCountry="US" />;
  }

  const code = route.countrySlug ? resolveCountryCode(route.countrySlug) : null;
  const siteCountry = route.countrySlug ? getCountryBySlug(route.countrySlug) : undefined;
  if (!code || !siteCountry) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: siteCountry.forms.en.name, item: `${SITE_URL}/${slug}` },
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
