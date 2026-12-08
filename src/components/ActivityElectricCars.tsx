"use client";

import { fmtNumber } from "@family/lib/format";
import { ACTIVITY_COMMON } from "@/lib/i18n/content/activity-common";
import { interpolate } from "@/lib/i18n/dictionary";
import { localizedCountryName } from "@/site/countries";
import { useLanguage } from "./LanguageProvider";
import { ActivityPage, Bullets, P, Sec, SourceList, TableCard } from "./ActivityParts";
import { ACTIVITY_EV } from "@/lib/i18n/content/activity-ev";
import { DATA_YEARS } from "@/lib/i18n/content/years";
import DatasetBadges from "./DatasetBadges";
import {
  CAR_KG_CO2_PER_KM,
  EV_KWH_PER_KM,
} from "@/data/emission-factors";
import {
  COUNTRIES,
  COUNTRY_CODES,
  type CountryCode,
} from "@/data/carbon-data";

const COMPARED: CountryCode[] = [
  "FR",
  "NO",
  "SE",
  "CH",
  "BR",
  "GB",
  "ES",
  "IT",
  "JP",
  "US",
  "DE",
  "CN",
  "AU",
  "IN",
  "PL",
  "ZA",
];

export default function ActivityElectricCars() {
  const { locale } = useLanguage();
  const c = ACTIVITY_EV[locale];
  const k = ACTIVITY_COMMON[locale];
  const evRows = COMPARED.map((code) => {
    const c = COUNTRIES[code];
    const evKgPerKm = EV_KWH_PER_KM * (c.gridIntensityGCO2PerKWh / 1000);
    return {
      country: c,
      evKgPerKm,
      petrolKgPerKm: CAR_KG_CO2_PER_KM.petrol,
      ratio: evKgPerKm / CAR_KG_CO2_PER_KM.petrol,
    };
  }).sort((a, b) => a.evKgPerKm - b.evKgPerKm);
  void COUNTRY_CODES;
  const first = evRows[0];
  const last = evRows[evRows.length - 1];
  const saving = (kgPerKm: number) => fmtNumber(locale, Math.round((CAR_KG_CO2_PER_KM.petrol - kgPerKm) * 12_000) / 1000, 1);
  const name = (co: (typeof evRows)[number]["country"]) => `${co.flag} ${localizedCountryName(co.code, locale, co.name)}`;
  return (
    <ActivityPage h1={c.h1} intro={c.intro}>
      <Sec h2={c.howH}>
        <P>{interpolate(c.howP1, { kwh: String(EV_KWH_PER_KM) })}</P>
        <P>{interpolate(c.howP2, { petrol: String(CAR_KG_CO2_PER_KM.petrol) })}</P>
      </Sec>
      <Sec h2={c.gridH}>
        <TableCard heads={[k.country, k.grid, c.evKg, c.vsPetrol]}>
          {evRows.map(({ country: co, evKgPerKm, ratio }) => (
            <tr key={co.code} className="border-b border-hairline/50 last:border-b-0">
              <td className="py-3 px-4 text-fg">{name(co)}</td>
              <td className="py-3 px-4 text-right tabular-nums text-fg-muted">{fmtNumber(locale, co.gridIntensityGCO2PerKWh)} g/kWh</td>
              <td className="py-3 px-4 text-right tabular-nums font-semibold">{fmtNumber(locale, evKgPerKm, 3)}</td>
              <td className={`py-3 px-4 text-right tabular-nums ${ratio < 0.3 ? "text-positive font-semibold" : ratio < 0.6 ? "text-accent-text font-semibold" : "text-warning"}`}>
                {interpolate(c.asMuch, { pct: (ratio * 100).toFixed(0) })}
              </td>
            </tr>
          ))}
        </TableCard>
      </Sec>
      <Sec h2={c.saveH}>
        <P>{interpolate(c.saveP, { best: name(first.country), bestT: saving(first.evKgPerKm), worst: name(last.country), worstT: saving(last.evKgPerKm) })}</P>
      </Sec>
      <Sec h2={c.cavH}>
        <Bullets items={c.bullets} />
      </Sec>
      <Sec h2={k.sources}>
        <SourceList
          items={[
            { href: "https://ourworldindata.org/grapher/carbon-intensity-electricity", label: k.ember, note: c.emberNote },
            { href: `https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-${DATA_YEARS.desnzYear}`, label: c.desnzLabel, note: c.desnzNote },
          ]}
        />
      </Sec>
      <DatasetBadges ids={["ember-grid", "desnz-factors"]} />
    </ActivityPage>
  );
}
