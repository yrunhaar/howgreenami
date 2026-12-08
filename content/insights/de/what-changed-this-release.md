---
slug: what-changed-this-release
title: "Was sich in den jüngsten Emissionsdaten verändert hat (Ausgabe Dezember 2026)"
description: "Am 8. Dezember 2026 wurden sieben Datensätze geladen: 2.542 CO₂-Zeilen je Land und Jahr bis 2023, Netzintensität für 199 Orte (2025) und die britischen Faktoren von 2024 auf 2026 aktualisiert."
---

# Was sich in den jüngsten Emissionsdaten verändert hat (Ausgabe Dezember 2026)

**In short:** Dies ist unsere erste vollständige Ausgabe, daher lauten die meisten Einträge im [Änderungsprotokoll](/changelog) „hinzugefügt“ und nicht „geändert“. Am 8. Dezember 2026 haben wir sieben öffentliche Datensätze geladen: **2.542 Zeilen** territoriales CO₂ (neuestes Jahr 2023), **199 Zeilen** zur Kohlenstoffintensität des Stroms (2025), **121 Zeilen** konsumbasiertes CO₂ (Ausgabe 2025), **38** Fußabdrücke von Lebensmitteln (2010), **203 Zeilen** einer unabhängigen CO₂-Gegenprüfung (2024) und zwei Datensätze der britischen Regierung. Zwei davon haben sich auf eine Weise geändert, die eine Erklärung verdient.

## Was die Ausgabe enthält
| Datensatz | Herausgeber | Neuestes Jahr | Zeilen | Protokollierte Änderung |
|---|---|---|---|---|
| Territoriales CO₂ | Global Carbon Project über Our World in Data | 2023 | 2.542 | hinzugefügt |
| Konsumbasiertes CO₂ | Global Carbon Project über Our World in Data | Ausgabe 2025 | 121 | hinzugefügt |
| Kohlenstoffintensität des Stroms | Ember über Our World in Data | 2025 | 199 | hinzugefügt |
| Fußabdrücke von Lebensmitteln | Poore & Nemecek (2018) über Our World in Data | 2010 | 38 | hinzugefügt |
| CO₂-Gegenprüfung pro Person | EDGAR über Weltbank | 2024 | 203 | hinzugefügt |
| Britische Umrechnungsfaktoren | UK DESNZ | 2026 | 15 | neue Ausgabe (e2024 auf e2026), 0 Werte geändert |
| Britische Fußabdrücke von Ernährungsweisen | Scarborough et al., Nature Food | 2023 | 6 | revidiert, 6 Werte geändert |

*Quelle: unser eigenes Änderungsprotokoll, erzeugt am 8. Dez. 2026. „Ausgabe“ (Vintage) ist die Edition eines Datensatzes; die Zeilenzahl ist die Zahl der Zeilen je Land und Jahr oder je Posten, die wir führen.*

Herausgeber verwenden „Jahr“ unterschiedlich: Manche meinen das Jahr der Daten, andere das Jahr der Edition. Der konsumbasierte Datensatz ist wegen seiner Edition mit 2025 bezeichnet; seine Länderwerte in unseren Dateien gelten für 2024. Wo es auf einer Seite darauf ankommt, nennen wir das Datenjahr neben der Zahl.

## Zwei Dinge, die sich geändert haben
**Britische Umrechnungsfaktoren, Ausgabe 2024 auf Ausgabe 2026.** Das DESNZ veröffentlicht jedes Jahr neue Faktoren. Wir haben die Ausgabe 2026 über die von 2024 geladen: 15 Faktoren für Autos, Flüge, Heizung und öffentlichen Verkehr, und unser Vergleich protokollierte **0** Wertänderungen zwischen den beiden Ausgaben. Eine Null ist nur so gut wie der Vergleich; lesen Sie sie also als „unsere Prüfung fand in diesen 15 Zeilen keinen Unterschied“ und siehe die eigenen Hinweise des DESNZ dazu, was sich in seinen umfangreicheren Tabellen geändert hat.

**Britische Fußabdrücke von Ernährungsweisen.** Alle 6 Ernährungswerte wurden in diesem Durchlauf als revidiert protokolliert (die Ausgabenbezeichnung blieb 2023). Schlicht gesagt: Wir haben dieselbe Studie erneut eingelesen, und die Werte wichen vom ersten Laden ab. Wir können auf keine veröffentlichte Revision verweisen; die Ernährungswerte von 2023 sind daher nicht als von den Autoren aktualisiert zu verstehen.

## Die unabhängige Gegenprüfung
Eine einzelne Quelle kann falsch liegen oder Dinge anders definieren. Deshalb laden wir zusätzlich das CO₂ pro Person aus EDGAR, der Emissionsdatenbank der Gemeinsamen Forschungsstelle der Europäischen Kommission, über die Weltbank und vergleichen es mit der Reihe des Global Carbon Project. Wir führen **40 Länder** auf, in denen sich beide am stärksten unterscheiden, als Verhältnis der EDGAR-Werte zu den Werten des Global Carbon Project. Unter denen mit mehr als 5 Millionen Einwohnern:

| Land | GCP/OWID (t pro Person, 2023) | EDGAR (t pro Person, 2024) | Verhältnis |
|---|---|---|---|
| Malawi | 0,1 | 0,2 | 2,7 |
| Irak | 3,9 | 5,2 | 1,3 |
| Vietnam | 3,3 | 4,3 | 1,3 |
| Turkmenistan | 8,6 | 10,9 | 1,3 |
| Libanon | 3,4 | 1,9 | 0,6 |

*Quelle: Global Carbon Project über Our World in Data (2023) und EDGAR über Weltbank (2024); Verhältnisse aus ungerundeten Werten berechnet; die beiden Reihen decken unterschiedliche Jahre ab.*

Solche Unterschiede sind zu erwarten: Methoden, Brennstoffstatistiken und Jahre unterscheiden sich, und bei 0,1 t ergibt eine kleine Lücke ein großes Verhältnis. Wir nutzen die Gegenprüfung, um zu kennzeichnen, wo eine Länderseite mit Vorsicht zu lesen ist, nicht um einen Sieger zu bestimmen.

## Was das für die Zahlen bedeutet, die Sie sehen
- **Länderseiten:** Das CO₂ pro Person gilt für 2023 und ist auf eine Dezimalstelle gerundet.
- **Netzintensität:** Der globale Durchschnitt in dieser Ausgabe beträgt 458 g CO₂ pro kWh (2025).
- **Welt-CO₂:** 4,67 t pro Person (2023) aus derselben Reihe des Global Carbon Project.
- **Flüge und Heizung:** britische Faktoren, Ausgabe 2026.

Veröffentlicht ein Herausgeber neue Daten, laden wir sie neu, vergleichen sie mit der alten Ausgabe und fügen dem Änderungsprotokoll einen Eintrag hinzu. Eine Seite, die eine geänderte Zahl verwendet, aktualisiert sich von selbst, und dieser Beitragstyp wird aus diesem Protokoll erzeugt.

## FAQ
**Warum steht so viel auf „hinzugefügt“?** Weil dies das erste Laden jedes Datensatzes in der neuen Website ist. Künftige Ausgaben werden Einträge wie „revidiert“ und „neue Ausgabe“ zeigen.

**Wo sehe ich Quelle und Lizenz jedes Datensatzes?** Auf der [Datenseite](/data).

**Kann ich mich dafür in der Forschung darauf verlassen?** Zitieren Sie die ursprünglichen Herausgeber; wir verlinken jeden von ihnen.

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (accessed 8 Dec 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
