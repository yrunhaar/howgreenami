---
slug: one-flight-in-context
title: "One long-haul flight, in months of home heating"
description: "A London-New York return emits about 1.7 t of CO₂e on UK factors: roughly 7 to 14 months of gas heating for homes using 8,000 to 16,000 kWh a year, and about 74% of a 2.3 t year."
type: BlogPosting
dataYear: 2026
bindings: src/generated/factors.json (desnz.flight_long_kg_km, flight_short_kg_km, flight_intl_avg_kg_km, heat_gas_kg_kwh, transit_rail_kg_km), world.json (perCapitaCO2)
links: [/flights, /heating, /transport, /how-much-do-i-pollute, /insights/what-2-3-tonnes-looks-like]
---

# One long-haul flight, in months of home heating

**In short:** using UK government factors for 2026, a return flight between London and New York comes to about **1.7 tonnes of CO₂e per passenger**. That equals the CO₂e from burning about **9,300 kWh of gas** for heating. For a home that uses 12,000 kWh of gas a year, that is roughly **9 months** of heating. It is also about **36%** of the world's average annual CO₂ per person (4.67 t, 2023) and about **74%** of our illustrative 2.3 t level.

## How we got the number
The UK Department for Energy Security and Net Zero (DESNZ) publishes conversion factors that turn an activity into kilograms of CO₂e. The 2026 factors in our data are:

| Activity | kg CO₂e per unit |
|---|---|
| Long-haul flight, per passenger-km | 0.15282 |
| International average flight, per passenger-km | 0.14253 |
| Short-haul flight, per passenger-km | 0.12786 |
| Gas heating, per kWh | 0.18231 |
| Rail, per passenger-km | 0.03092 |

*Source: DESNZ, Greenhouse gas reporting: conversion factors 2026 (UK).*

London to New York is about 5,570 km along the shortest path (our approximation, rounded). A return trip is about 11,140 km, so:

**11,140 km × 0.15282 kg per km = about 1,700 kg CO₂e**, or 1.7 t.

We use the factor as published, without extra adjustment. The DESNZ methodology says how distance and non-CO₂ effects at altitude are treated in each factor set; read it before comparing our number with another calculator's.

## In months of home heating
A kilowatt-hour of gas heat comes with 0.18231 kg of CO₂e on the same factor set. So 1,700 kg of CO₂e equals 1,700 ÷ 0.18231 = about 9,300 kWh of gas. Homes use very different amounts, so here is the comparison for three annual gas uses:

| Home uses per year | Per month | The flight equals |
|---|---|---|
| 8,000 kWh | about 670 kWh | about 14 months |
| 12,000 kWh | about 1,000 kWh | about 9 months |
| 16,000 kWh | about 1,330 kWh | about 7 months |

*Illustrative arithmetic: 9,300 kWh divided by monthly use. Check your own bill for your usage.*

The comparison is one of scale, not a verdict: people fly to work, to study and to see family, and homes need heat.

## In context of a whole year
- **World average:** 1.7 t is about 36% of the 4.67 t of CO₂ per person emitted in 2023 (Global Carbon Project via Our World in Data).
- **2.3 t level:** about 74% of our illustrative 1.5 °C-aligned level, in one trip. See [what a 2.3-tonne year looks like](/insights/what-2-3-tonnes-looks-like).
- **Rail:** the same distance at the rail factor would be about 344 kg, a fifth as much. Nobody can take a train to New York, so this is an illustration of the factors, not advice.

## Shorter flights
Per kilometre, short-haul flights have a lower factor (0.128) than long-haul (0.153), but passengers usually fly them for shorter distances. A 1,000 km one-way short-haul flight is about 128 kg; the same distance by rail is about 31 kg on these factors. For routes where a train exists, the factor difference is a fourfold gap.

## What we cannot tell you
- Your seat class, aircraft, load factor and routing change the real figure. The factors are averages.
- Non-CO₂ effects of flying (such as contrails) are treated differently by different methods. Methods that include them can give a larger figure than ours. We note this rather than choose a multiplier.
- The factors are UK-based. They are widely used internationally, but they are not a measurement of any one flight.

## FAQ
**Is flying the biggest part of a personal footprint?** For some people, yes; for most it is one of several large blocks, with home energy, driving and diet. Our [calculator](/how-much-do-i-pollute) ranks yours.

**Does buying offsets cancel the flight?** We do not model offsets; quality varies widely.

**Why UK factors?** DESNZ publishes an open set every year under the Open Government Licence, which we can reuse with attribution.

## Sources
1. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
2. UK DESNZ, Government conversion factors for company reporting (collection and methodology), https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting (accessed 8 Dec 2026).
3. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
4. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (accessed 8 Dec 2026).
5. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-and-greenhouse-gas-emissions (accessed 8 Dec 2026).
6. Our World in Data, Emissions by sector, https://ourworldindata.org/emissions-by-sector (accessed 8 Dec 2026).
