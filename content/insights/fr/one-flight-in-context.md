---
slug: one-flight-in-context
title: "Un vol long-courrier, en mois de chauffage du logement"
description: "Un Londres-New York aller-retour émet environ 1,7 t de CO₂e : 7 à 14 mois de chauffage au gaz selon le logement, et 74 % d'une année à 2,3 t."
type: BlogPosting
dataYear: 2026
bindings: src/generated/factors.json (desnz.flight_long_kg_km, flight_short_kg_km, flight_intl_avg_kg_km, heat_gas_kg_kwh, transit_rail_kg_km), world.json (perCapitaCO2)
links: [/flights, /heating, /transport, /how-much-do-i-pollute, /insights/what-2-3-tonnes-looks-like]
---

# Un vol long-courrier, en mois de chauffage du logement

**In short:** d'après les facteurs du gouvernement britannique pour 2026, un aller-retour entre Londres et New York représente environ **1,7 tonne de CO₂e par passager**. C'est l'équivalent du CO₂e émis en brûlant environ **9 300 kWh de gaz** pour le chauffage. Pour un logement qui consomme 12 000 kWh de gaz par an, cela représente environ **9 mois** de chauffage. C'est aussi environ **36 %** du CO₂ annuel moyen mondial par personne (4,67 t, 2023) et environ **74 %** de notre niveau illustratif de 2,3 t.

## Comment nous avons obtenu ce chiffre
Le ministère britannique de la Sécurité énergétique et de la Neutralité carbone (DESNZ) publie des facteurs de conversion qui transforment une activité en kilogrammes de CO₂e. Les facteurs 2026 de nos données sont les suivants :

| Activité | kg de CO₂e par unité |
|---|---|
| Vol long-courrier, par passager-km | 0,15282 |
| Vol international moyen, par passager-km | 0,14253 |
| Vol court-courrier, par passager-km | 0,12786 |
| Chauffage au gaz, par kWh | 0,18231 |
| Train, par passager-km | 0,03092 |

*Source : DESNZ, Greenhouse gas reporting: conversion factors 2026 (Royaume-Uni).*

Londres-New York représente environ 5 570 km sur le trajet le plus court (notre approximation, arrondie). Un aller-retour fait environ 11 140 km, donc :

**11 140 km × 0,15282 kg par km = environ 1 700 kg de CO₂e**, soit 1,7 t.

Nous utilisons le facteur tel que publié, sans ajustement supplémentaire. La méthodologie du DESNZ explique comment la distance et les effets autres que le CO₂ en altitude sont traités dans chaque jeu de facteurs ; lisez-la avant de comparer notre chiffre à celui d'un autre calculateur.

## En mois de chauffage du logement
Un kilowattheure de chaleur au gaz s'accompagne de 0,18231 kg de CO₂e avec le même jeu de facteurs. Ainsi, 1 700 kg de CO₂e équivalent à 1 700 ÷ 0,18231 = environ 9 300 kWh de gaz. Les logements consomment des quantités très différentes ; voici donc la comparaison pour trois consommations annuelles de gaz :

| Consommation annuelle du logement | Par mois | Le vol équivaut à |
|---|---|---|
| 8 000 kWh | environ 670 kWh | environ 14 mois |
| 12 000 kWh | environ 1 000 kWh | environ 9 mois |
| 16 000 kWh | environ 1 330 kWh | environ 7 mois |

*Calcul illustratif : 9 300 kWh divisés par la consommation mensuelle. Consultez votre propre facture pour votre consommation.*

Cette comparaison donne un ordre de grandeur, non un verdict : on prend l'avion pour travailler, pour étudier et pour voir sa famille, et les logements ont besoin de chaleur.

## Au regard d'une année entière
- **Moyenne mondiale :** 1,7 t représente environ 36 % des 4,67 t de CO₂ émises par personne en 2023 (Global Carbon Project via Our World in Data).
- **Niveau de 2,3 t :** environ 74 % de notre niveau illustratif compatible avec 1,5 °C, en un seul voyage. Voir [à quoi ressemble une année à 2,3 tonnes](/insights/what-2-3-tonnes-looks-like).
- **Train :** la même distance au facteur ferroviaire représenterait environ 344 kg, soit un cinquième. Personne ne peut aller à New York en train ; c'est donc une illustration des facteurs, non un conseil.

## Les vols plus courts
Par kilomètre, les vols court-courriers ont un facteur plus faible (0,128) que les long-courriers (0,153), mais les passagers les effectuent en général sur de plus courtes distances. Un vol court-courrier aller simple de 1 000 km représente environ 128 kg ; la même distance en train, environ 31 kg avec ces facteurs. Pour les liaisons où un train existe, la différence de facteur est de un à quatre.

## Ce que nous ne pouvons pas vous dire
- Votre classe de siège, l'appareil, le taux de remplissage et l'itinéraire modifient le chiffre réel. Les facteurs sont des moyennes.
- Les effets de l'aviation autres que le CO₂ (comme les traînées de condensation) sont traités différemment selon les méthodes. Celles qui les incluent peuvent donner un chiffre plus élevé que le nôtre. Nous le signalons plutôt que de choisir un multiplicateur.
- Les facteurs sont britanniques. Ils sont largement utilisés à l'international, mais ils ne constituent pas la mesure d'un vol en particulier.

## FAQ
**L'avion est-il le plus gros poste d'une empreinte personnelle ?** Pour certaines personnes, oui ; pour la plupart, c'est l'un des postes importants, avec l'énergie du logement, la conduite et l'alimentation. Notre [calculateur](/how-much-do-i-pollute) classe les vôtres.

**L'achat de compensations annule-t-il le vol ?** Nous ne modélisons pas les compensations ; leur qualité varie fortement.

**Pourquoi les facteurs britanniques ?** Le DESNZ publie chaque année un jeu ouvert sous Open Government Licence, que nous pouvons réutiliser avec mention de la source.

## Sources
1. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
2. UK DESNZ, Government conversion factors for company reporting (collection and methodology), https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting (accessed 8 Dec 2026).
3. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
4. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (accessed 8 Dec 2026).
5. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-and-greenhouse-gas-emissions (accessed 8 Dec 2026).
6. Our World in Data, Emissions by sector, https://ourworldindata.org/emissions-by-sector (accessed 8 Dec 2026).
