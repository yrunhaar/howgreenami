---
slug: what-changed-this-release
title: "Ce qui a changé dans les dernières données d'émissions (version de décembre 2026)"
description: "Sept jeux de données chargés le 8 décembre 2026 : CO₂ pays-année jusqu'en 2023, intensité des réseaux de 199 territoires et facteurs britanniques 2026."
type: BlogPosting
dataYear: 2026
bindings: src/generated/changelog.json, status.json, provenance.json, edgar-divergence.json
links: [/changelog, /data, /methodology, /how-much-do-i-pollute]
---

# Ce qui a changé dans les dernières données d'émissions (version de décembre 2026)

**In short:** il s'agit de notre première version complète ; la plupart des entrées du [journal des modifications](/changelog) indiquent donc « ajouté » plutôt que « modifié ». Le 8 décembre 2026, nous avons chargé sept jeux de données publics : **2 542 lignes** de CO₂ territorial (dernière année 2023), **199 lignes** d'intensité carbone de l'électricité (2025), **121 lignes** de CO₂ fondé sur la consommation (millésime 2025), **38** empreintes alimentaires (2010), **203 lignes** d'un contrôle croisé indépendant du CO₂ (2024) et deux jeux du gouvernement britannique. Deux d'entre eux ont changé d'une manière qui mérite explication.

## Contenu de la version
| Jeu de données | Éditeur | Dernière année | Lignes | Modification consignée |
|---|---|---|---|---|
| CO₂ territorial | Global Carbon Project via Our World in Data | 2023 | 2 542 | ajouté |
| CO₂ fondé sur la consommation | Global Carbon Project via Our World in Data | millésime 2025 | 121 | ajouté |
| Intensité carbone de l'électricité | Ember via Our World in Data | 2025 | 199 | ajouté |
| Empreintes alimentaires | Poore & Nemecek (2018) via Our World in Data | 2010 | 38 | ajouté |
| Contrôle croisé du CO₂ par personne | EDGAR via Banque mondiale | 2024 | 203 | ajouté |
| Facteurs de conversion britanniques | UK DESNZ | 2026 | 15 | nouveau millésime (e2024 à e2026), 0 valeur modifiée |
| Empreintes des régimes britanniques | Scarborough et al., Nature Food | 2023 | 6 | révisé, 6 valeurs modifiées |

*Source : notre propre journal des modifications, généré le 8 déc. 2026. Le « millésime » est l'édition d'un jeu de données ; un nombre de lignes est le nombre de lignes pays-année ou par élément que nous détenons.*

Les éditeurs emploient « année » de façons différentes : certains désignent l'année des données, d'autres l'année de l'édition. Le jeu fondé sur la consommation est étiqueté 2025 à cause de son édition ; ses valeurs par pays dans nos fichiers concernent 2024. Lorsque cela compte sur une page, nous indiquons l'année des données à côté du chiffre.

## Deux éléments ont changé
**Facteurs de conversion britanniques, de l'édition 2024 à l'édition 2026.** Le DESNZ publie de nouveaux facteurs chaque année. Nous avons chargé l'édition 2026 par-dessus celle de 2024 : 15 facteurs pour les voitures, les vols, le chauffage et les transports publics, et notre comparaison a consigné **0** modification de valeur entre les deux millésimes. Un zéro ne vaut que ce que vaut la comparaison ; lisez-le comme « notre contrôle n'a trouvé aucune différence dans ces 15 lignes », et consultez les notes du DESNZ pour ce qui a changé dans ses tableaux plus larges.

**Empreintes des régimes britanniques.** Les 6 valeurs de régime ont toutes été consignées comme révisées lors de ce chargement (l'étiquette du millésime est restée 2023). En clair : nous avons de nouveau intégré la même étude et les valeurs différaient du premier chargement. Nous n'avons pas de révision publiée à citer ; ne lisez donc pas les chiffres de régime de 2023 comme mis à jour par les auteurs.

## Le contrôle croisé indépendant
Une source unique peut se tromper ou définir les choses différemment. C'est pourquoi nous chargeons aussi le CO₂ par personne d'EDGAR, la base de données d'émissions du Centre commun de recherche de la Commission européenne, via la Banque mondiale, et nous la comparons à la série du Global Carbon Project. Nous répertorions **40 pays** où les deux diffèrent le plus, sous forme de rapport entre les valeurs d'EDGAR et celles du Global Carbon Project. Parmi ceux de plus de 5 millions d'habitants :

| Pays | GCP/OWID (t par personne, 2023) | EDGAR (t par personne, 2024) | Rapport |
|---|---|---|---|
| Malawi | 0,1 | 0,2 | 2,7 |
| Irak | 3,9 | 5,2 | 1,3 |
| Viêt Nam | 3,3 | 4,3 | 1,3 |
| Turkménistan | 8,6 | 10,9 | 1,3 |
| Liban | 3,4 | 1,9 | 0,6 |

*Source : Global Carbon Project via Our World in Data (2023) et EDGAR via Banque mondiale (2024) ; rapports calculés sur des valeurs non arrondies ; les deux séries couvrent des années différentes.*

De telles différences sont attendues : les méthodes, les statistiques de combustibles et les années diffèrent, et à 0,1 t un petit écart donne un grand rapport. Nous utilisons le contrôle croisé pour signaler les pays dont la page doit être lue avec précaution, non pour désigner un gagnant.

## Ce que cela signifie pour les chiffres affichés
- **Pages pays :** le CO₂ par personne concerne 2023 et est arrondi à une décimale.
- **Intensité du réseau :** la moyenne mondiale de cette version est de 458 g de CO₂ par kWh (2025).
- **CO₂ mondial :** 4,67 t par personne (2023), issu de la même série du Global Carbon Project.
- **Vols et chauffage :** facteurs britanniques, édition 2026.

Lorsqu'un éditeur publie de nouvelles données, nous les rechargeons, les comparons au millésime précédent et ajoutons une entrée au journal des modifications. Une page qui utilise un chiffre modifié se met à jour d'elle-même, et ce type d'article est généré à partir de ce journal.

## FAQ
**Pourquoi tant d'entrées indiquent-elles « ajouté » ?** Parce qu'il s'agit du premier chargement de chaque jeu de données dans le nouveau site. Les prochaines versions montreront des entrées « révisé » et « nouveau millésime ».

**Où voir la source et la licence de chaque jeu de données ?** Sur la [page des données](/data).

**Puis-je m'y fier pour la recherche ?** Utilisez les éditeurs d'origine pour les citations ; nous renvoyons à chacun d'eux.

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (accessed 8 Dec 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
