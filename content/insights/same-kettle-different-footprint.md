---
slug: same-kettle-different-footprint
title: "Same kettle, different footprint: how clean is your country's electricity?"
description: "A kilowatt-hour in Norway came with 28 g of CO₂ in 2025; in Poland, 589 g. Why your grid can matter more than your habits, with data for 200 countries."
type: BlogPosting
dataYear: 2025
bindings: src/generated/countries.json (gridIntensityGCO2PerKWh, gridYear), world.json (gridIntensity)
links: [/how-much-do-i-pollute, /electric-cars, /heating, /norway, /poland, /united-kingdom, howaffordable.org/insights/square-metres-per-salary]
---

# Same kettle, different footprint: how clean is your country's electricity?

**In short:** the same electric appliance can have a footprint more than 20 times larger depending on
where you plug it in. In 2025 a kilowatt-hour of electricity in Norway came with about **28 g** of CO₂,
in France **41 g**, in the United Kingdom **217 g**, in Germany **330 g** and in Poland **589 g**. The
world average was about **458 g**.

## What "grid intensity" means
Every unit of electricity is generated somewhere: a hydro dam, a wind farm, a nuclear plant, a gas or
coal power station. *Carbon intensity* is the average amount of CO₂ emitted for each kilowatt-hour
(kWh) the grid supplies over a year. It is measured in grams of CO₂ per kWh. The figures here come from
Ember, an energy think tank that compiles generation data for almost every country, published through
Our World in Data.

A grid running mostly on hydro, nuclear, wind and solar has a low intensity. A grid that burns a lot of
coal has a high one, because coal releases more CO₂ per unit of electricity than any other common fuel.

## The range is enormous
| Country | g CO₂ per kWh (2025) |
|---|---|
| Norway | 28 |
| Sweden | 35 |
| Switzerland | 39 |
| France | 41 |
| Brazil | 110 |
| United Kingdom | 217 |
| Netherlands | 254 |
| Italy | 285 |
| Germany | 330 |
| United States | 384 |
| Japan | 477 |
| China | 525 |
| Australia | 525 |
| Poland | 589 |
| India | 670 |
| South Africa | 699 |
| **World** | **458** |

*Source: Ember via Our World in Data, 2025. All countries on the [electricity rankings](/rankings/grid-intensity).*

The cleanest grids in the data are not only rich countries: Lesotho (21 g), Ethiopia (23 g), Bhutan,
Costa Rica and Nepal (24 g each) all run almost entirely on hydropower. At the other end, Turkmenistan
(1,306 g), Uzbekistan (1,000 g) and Bahrain (902 g) rely heavily on fossil fuels.

## What it means for a household
Take a household that uses 3,000 kWh of electricity a year, a common figure for a European home
without electric heating. Multiply by the grid intensity:

| Where | Yearly CO₂ from that electricity |
|---|---|
| Norway | about 84 kg |
| France | about 123 kg |
| United Kingdom | about 650 kg |
| Germany | about 990 kg |
| Poland | about 1.8 tonnes |

*Illustrative calculation: 3,000 kWh × 2025 grid intensity. Your own figure depends on your use and supplier.*

That is the same fridge, the same lights, the same kettle. The difference is entirely in how the
electricity was made. For context, the world average footprint is about 4.7 tonnes of CO₂ per person a
year, so in a coal-heavy grid household electricity alone can be a large slice of it.

## Why it matters for the big decisions
Grid intensity changes the answer to the questions people ask us most:

- **Is an electric car greener?** The grid decides most of the answer, because charging is the EV's
  main source of emissions in use. An EV driving 15,000 km a year at roughly 18 kWh per
  100 km uses about 2,700 kWh: around 76 kg of CO₂ in Norway and about 1.6 tonnes in Poland. Our
  [electric car calculator](/electric-cars) runs this for your country.
- **Heat pump or gas boiler?** A heat pump delivers several units of heat for each unit of
  electricity, so it can beat a gas boiler even where the grid is far from clean. The [heating
  calculator](/heating) shows the break-even point for your country.
- **Does saving electricity matter?** Yes, everywhere, but how much depends on the grid. In Norway,
  your biggest footprint items are almost certainly elsewhere (travel, food, goods).

## What you can and cannot change
You cannot choose your country's power stations. That is a collective decision, made through energy
policy and investment. What you can do is know where your own footprint really comes from. On a clean
grid, focus on flights, driving and diet. On a coal-heavy grid, electricity, heating and the switch to
efficient electric appliances matter more, and green tariffs and rooftop solar can make a real
difference.

Grids also change, often faster than household habits. When Ember publishes new figures, this post and every country page update
automatically, and the change is logged in our [changelog](/changelog).

## FAQ
**Does a "green tariff" make my electricity zero-carbon?** It depends on the tariff. Physically you use
the same grid mix as your neighbours; a good tariff funds additional clean generation.

**Why use yearly averages rather than real-time data?** Yearly averages are available for almost every
country and are what footprint calculators use. Real-time intensity varies by hour and is useful for
timing flexible use.

**Is nuclear counted as low-carbon?** Yes. Its operating emissions per kWh are very low.

## Sources
1. Ember, carbon intensity of electricity generation, via Our World in Data, https://ourworldindata.org/grapher/carbon-intensity-electricity (accessed 8 Dec 2026).
2. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
3. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
