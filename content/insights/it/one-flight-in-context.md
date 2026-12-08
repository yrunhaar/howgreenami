---
slug: one-flight-in-context
title: "Un volo a lungo raggio, in mesi di riscaldamento domestico"
description: "Un Londra-New York andata e ritorno emette circa 1,7 t di CO₂e (fattori britannici): da 7 a 14 mesi di riscaldamento a gas e circa il 74% di un anno da 2,3 t."
type: BlogPosting
dataYear: 2026
bindings: src/generated/factors.json (desnz.flight_long_kg_km, flight_short_kg_km, flight_intl_avg_kg_km, heat_gas_kg_kwh, transit_rail_kg_km), world.json (perCapitaCO2)
links: [/flights, /heating, /transport, /how-much-do-i-pollute, /insights/what-2-3-tonnes-looks-like]
---

# Un volo a lungo raggio, in mesi di riscaldamento domestico

**In short:** con i fattori del governo britannico per il 2026, un volo di andata e ritorno tra Londra e New York equivale a circa **1,7 tonnellate di CO₂e per passeggero**. È la CO₂e che si produce bruciando circa **9.300 kWh di gas** per il riscaldamento. Per una casa che consuma 12.000 kWh di gas all'anno, sono circa **9 mesi** di riscaldamento. È anche circa il **36%** della CO₂ media annua mondiale per persona (4,67 t, 2023) e circa il **74%** del nostro livello illustrativo di 2,3 t.

## Come abbiamo ottenuto il numero
Il Dipartimento britannico per la sicurezza energetica e lo zero netto (DESNZ) pubblica fattori di conversione che trasformano un'attività in chilogrammi di CO₂e. I fattori 2026 nei nostri dati sono:

| Attività | kg di CO₂e per unità |
|---|---|
| Volo a lungo raggio, per passeggero-km | 0,15282 |
| Volo medio internazionale, per passeggero-km | 0,14253 |
| Volo a corto raggio, per passeggero-km | 0,12786 |
| Riscaldamento a gas, per kWh | 0,18231 |
| Treno, per passeggero-km | 0,03092 |

*Fonte: DESNZ, Greenhouse gas reporting: conversion factors 2026 (Regno Unito).*

Londra-New York è circa 5.570 km lungo il percorso più breve (nostra approssimazione, arrotondata). Un viaggio di andata e ritorno è circa 11.140 km, quindi:

**11.140 km × 0,15282 kg per km = circa 1.700 kg di CO₂e**, ovvero 1,7 t.

Usiamo il fattore come pubblicato, senza correzioni aggiuntive. La metodologia del DESNZ indica come vengono trattati la distanza e gli effetti non legati alla CO₂ in quota in ciascun insieme di fattori; leggila prima di confrontare il nostro numero con quello di un altro calcolatore.

## In mesi di riscaldamento domestico
Un chilowattora di calore da gas comporta 0,18231 kg di CO₂e con lo stesso insieme di fattori. Quindi 1.700 kg di CO₂e equivalgono a 1.700 ÷ 0,18231 = circa 9.300 kWh di gas. Le case consumano quantità molto diverse, quindi ecco il confronto per tre consumi annui di gas:

| Consumo annuo della casa | Al mese | Il volo equivale a |
|---|---|---|
| 8.000 kWh | circa 670 kWh | circa 14 mesi |
| 12.000 kWh | circa 1.000 kWh | circa 9 mesi |
| 16.000 kWh | circa 1.330 kWh | circa 7 mesi |

*Calcolo illustrativo: 9.300 kWh divisi per il consumo mensile. Controlla la tua bolletta per il tuo consumo.*

Il confronto serve a dare un'idea di scala, non è un giudizio: si vola per lavoro, per studio e per vedere i familiari, e le case hanno bisogno di calore.

## Nel contesto di un anno intero
- **Media mondiale:** 1,7 t è circa il 36% delle 4,67 t di CO₂ per persona emesse nel 2023 (Global Carbon Project tramite Our World in Data).
- **Livello di 2,3 t:** circa il 74% del nostro livello illustrativo allineato a 1,5 °C, in un solo viaggio. Vedi [com'è un anno da 2,3 tonnellate](/insights/what-2-3-tonnes-looks-like).
- **Treno:** la stessa distanza con il fattore ferroviario sarebbe circa 344 kg, un quinto. Nessuno può andare a New York in treno, quindi è un'illustrazione dei fattori, non un consiglio.

## Voli più brevi
Per chilometro, i voli a corto raggio hanno un fattore più basso (0,128) di quelli a lungo raggio (0,153), ma di solito i passeggeri li percorrono per distanze più brevi. Un volo a corto raggio di 1.000 km di sola andata vale circa 128 kg; la stessa distanza in treno circa 31 kg con questi fattori. Per le tratte in cui esiste un treno, la differenza tra i fattori è di quattro volte.

## Che cosa non possiamo dirti
- Classe del posto, aeromobile, fattore di carico e itinerario cambiano la cifra reale. I fattori sono medie.
- Gli effetti non legati alla CO₂ del volo (come le scie di condensazione) sono trattati in modo diverso dai diversi metodi. I metodi che li includono possono dare una cifra più alta della nostra. Lo segnaliamo senza scegliere un moltiplicatore.
- I fattori sono britannici. Sono largamente usati a livello internazionale, ma non sono la misura di un singolo volo.

## FAQ
**Il volo è la parte più grande di un'impronta personale?** Per alcuni sì; per la maggior parte è uno dei vari blocchi grandi, insieme a energia domestica, guida e alimentazione. Il nostro [calcolatore](/how-much-do-i-pollute) ordina i tuoi.

**Acquistare compensazioni annulla il volo?** Non modelliamo le compensazioni; la qualità varia moltissimo.

**Perché i fattori britannici?** Il DESNZ pubblica ogni anno un insieme aperto con la Open Government Licence, che possiamo riutilizzare citando la fonte.

## Sources
1. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (consultato l'8 dic 2026).
2. UK DESNZ, Government conversion factors for company reporting (collection and methodology), https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting (consultato l'8 dic 2026).
3. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (consultato l'8 dic 2026).
4. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (consultato l'8 dic 2026).
5. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-and-greenhouse-gas-emissions (consultato l'8 dic 2026).
6. Our World in Data, Emissions by sector, https://ourworldindata.org/emissions-by-sector (consultato l'8 dic 2026).
