"use client";

import { DATA_YEARS } from "@/lib/i18n/content/years";
import { FLIGHT_KG_CO2_PER_KM, FLIGHT_TYPICAL_DISTANCE_KM } from "@/data/emission-factors";
import { GLOBAL_ANCHORS } from "@/data/carbon-data";
import { fmtNumber } from "@family/lib/format";
import { ACTIVITY_COMMON } from "@/lib/i18n/content/activity-common";
import { ACTIVITY_FLIGHTS } from "@/lib/i18n/content/activity-flights";
import { interpolate } from "@/lib/i18n/dictionary";
import { useLanguage } from "./LanguageProvider";
import { ActivityPage, Bullets, P, Sec, SourceList, TableCard } from "./ActivityParts";

const FLIGHT_ROUTES = [
  { from: "London", to: "Paris", distanceKm: 344, type: "short" as const },
  { from: "London", to: "Rome", distanceKm: 1432, type: "short" as const },
  { from: "Paris", to: "Athens", distanceKm: 2095, type: "medium" as const },
  { from: "London", to: "New York", distanceKm: 5567, type: "long" as const },
  { from: "London", to: "Tokyo", distanceKm: 9582, type: "long" as const },
  { from: "Sydney", to: "Singapore", distanceKm: 6293, type: "long" as const },
  { from: "Los Angeles", to: "Tokyo", distanceKm: 8800, type: "long" as const },
  { from: "Frankfurt", to: "Cape Town", distanceKm: 9648, type: "long" as const },
];

export default function ActivityFlights() {
  const { locale } = useLanguage();
  const c = ACTIVITY_FLIGHTS[locale];
  const k = ACTIVITY_COMMON[locale];
  const kg = (v: number) => `${v} ${c.unit}`;
  return (
    <ActivityPage h1={c.h1} intro={c.intro}>
      <Sec h2={c.howH}>
        <P>{c.howP}</P>
        <Bullets
          items={[
            [c.short, kg(FLIGHT_KG_CO2_PER_KM.short)],
            [c.medium, kg(FLIGHT_KG_CO2_PER_KM.medium)],
            [c.long, kg(FLIGHT_KG_CO2_PER_KM.long)],
          ]}
        />
      </Sec>
      <Sec h2={c.routesH}>
        <P>{interpolate(c.routesP, { budget: String(GLOBAL_ANCHORS.parisAligned2030) })}</P>
        <TableCard heads={[c.route, c.km, c.round, c.pct]}>
          {FLIGHT_ROUTES.map((r) => {
            const tCO2 = (r.distanceKm * 2 * FLIGHT_KG_CO2_PER_KM[r.type]) / 1000;
            const pct = Math.round((tCO2 / GLOBAL_ANCHORS.parisAligned2030) * 100);
            return (
              <tr key={`${r.from}-${r.to}`} className="border-b border-hairline/50 last:border-b-0">
                <td className="py-3 px-4 text-fg">{k.cities[r.from]} ↔ {k.cities[r.to]}</td>
                <td className="py-3 px-4 text-right tabular-nums text-fg-muted">{fmtNumber(locale, r.distanceKm)}</td>
                <td className="py-3 px-4 text-right tabular-nums font-semibold">{fmtNumber(locale, tCO2, 2)} t CO₂e</td>
                <td className="py-3 px-4 text-right tabular-nums text-fg-muted">{pct}%</td>
              </tr>
            );
          })}
        </TableCard>
      </Sec>
      <Sec h2={c.whyH}>
        <P>{c.whyP1}</P>
        <P>{c.whyP2}</P>
      </Sec>
      <Sec h2={c.trainH}>
        <P>{c.trainP}</P>
      </Sec>
      <Sec h2={k.sources}>
        <SourceList
          items={[
            { href: `https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-${DATA_YEARS.desnzYear}`, label: interpolate(k.desnz, { y: DATA_YEARS.desnzYear }), note: c.desnzNote },
            { href: "https://ourworldindata.org/travel-carbon-footprint", label: k.owidTravel, note: c.owidNote },
          ]}
        />
      </Sec>
    </ActivityPage>
  );
}
