"use client";

import { fmtNumber } from "@family/lib/format";
import { ACTIVITY_COMMON } from "@/lib/i18n/content/activity-common";
import { ACTIVITY_TRANSPORT } from "@/lib/i18n/content/activity-transport";
import { interpolate } from "@/lib/i18n/dictionary";
import { useLanguage } from "./LanguageProvider";
import { ActivityPage, Bar, Bullets, Sec, SourceList, TableCard } from "./ActivityParts";
import { DATA_YEARS } from "@/lib/i18n/content/years";
import {
  CAR_KG_CO2_PER_KM,
  TRANSIT_KG_CO2_PER_KM,
  FLIGHT_KG_CO2_PER_KM,
} from "@/data/emission-factors";

export default function ActivityTransport() {
  const { locale } = useLanguage();
  const c = ACTIVITY_TRANSPORT[locale];
  const k = ACTIVITY_COMMON[locale];
  const [nRf, nMed, nShort, nAvg, nSplit] = c.notes;
  const rows = [
    { label: c.modes[0], kgPerKm: FLIGHT_KG_CO2_PER_KM.long, note: nRf },
    { label: c.modes[1], kgPerKm: FLIGHT_KG_CO2_PER_KM.medium, note: nMed },
    { label: c.modes[2], kgPerKm: FLIGHT_KG_CO2_PER_KM.short, note: nShort },
    { label: c.modes[3], kgPerKm: CAR_KG_CO2_PER_KM.petrol, note: nAvg },
    { label: c.modes[4], kgPerKm: CAR_KG_CO2_PER_KM.petrol / 4, note: nSplit },
    { label: c.modes[5], kgPerKm: CAR_KG_CO2_PER_KM.plugin_hybrid, note: "DESNZ" },
    { label: c.modes[6], kgPerKm: CAR_KG_CO2_PER_KM.hybrid, note: "DESNZ" },
    { label: c.modes[7], kgPerKm: TRANSIT_KG_CO2_PER_KM.bus, note: "DESNZ" },
    { label: c.modes[8], kgPerKm: TRANSIT_KG_CO2_PER_KM.taxi, note: "DESNZ" },
    { label: c.modes[9], kgPerKm: TRANSIT_KG_CO2_PER_KM.rail, note: nAvg },
    { label: c.modes[10], kgPerKm: TRANSIT_KG_CO2_PER_KM.metro, note: "DESNZ" },
  ].sort((a, b) => b.kgPerKm - a.kgPerKm);
  const max = rows[0].kgPerKm;
  return (
    <ActivityPage h1={c.h1} intro={c.intro}>
      <Sec h2={c.h2}>
        <TableCard heads={[c.mode, c.unit, k.relative]}>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-hairline/50 last:border-b-0">
              <td className="py-3 px-4"><div className="text-fg">{r.label}</div><div className="text-xs text-fg-muted">{r.note}</div></td>
              <td className="py-3 px-4 text-right tabular-nums font-semibold">{fmtNumber(locale, r.kgPerKm, 3)}</td>
              <td className="py-3 px-4 w-1/3"><Bar pct={(r.kgPerKm / max) * 100} /></td>
            </tr>
          ))}
        </TableCard>
      </Sec>
      <Sec h2={c.shiftH}>
        <Bullets items={c.bullets} />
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
