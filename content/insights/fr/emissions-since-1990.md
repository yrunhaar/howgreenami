---
slug: emissions-since-1990
title: "Quels pays ont le plus réduit leurs émissions depuis 1990 ?"
description: "Le CO₂ par personne a baissé de 58 % au Royaume-Uni et augmenté de 282 % en Chine entre 1990 et 2023. Un classement de 71 pays, et les limites de ce chiffre."
type: BlogPosting
dataYear: "1990-2023"
bindings: src/generated/countries.json (history[1990, 2023].perCapitaCO2, population), world.json (history, perCapitaCO2)
links: [/how-much-do-i-pollute, /compare, /united-kingdom, /germany, /china, /united-states, /guides/production-vs-consumption-emissions]
---

# Quels pays ont le plus réduit leurs émissions depuis 1990 ?

**In short:** parmi les 71 pays de nos données comptant au moins 5 millions d'habitants et au moins 1 tonne de CO₂ par personne en 1990, le Royaume-Uni a le plus réduit son CO₂ par personne parmi les grandes économies : de **10,5 t à 4,4 t** par an (**-58 %**, de 1990 à 2023). L'Allemagne a baissé de **46 %**, les États-Unis de **29 %**. En Chine, il a augmenté de **282 %**, de 2,2 t à 8,4 t. La moyenne mondiale par personne a à peine bougé : **4,3 t en 1990, 4,7 t en 2023**.

## Comment nous l'avons mesuré
Nous utilisons le CO₂ *territorial* : le dioxyde de carbone émis à l'intérieur des frontières d'un pays par la combustion de combustibles fossiles et la fabrication de ciment. La série provient du Global Carbon Project, publiée par Our World in Data. Nous comparons **par personne** (tonnes de CO₂ par an divisées par la population), car un pays de 1,4 milliard d'habitants et un pays de 6 millions ne peuvent pas être comparés en totaux.

Pour que le classement reste pertinent, nous avons retenu les pays d'au moins 5 millions d'habitants en 2023 et d'au moins 1 t par personne en 1990. Une baisse de 0,2 t à 0,1 t fait -50 % sur le papier, mais en dit peu.

## Les plus fortes baisses
| Pays | 1990 (t par personne) | 2023 (t par personne) | Variation |
|---|---|---|---|
| Ukraine | 13,6 | 3,6 | -74 % |
| Kirghizistan | 4,3 | 1,4 | -67 % |
| Syrie | 2,9 | 1,1 | -62 % |
| Royaume-Uni | 10,5 | 4,4 | -58 % |
| Danemark | 10,4 | 4,6 | -56 % |
| Roumanie | 7,7 | 3,6 | -53 % |
| Slovaquie | 11,7 | 5,6 | -52 % |
| Finlande | 11,4 | 5,6 | -51 % |
| Tchéquie | 15,9 | 7,9 | -50 % |
| Suède | 6,7 | 3,5 | -48 % |
| Allemagne | 13,2 | 7,1 | -46 % |

*Source : Global Carbon Project via Our World in Data, CO₂ territorial par habitant, 1990 et 2023 ; 71 pays répondant aux filtres ci-dessus.*

Lisez le haut de cette liste avec prudence. À notre avis (les données n'indiquent pas les causes), les plus fortes baisses en Ukraine, au Kirghizistan et en Syrie reflètent la contraction économique après 1991 ou des conflits, et non une politique climatique. Le Royaume-Uni, le Danemark, la Suède et l'Allemagne sont des cas différents, plus susceptibles de refléter une transformation du système énergétique ; les données seules ne peuvent pas le prouver. Notre [article sur l'intensité des réseaux électriques](/insights/same-kettle-different-footprint) montre où en sont aujourd'hui les réseaux.

## Les grandes économies
| Pays | 1990 | 2023 | Variation |
|---|---|---|---|
| Royaume-Uni | 10,5 | 4,4 | -58 % |
| France | 6,9 | 4,1 | -41 % |
| Pays-Bas | 10,8 | 6,6 | -39 % |
| Italie | 7,7 | 5,3 | -31 % |
| États-Unis | 20,2 | 14,3 | -29 % |
| Espagne | 5,9 | 4,6 | -22 % |
| Canada | 16,5 | 14,0 | -15 % |
| Japon | 9,4 | 8,0 | -15 % |
| Australie | 16,2 | 14,5 | -10 % |
| Brésil | 1,5 | 2,3 | +53 % |
| Chine | 2,2 | 8,4 | +282 % |

Baisser ne veut pas dire être bas. En 2023, les États-Unis étaient encore à 14,3 t par personne, environ trois fois la moyenne mondiale et plus de six fois le niveau de 2,3 t que nous utilisons comme repère illustratif compatible avec 1,5 °C pour 2030 (voir [à quoi ressemble une année à 2,3 tonnes](/insights/what-2-3-tonnes-looks-like)).

## Les plus fortes hausses
Les émissions par personne ont le plus augmenté en Chine (+282 %), en Malaisie (+173 %, de 3,0 à 8,2 t), en Iran (+150 %), à Oman (+142 %), en Thaïlande (+131 %), en République dominicaine (+115 %) et en Corée du Sud (+96 %, de 5,7 à 11,2 t). L'atmosphère réagit au total, et le total a continué de croître : le GIEC indique des émissions mondiales de gaz à effet de serre de 59 ± 6,6 Gt d'équivalent CO₂ en 2019, soit 54 % de plus qu'en 1990.

## Ce que ce classement laisse de côté
- **Les importations.** Les chiffres territoriaux comptent les émissions là où les biens sont fabriqués, non là où ils sont achetés. Un pays peut « réduire » ses émissions en important de l'acier et de l'électronique au lieu de les produire. Notre [article sur production et consommation](/insights/made-here-or-bought-here) montre que le chiffre territorial du Royaume-Uni en 2023 (4,4 t) se situe nettement sous son chiffre fondé sur la consommation (7,1 t, 2024). Nous n'avons pas de série de consommation remontant à 1990 dans ce jeu de données ; nous ne pouvons donc pas dire quelle part de la baisse d'un pays a été délocalisée.
- **La population.** Les chiffres par personne peuvent baisser parce que la population croît plus vite que les émissions. Les totaux figurent sur chaque [page pays](/united-kingdom).
- **Les autres gaz.** Le méthane et le protoxyde d'azote, importants en agriculture, ne figurent pas dans ce classement.

## Ce qu'il faut en retenir
Les émissions par personne peuvent diminuer de moitié en 33 ans dans un pays riche. Les mêmes données montrent que la moyenne mondiale n'a pas baissé, car les hausses ailleurs compensent les baisses. Les deux sont vrais à la fois.

## FAQ
**Pourquoi 1990 ?** C'est l'année de référence utilisée dans le processus climatique de l'ONU et dans de nombreux objectifs nationaux, et la série du Global Carbon Project la couvre pour la plupart des pays.

**Le monde doit-il baisser plus vite que cela ?** Dans les trajectoires modélisées du GIEC compatibles avec 1,5 °C, les émissions nettes mondiales de gaz à effet de serre sont inférieures de 43 % [34-60 %] à leur niveau de 2019 d'ici 2030. Le CO₂ par personne dans nos données était de 4,5 t en 2020 et de 4,7 t en 2023.

## Sources
1. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
2. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
3. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
4. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
5. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (accessed 8 Dec 2026).
6. IEA, CO₂ Emissions in 2023, https://www.iea.org/reports/co2-emissions-in-2023 (accessed 8 Dec 2026).
