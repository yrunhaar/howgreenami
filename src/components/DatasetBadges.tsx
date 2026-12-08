"use client";

import provenance from "@/generated/provenance.json";
import { SourceBadge } from "@family/ui/SourceBadge";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { provenanceLabel } from "@/lib/i18n/provenance-labels";

type DatasetId = keyof typeof provenance;

/** One SourceBadge per dataset id (source, data year, last update), read from generated provenance. */
export default function DatasetBadges({ ids }: { readonly ids: readonly DatasetId[] }) {
  const t = useDictionary();
  const { locale } = useLanguage();
  return (
    <div className="mt-6" data-dataset-badges>
      {ids.map((id) => {
        const p = provenance[id];
        return (
          <SourceBadge
            key={id}
            source={provenanceLabel(locale, id) ?? p.label}
            year={p.year}
            updated={p.updated}
            href={p.url}
            labels={{ source: t.country.sourceLabel, updated: t.country.updatedLabel }}
          />
        );
      })}
    </div>
  );
}
