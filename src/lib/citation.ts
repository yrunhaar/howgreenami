import provenance from "@/generated/provenance.json";
import type { Citation } from "@family/ui/SourceBadge";
import type { LocaleCode } from "@family/i18n/locales";
import { provenanceLabel } from "@/lib/i18n/provenance-labels";

type ProvenanceKey = keyof typeof provenance;

/** Citation for the SourceBadge "cite" popover, derived from the generated provenance registry. */
export function citationFor(key: ProvenanceKey, locale: LocaleCode = "en"): Citation {
  const p = provenance[key];
  const publisher = p.label.split(/ via | \/ |, /)[0] ?? p.label;
  return { title: provenanceLabel(locale, key) ?? p.label, publisher, year: p.year, url: p.url, licence: p.licence };
}
