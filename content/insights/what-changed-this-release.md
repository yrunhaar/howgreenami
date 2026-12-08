---
slug: what-changed-this-release
title: "What moved in the latest emissions data (December 2026 release)"
description: "Seven datasets were loaded on 8 December 2026: 2,542 country-year CO₂ rows to 2023, grid intensity for 199 places in 2025, and a UK factors update from 2024 to 2026."
type: BlogPosting
dataYear: 2026
bindings: src/generated/changelog.json, status.json, provenance.json, edgar-divergence.json
links: [/changelog, /data, /methodology, /how-much-do-i-pollute]
---

# What moved in the latest emissions data (December 2026 release)

**In short:** this is our first full release, so most entries in the [changelog](/changelog) read "added" rather than "changed". On 8 December 2026 we loaded seven public datasets: **2,542 rows** of territorial CO₂ (latest year 2023), **199 rows** of electricity carbon intensity (2025), **121 rows** of consumption-based CO₂ (2025 vintage), **38** food footprints (2010), **203 rows** of an independent CO₂ cross-check (2024), and two UK government sets. Two of them changed in a way worth explaining.

## What is in the release
| Dataset | Publisher | Latest year | Rows | Change logged |
|---|---|---|---|---|
| Territorial CO₂ | Global Carbon Project via Our World in Data | 2023 | 2,542 | added |
| Consumption-based CO₂ | Global Carbon Project via Our World in Data | 2025 vintage | 121 | added |
| Electricity carbon intensity | Ember via Our World in Data | 2025 | 199 | added |
| Food footprints | Poore & Nemecek (2018) via Our World in Data | 2010 | 38 | added |
| CO₂ per person cross-check | EDGAR via World Bank | 2024 | 203 | added |
| UK conversion factors | UK DESNZ | 2026 | 15 | new vintage (e2024 to e2026), 0 values changed |
| UK diet footprints | Scarborough et al., Nature Food | 2023 | 6 | revised, 6 values changed |

*Source: our own changelog, generated 8 Dec 2026. "Vintage" is the edition of a dataset; a row count is the number of country-year or item rows we hold.*

Publishers use "year" differently: some mean the year of the data, others the year of the edition. The consumption-based set is labelled 2025 because of its edition; its country values in our files are for 2024. Where this matters on a page, we state the data year next to the number.

## Two things that changed
**UK conversion factors, 2024 edition to 2026 edition.** DESNZ publishes new factors each year. We loaded the 2026 edition on top of 2024: 15 factors for cars, flights, heating and public transport, and our comparison logged **0** value changes between the two vintages. A zero is only as good as the comparison, so treat it as "our check found no difference in these 15 rows" and see DESNZ's own notes for what changed in its wider tables.

**UK diet footprints.** All 6 diet values were logged as revised in this run (the vintage label stayed 2023). In plain terms: we re-ingested the same study and the values differed from the first load. We do not have a published revision to point to, so do not read the 2023 diet numbers as updated by the authors.

## The independent cross-check
A single source can be wrong or can define things differently. For that reason we also load per-person CO₂ from EDGAR, the European Commission Joint Research Centre's emissions database, through the World Bank, and compare it with the Global Carbon Project series. We list **40 countries** where the two differ most, as a ratio of EDGAR to Global Carbon Project values. Among those with more than 5 million people:

| Country | GCP/OWID (t per person, 2023) | EDGAR (t per person, 2024) | Ratio |
|---|---|---|---|
| Malawi | 0.1 | 0.2 | 2.7 |
| Iraq | 3.9 | 5.2 | 1.3 |
| Vietnam | 3.3 | 4.3 | 1.3 |
| Turkmenistan | 8.6 | 10.9 | 1.3 |
| Lebanon | 3.4 | 1.9 | 0.6 |

*Source: Global Carbon Project via Our World in Data (2023) and EDGAR via World Bank (2024); ratios computed on unrounded values; the two series cover different years.*

Differences like these are expected: methods, fuel statistics and years differ, and at 0.1 t a small gap makes a big ratio. We use the cross-check to flag where a country page should be read with care, not to pick a winner.

## What it means for the numbers you see
- **Country pages:** CO₂ per person is for 2023 and rounds to one decimal.
- **Grid intensity:** the global average in this release is 458 g CO₂ per kWh (2025).
- **World CO₂:** 4.67 t per person (2023) from the same Global Carbon Project series.
- **Flights and heating:** UK factors, 2026 edition.

When a publisher releases new data, we reload it, compare it with the old vintage and add an entry to the changelog. A page that uses a changed number updates on its own, and this post type is generated from that log.

## FAQ
**Why does so much say "added"?** Because this is the first load of each dataset in the new site. Future releases will show "revised" and "new vintage" entries.

**Where can I see each dataset's source and licence?** On the [data page](/data).

**Can I rely on these for research?** Use the original publishers for citations; we link to each one.

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (accessed 8 Dec 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
