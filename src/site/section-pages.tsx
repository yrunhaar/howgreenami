import type { ComponentType } from "react";
import ActivityDiet from "@/components/ActivityDiet";
import ActivityElectricCars from "@/components/ActivityElectricCars";
import ActivityFlights from "@/components/ActivityFlights";
import ActivityHeating from "@/components/ActivityHeating";
import ActivityTransport from "@/components/ActivityTransport";
import AboutContent from "@/components/AboutContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CompareContent from "@/components/CompareContent";
import FaqContent from "@/components/FaqContent";
import MapContent from "@/components/MapContent";
import MethodologyContent from "@/components/MethodologyContent";
import ReportContent from "@/components/ReportContent";
import { SEO_META } from "@/lib/i18n/seo-meta";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { SITE_URL, type Section } from "@/site.config";

const CONTENT: Readonly<Record<Section, ComponentType>> = {
  compare: CompareContent,
  flights: ActivityFlights,
  diet: ActivityDiet,
  "electric-cars": ActivityElectricCars,
  map: MapContent,
  heating: ActivityHeating,
  transport: ActivityTransport,
  report: ReportContent,
  about: AboutContent,
  faq: FaqContent,
  methodology: MethodologyContent,
};

const DATASET_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Per-capita CO2 emissions and electricity grid carbon intensity",
  description:
    "Country-level per-capita CO2 (tonnes/year), total emissions, and electricity grid carbon intensity (g CO2/kWh) used by howgreenami.org.",
  url: `${SITE_URL}/methodology`,
  license: "https://creativecommons.org/licenses/by/4.0/",
  creator: {
    "@type": "Organization",
    name: "Our World in Data, Global Carbon Project, Ember, UK DEFRA",
  },
  isAccessibleForFree: true,
  keywords: ["carbon emissions", "CO2 per capita", "grid carbon intensity", "DEFRA conversion factors", "Paris-aligned target"],
  citation: [
    { "@type": "CreativeWork", url: "https://ourworldindata.org/co2-emissions", name: "Our World in Data: CO2 emissions" },
    { "@type": "CreativeWork", url: "https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2024", name: "UK DEFRA Greenhouse Gas Reporting Conversion Factors 2024" },
  ],
};

/** The body of a section page in any locale: breadcrumb, optional dataset schema, content. */
export default function SectionPage({ section, locale }: Readonly<{ section: Section; locale: LocaleCode }>) {
  const Content = CONTENT[section];
  const seo = SEO_META[locale];
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: seo.brand, path: localePath(locale, "/") },
          { name: seo.sections[section][0], path: localePath(locale, `/${section}`) },
        ]}
      />
      {section === "methodology" && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATASET_JSON_LD) }} />
      )}
      <Content />
    </>
  );
}
