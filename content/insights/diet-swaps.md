---
slug: diet-swaps
title: "Which food swaps actually matter?"
description: "A kilogram of beef from a beef herd emits about 99 kg of CO₂e; a kilogram of peas about 1 kg. A ranking of 38 foods and what a diet change is worth in a year."
type: BlogPosting
dataYear: "2010 (food footprints), 2023 (diets)"
bindings: src/generated/factors.json (food[], diet.*)
links: [/diet, /how-much-do-i-pollute, /insights/what-2-3-tonnes-looks-like, /methodology]
---

# Which food swaps actually matter?

**In short:** the footprint of food varies by a factor of 100 between products. In the data we use, a kilogram of beef from a beef herd comes with **99.5 kg of CO₂e**, lamb **39.7 kg**, cheese **23.9 kg**, poultry **9.9 kg**, tofu **3.2 kg** and peas **1.0 kg** (Poore & Nemecek, 2018, via Our World in Data; values for 2010). Over a year, UK diets range from **3.7 t CO₂e** for a high-meat diet to **0.9 t** for a vegan one (Scarborough et al., 2023).

## What "kg CO₂e per kg of food" means
CO₂e (carbon dioxide equivalent) puts methane, nitrous oxide and CO₂ on one scale. The footprint covers the whole supply chain: land use change, farming, processing, transport, retail and packaging. Poore and Nemecek pooled data from 38,700 commercially viable farms in 119 countries; Our World in Data publishes the averages. Values are global averages for a reference year of about 2010, so a particular farm or country can differ by a lot.

## The ranking
| Food | kg CO₂e per kg |
|---|---|
| Beef (beef herd) | 99.5 |
| Dark chocolate | 46.7 |
| Lamb and mutton | 39.7 |
| Beef (dairy herd) | 33.3 |
| Coffee | 28.5 |
| Prawns (farmed) | 26.9 |
| Cheese | 23.9 |
| Fish (farmed) | 13.6 |
| Pig meat | 12.3 |
| Poultry | 9.9 |
| Eggs | 4.7 |
| Rice | 4.5 |
| Tofu | 3.2 |
| Milk | 3.2 |
| Oatmeal | 2.5 |
| Wheat and rye | 1.6 |
| Soy milk | 1.0 |
| Peas | 1.0 |
| Bananas | 0.9 |
| Potatoes | 0.5 |
| Apples | 0.4 |

*Source: Poore & Nemecek (2018) via Our World in Data, 2010; 21 of 38 foods shown.*

Two cautions. First, this is per kilogram of product, not per portion or per gram of protein. A kilogram of chocolate or coffee is far more than anyone eats in a week, while a kilogram of potatoes is normal. Second, "beef" is two numbers: meat from a beef herd (99.5) and beef that is a by-product of dairy (33.3), because beef from the dairy herd is a by-product of milk production.

## Swaps, worked out
Ratios from the table, per kilogram of product:
- **Beef (beef herd) to poultry:** about 10 times lower (99.5 vs 9.9).
- **Beef (beef herd) to tofu:** about 31 times lower (99.5 vs 3.2).
- **Cow's milk to soy milk:** about 3 times lower (3.2 vs 1.0).
- **Cheese to eggs:** about 5 times lower (23.9 vs 4.7).
- **Rice to potatoes:** about 10 times lower (4.5 vs 0.5).

A 100 g beef portion is about 10 kg CO₂e on these numbers; a 100 g chicken portion is about 1 kg. Swapping one beef meal a week for poultry would save roughly 9 kg CO₂e a week, or about 470 kg a year if kept up. That is our arithmetic, assuming 100 g portions.

## Is local food the answer?
Our World in Data, drawing on the same Poore and Nemecek dataset, finds that transport is a very small share of food emissions: less than 10% for most foods and 0.5% for beef from beef herds. What you eat matters far more than how far it travelled.

## Whole diets
A UK study of the diets of vegans, vegetarians, fish-eaters and meat-eaters (Scarborough et al., Nature Food, 2023) gives the footprint per person per year:

| Diet | t CO₂e per person per year |
|---|---|
| High meat | 3.74 |
| Medium meat | 2.57 |
| Low meat | 1.96 |
| Pescatarian | 1.73 |
| Vegetarian | 1.52 |
| Vegan | 0.90 |

*Source: Scarborough et al., 2023, UK adults.*

Going from high meat to medium saves 1.2 t, to low meat 1.8 t and to vegetarian 2.2 t. A vegan diet is about four times lower than a high-meat one. For scale, the world average CO₂ per person is 4.67 t a year (2023), and our illustrative 1.5 °C-aligned level is 2.3 t. Diet is among the largest parts of a personal footprint we can see in our [calculator](/diet), though not the only one.

## What to do with this
- **Biggest lever:** the amount of beef and lamb, then cheese and other red meat. Moving from the high-meat to the low-meat row is worth more than any swap among vegetables.
- **Smaller levers:** replacing dairy milk, rice or eggs with lower-footprint alternatives saves less per kilogram, but adds up for products you eat daily.
- **Not a lever:** buying local alone, according to OWID's reading of the data.

None of this is a rule. Food is culture, health and money as well as carbon.

## FAQ
**Why is the data from 2010?** The Poore and Nemecek study pooled farm data for a reference year around 2010; there is no newer global dataset of the same scope in our release. See our [methodology](/methodology).

**Does organic or free-range change this?** Averages here do not separate them.

**Is plant-based always lower?** Not always. Per kilogram, some plant foods (coffee, dark chocolate) are higher than some animal foods.

## Sources
1. Poore & Nemecek (2018), via Our World in Data, Food footprints, https://ourworldindata.org/grapher/food-footprints (accessed 8 Dec 2026).
2. Our World in Data, Environmental impacts of food production, https://ourworldindata.org/environmental-impacts-of-food (accessed 8 Dec 2026).
3. Our World in Data, You want to reduce the carbon footprint of your food? Focus on what you eat, not whether your food is local, https://ourworldindata.org/food-choice-vs-eating-local (accessed 8 Dec 2026).
4. Scarborough et al., Vegans, vegetarians, fish-eaters and meat-eaters in the UK show discrepant environmental impacts, Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
5. Our World in Data, Food: greenhouse gas emissions across the supply chain, https://ourworldindata.org/food-ghg-emissions (accessed 8 Dec 2026).
6. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
