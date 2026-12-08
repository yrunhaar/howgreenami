"use client";

import { fmtNumber } from "@family/lib/format";
import { ACTIVITY_COMMON } from "@/lib/i18n/content/activity-common";
import { ACTIVITY_DIET } from "@/lib/i18n/content/activity-diet";
import { useLanguage } from "./LanguageProvider";
import { ActivityPage, Bar, Bullets, P, Sec, SourceList, TableCard } from "./ActivityParts";
import { DIET_EMISSIONS_T_CO2_PER_YEAR } from "@/data/emission-factors";

const FOOD_KG = [60.0, 24.0, 21.0, 7.6, 6.9, 5.0, 4.5, 2.7, 2.7, 2.0, 1.4, 0.9, 0.4, 0.5, 0.3] as const;
/** index into the localized notes: highest, paddies, per litre, average, nuts */
const FOOD_NOTE: Readonly<Record<number, number>> = { 0: 0, 7: 1, 8: 2, 12: 3, 13: 3, 14: 4 };
const PATTERN_KEYS = ["heavy_meat", "medium_meat", "low_meat", "pescatarian", "vegetarian", "vegan"] as const;

export default function ActivityDiet() {
  const { locale } = useLanguage();
  const c = ACTIVITY_DIET[locale];
  const k = ACTIVITY_COMMON[locale];
  const max = Math.max(...FOOD_KG);
  const maxV = DIET_EMISSIONS_T_CO2_PER_YEAR.heavy_meat;
  return (
    <ActivityPage h1={c.h1} intro={c.intro}>
      <Sec h2={c.patH}>
        <P>{c.patP}</P>
        <div className="space-y-4 mb-6">
          {PATTERN_KEYS.map((key, i) => {
            const v = DIET_EMISSIONS_T_CO2_PER_YEAR[key];
            return (
              <div key={key}>
                <div className="flex justify-between gap-4 text-sm mb-1">
                  <span className="text-fg">{c.patterns[i]}</span>
                  <span className="tabular-nums text-fg-muted">{fmtNumber(locale, v, 1)} {c.perYear}</span>
                </div>
                <Bar pct={(v / maxV) * 100} />
              </div>
            );
          })}
        </div>
        <P>{c.patAfter}</P>
      </Sec>
      <Sec h2={c.foodH}>
        <P>{c.foodP}</P>
        <TableCard heads={[c.food, c.perKg, k.relative, k.note]}>
          {FOOD_KG.map((kg, i) => (
            <tr key={c.foods[i]} className="border-b border-hairline/50 last:border-b-0">
              <td className="py-2.5 px-4 text-fg">{c.foods[i]}</td>
              <td className="py-2.5 px-4 text-right tabular-nums font-semibold">{fmtNumber(locale, kg, 1)}</td>
              <td className="py-2.5 px-4 w-1/3"><Bar pct={(kg / max) * 100} /></td>
              <td className="py-2.5 px-4 text-right text-fg-muted text-xs">{i in FOOD_NOTE ? c.notes[FOOD_NOTE[i]] : ""}</td>
            </tr>
          ))}
        </TableCard>
      </Sec>
      <Sec h2={c.moveH}>
        <Bullets items={c.bullets} />
      </Sec>
      <Sec h2={k.sources}>
        <SourceList
          items={[
            { href: "https://www.science.org/doi/10.1126/science.aaq0216", label: c.poore, note: c.poreNote },
            { href: "https://www.nature.com/articles/s43016-023-00795-w", label: c.scar, note: c.scarNote },
          ]}
        />
      </Sec>
    </ActivityPage>
  );
}
