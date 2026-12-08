/** howgreenami JSON-LD block sets, built from the family builders. */
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { SITES } from "@family/sites";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { breadcrumbList, dataCatalog, dataset, organization, webSite, type DatasetInput, type JsonLdBlock } from "@family/seo/jsonld";
import type { Country } from "@family/i18n/countries";
import type { CatalogEntry } from "@family/seo/catalog";
import { COUNTRIES, isCountryCode } from "@/data/carbon-data";
import { CATALOG, catalogEntry } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { COUNTRY_DATASET_DESCRIPTION, provenanceLabel } from "@/lib/i18n/provenance-labels";

const SITE = SITES.howgreenami;

export function datasetInput(e: CatalogEntry, overrides: Partial<DatasetInput> = {}, locale: LocaleCode = "en"): DatasetInput {
  const label = provenanceLabel(locale, e.id);
  return {
    name: label ?? e.title, description: label ?? e.metric, url: `${SITE_URL}/data#${e.id}`, sourceUrl: e.sourceUrl, publisher: e.publisher,
    licence: e.licence, citation: e.citation, dateModified: e.updatedAt, temporalCoverage: `/${e.latestYear}`, ...overrides,
  };
}

export function homeBlocks(locale: LocaleCode): JsonLdBlock[] {
  const meta = getDictionary(locale).meta;
  return [
    webSite({ name: meta.siteTitle, url: `${SITE_URL}${localePath(locale, "/")}`, inLanguage: LOCALES[locale].bcp47, description: meta.homeDescription }),
    organization({ name: SITE.brand, url: SITE_URL, logo: `${SITE_URL}${SITE_OG_IMAGE}` }),
  ];
}

export function sectionBlocks(locale: LocaleCode, section: string, title: string): JsonLdBlock[] {
  return [breadcrumbList([
    { name: DATA_PAGES[locale].home, url: `${SITE_URL}${localePath(locale, "/")}` },
    { name: title, url: `${SITE_URL}${localePath(locale, `/${section}`)}` },
  ])];
}

export function catalogBlock(locale: LocaleCode, path: string, name: string, description: string): JsonLdBlock {
  const url = `${SITE_URL}${localePath(locale, path)}`;
  return dataCatalog({ name, url, description, datasets: CATALOG.map((e) => datasetInput(e, { url: `${SITE_URL}${localePath(locale, "/data")}#${e.id}` }, locale)) });
}

export function dataPageBlocks(locale: LocaleCode): JsonLdBlock[] {
  const c = DATA_PAGES[locale].data;
  return [...sectionBlocks(locale, "data", c.h1), catalogBlock(locale, "/data", c.h1, c.description)];
}

export function countryBlocks(locale: LocaleCode, country: Country, code: string): JsonLdBlock[] {
  const form = country.forms[locale];
  const url = `${SITE_URL}${localePath(locale, `/${country.slug}`)}`;
  const entry = isCountryCode(code) ? catalogEntry("owid-co2") : undefined;
  const year = isCountryCode(code) ? COUNTRIES[code].co2Year : null;
  return [
    breadcrumbList([
      { name: DATA_PAGES[locale].home, url: `${SITE_URL}${localePath(locale, "/")}` },
      { name: form.name, url },
    ]),
    ...(entry && year !== null
      ? [dataset(datasetInput(entry, {
          name: `${form.name}: ${provenanceLabel(locale, entry.id) ?? entry.title}`,
          description: COUNTRY_DATASET_DESCRIPTION[locale].replace("{country}", form.name).replace("{year}", String(year)),
          url, spatialCoverage: form.name, inLanguage: LOCALES[locale].bcp47, temporalCoverage: `${year}/${year}`,
        }, locale))]
      : []),
  ];
}
