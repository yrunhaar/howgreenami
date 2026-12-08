"use client";

import provenance from "@/generated/provenance.json";
import { SourceBadge } from "@family/ui/SourceBadge";
import { useDictionary } from "./LanguageProvider";

type DatasetId = keyof typeof provenance;

/** One SourceBadge per dataset id (source, data year, last update), read from generated provenance. */
export default function DatasetBadges({ ids }: { readonly ids: readonly DatasetId[] }) {
  const t = useDictionary();
  return (
    <div className="mt-6" data-dataset-badges>
      {ids.map((id) => {
        const p = provenance[id];
        return (
          <SourceBadge
            key={id}
            source={p.label}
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
