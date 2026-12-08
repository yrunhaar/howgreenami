import provenance from "@/generated/provenance.json";
import type { Citation } from "@family/ui/SourceBadge";

type ProvenanceKey = keyof typeof provenance;

/** Citation for the SourceBadge "cite" popover, derived from the generated provenance registry. */
export function citationFor(key: ProvenanceKey): Citation {
  const p = provenance[key];
  const publisher = p.label.split(/ via | \/ |, /)[0] ?? p.label;
  return { title: p.label, publisher, year: p.year, url: p.url, licence: p.licence };
}
