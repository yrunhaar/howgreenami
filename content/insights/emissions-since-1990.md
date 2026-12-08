---
slug: emissions-since-1990
title: "Which countries cut their emissions most since 1990?"
description: "Per-person CO₂ fell 58% in the United Kingdom and rose 282% in China between 1990 and 2023. A ranking of 71 countries, and why a falling number is not the whole story."
type: BlogPosting
dataYear: "1990-2023"
bindings: src/generated/countries.json (history[1990, 2023].perCapitaCO2, population), world.json (history, perCapitaCO2)
links: [/how-much-do-i-pollute, /compare, /united-kingdom, /germany, /china, /united-states, /guides/production-vs-consumption-emissions]
---

# Which countries cut their emissions most since 1990?

**In short:** among the 71 countries in our data with at least 5 million people and at least 1 tonne of CO₂ per person in 1990, the United Kingdom cut its per-person CO₂ the most among large economies: from **10.5 t to 4.4 t** a year (**-58%**, 1990 to 2023). Germany fell **46%**, the United States **29%**. China's rose **282%**, from 2.2 t to 8.4 t. The world average per person barely moved: **4.3 t in 1990, 4.7 t in 2023**.

## How we measured it
We use *territorial* CO₂: the carbon dioxide released inside a country's borders from burning fossil fuels and making cement. The series comes from the Global Carbon Project, published through Our World in Data. We compare **per person** (tonnes of CO₂ per year divided by population), because a country of 1.4 billion and one of 6 million cannot be compared in totals.

To keep the ranking meaningful we kept countries with at least 5 million people in 2023 and at least 1 t per person in 1990. A drop from 0.2 t to 0.1 t is a -50% on paper but tells you little.

## The biggest falls
| Country | 1990 (t per person) | 2023 (t per person) | Change |
|---|---|---|---|
| Ukraine | 13.6 | 3.6 | -74% |
| Kyrgyzstan | 4.3 | 1.4 | -67% |
| Syria | 2.9 | 1.1 | -62% |
| United Kingdom | 10.5 | 4.4 | -58% |
| Denmark | 10.4 | 4.6 | -56% |
| Romania | 7.7 | 3.6 | -53% |
| Slovakia | 11.7 | 5.6 | -52% |
| Finland | 11.4 | 5.6 | -51% |
| Czechia | 15.9 | 7.9 | -50% |
| Sweden | 6.7 | 3.5 | -48% |
| Germany | 13.2 | 7.1 | -46% |

*Source: Global Carbon Project via Our World in Data, territorial CO₂ per capita, 1990 and 2023; 71 countries meeting the filters above.*

Read the top of this list with care. In our judgement (the data do not show causes), the largest falls in Ukraine, Kyrgyzstan and Syria reflect economic contraction after 1991 or conflict, not climate policy. The United Kingdom, Denmark, Sweden and Germany are different cases, and are more likely to reflect energy-system change; the data alone cannot prove it. Our [grid-intensity post](/insights/same-kettle-different-footprint) shows where electricity grids stand today.

## The big economies
| Country | 1990 | 2023 | Change |
|---|---|---|---|
| United Kingdom | 10.5 | 4.4 | -58% |
| France | 6.9 | 4.1 | -41% |
| Netherlands | 10.8 | 6.6 | -39% |
| Italy | 7.7 | 5.3 | -31% |
| United States | 20.2 | 14.3 | -29% |
| Spain | 5.9 | 4.6 | -22% |
| Canada | 16.5 | 14.0 | -15% |
| Japan | 9.4 | 8.0 | -15% |
| Australia | 16.2 | 14.5 | -10% |
| Brazil | 1.5 | 2.3 | +53% |
| China | 2.2 | 8.4 | +282% |

Falling is not the same as low. In 2023 the United States was still at 14.3 t per person, about three times the world average and more than six times the 2.3 t level we use as an illustrative 1.5 °C-aligned figure for 2030 (see [what a 2.3-tonne year looks like](/insights/what-2-3-tonnes-looks-like)).

## The biggest rises
Per-person emissions grew fastest in China (+282%), Malaysia (+173%, 3.0 to 8.2 t), Iran (+150%), Oman (+142%), Thailand (+131%), the Dominican Republic (+115%) and South Korea (+96%, 5.7 to 11.2 t). The atmosphere responds to the total, and the total has kept growing: the IPCC reports global greenhouse gas emissions of 59 ± 6.6 Gt CO₂-equivalent in 2019, 54% higher than in 1990.

## What this ranking leaves out
- **Imports.** Territorial figures count emissions where goods are made, not where they are bought. A country can "cut" emissions by importing steel and electronics instead of making them. Our [production vs consumption post](/insights/made-here-or-bought-here) shows that the UK's 2023 territorial figure (4.4 t) sits well below its consumption-based figure (7.1 t, 2024). We do not have a consumption series back to 1990 in this dataset, so we cannot say how much of any country's fall was offshored.
- **Population.** Per-person figures can fall because population grows faster than emissions. Totals are on each [country page](/united-kingdom).
- **Other gases.** Methane and nitrous oxide, large in agriculture, are not in this ranking.

## What to take from it
Per-person emissions can fall by half over 33 years in a wealthy country. The same data show the world average has not fallen, because rises elsewhere offset the falls. Both are true at once.

## FAQ
**Why use 1990?** It is the baseline year used in the UN climate process and in many national targets, and the Global Carbon Project series covers it for most countries.

**Does the world need to fall faster than this?** The IPCC's modelled 1.5 °C pathways have net global greenhouse gas emissions 43% [34-60%] below 2019 levels by 2030. Per-person CO₂ in our data was 4.5 t in 2020 and 4.7 t in 2023.

## Sources
1. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
2. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
3. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
4. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
5. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (accessed 8 Dec 2026).
6. IEA, CO₂ Emissions in 2023, https://www.iea.org/reports/co2-emissions-in-2023 (accessed 8 Dec 2026).
