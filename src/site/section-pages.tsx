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
import type { ContentSection } from "@/site.config";
import { JsonLd } from "@family/ui/JsonLd";
import { catalogBlock } from "@/lib/jsonld-site";
import MethodologyDataSection from "@/components/MethodologyDataSection";
import AboutV2 from "@/lib/about";

const CONTENT: Readonly<Record<ContentSection, ComponentType>> = {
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

/** The body of a section page in any locale: breadcrumb, optional dataset schema, content. */
export default function SectionPage({ section, locale }: Readonly<{ section: ContentSection; locale: LocaleCode }>) {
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
      {section === "methodology" && <JsonLd blocks={[catalogBlock(locale, "/methodology", seo.sections.methodology[0], seo.sections.methodology[1])]} />}
      {section === "about" ? <AboutV2 locale={locale} /> : <Content />}
      {section === "methodology" && <MethodologyDataSection locale={locale} />}
    </>
  );
}
