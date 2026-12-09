"use client";

import { fmtNumber } from "@family/lib/format";
import { ACTIVITY_COMMON } from "@/lib/i18n/content/activity-common";
import { interpolate } from "@/lib/i18n/dictionary";
import { localizedCountryName } from "@/site/countries";
import { useLanguage } from "./LanguageProvider";
import { ActivityPage, Bullets, P, Sec, SourceList, TableCard } from "./ActivityParts";
import { ACTIVITY_HEATING } from "@/lib/i18n/content/activity-heating";
import { DATA_YEARS } from "@/lib/i18n/content/years";
import DatasetBadges from "./DatasetBadges";
import { HEATING_KG_CO2_PER_KWH } from "@/data/emission-factors";
import { COUNTRIES, type CountryCode } from "@/data/carbon-data";

const COMPARED: CountryCode[] = ["FR", "NO", "SE", "CH", "GB", "DE", "PL", "US", "CA", "JP", "CN", "IN"];

export default function ActivityHeating() {
  const { locale } = useLanguage();
  const c = ACTIVITY_HEATING[locale];
  const k = ACTIVITY_COMMON[locale];
  // 12,000 kWh/yr is a typical detached-home heating load in temperate climates.
  const annualKWh = 12000;
  const desnz = interpolate(c.notes[2], { y: DATA_YEARS.desnzYear });
  const fuelRows = [
    { name: c.fuels[0], factor: 0.061, note: c.notes[0] },
    { name: c.fuels[1], factor: HEATING_KG_CO2_PER_KWH.district, note: c.notes[1] },
    { name: c.fuels[2], factor: HEATING_KG_CO2_PER_KWH.gas, note: desnz },
    { name: c.fuels[3], factor: HEATING_KG_CO2_PER_KWH.oil, note: desnz },
    { name: c.fuels[4], factor: HEATING_KG_CO2_PER_KWH.wood, note: c.notes[3] },
  ];
  return (
    <ActivityPage h1={c.h1} intro={c.intro}>
      <Sec h2={c.fuelH}>
        <P>{c.fuelP}</P>
        <TableCard heads={[c.fuel, c.kgKwh, c.perYear]}>
          {fuelRows.map((r) => (
            <tr key={r.name} className="border-b border-hairline/50 last:border-b-0">
              <td className="py-3 px-4"><div className="text-fg">{r.name}</div><div className="text-xs text-fg-muted">{r.note}</div></td>
              <td className="py-3 px-4 text-right tabular-nums text-fg-muted">{fmtNumber(locale, r.factor, 3)}</td>
              <td className="py-3 px-4 text-right tabular-nums font-semibold">{fmtNumber(locale, (r.factor * annualKWh) / 1000, 2)} t CO₂</td>
            </tr>
          ))}
        </TableCard>
      </Sec>
      <Sec h2={c.gridH}>
        <P>{c.gridP}</P>
        <TableCard heads={[k.country, k.grid, c.hpKg]}>
          {COMPARED.map((code) => {
            const co = COUNTRIES[code];
            const factor = co.gridIntensityGCO2PerKWh / 1000 / 3;
            return (
              <tr key={code} className="border-b border-hairline/50 last:border-b-0">
                <td className="py-3 px-4 text-fg"><span aria-hidden="true">{co.flag}</span> {localizedCountryName(code, locale, co.name)}</td>
                <td className="py-3 px-4 text-right tabular-nums text-fg-muted">{fmtNumber(locale, co.gridIntensityGCO2PerKWh)} g/kWh</td>
                <td className="py-3 px-4 text-right tabular-nums font-semibold">{fmtNumber(locale, factor, 3)}</td>
              </tr>
            );
          })}
        </TableCard>
      </Sec>
      <Sec h2={c.practiceH}>
        <Bullets items={c.bullets} />
      </Sec>
      <Sec h2={k.sources}>
        <SourceList
          items={[
            { href: `https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-${DATA_YEARS.desnzYear}`, label: interpolate(k.desnz, { y: DATA_YEARS.desnzYear }), note: c.desnzNote },
            { href: "https://ourworldindata.org/grapher/carbon-intensity-electricity", label: k.ember, note: c.emberNote },
          ]}
        />
      </Sec>
      <DatasetBadges ids={["ember-grid", "desnz-factors"]} />
    </ActivityPage>
  );
}
