---
slug: what-changed-this-release
title: "Che cosa è cambiato negli ultimi dati sulle emissioni (aggiornamento di dicembre 2026)"
description: "L'8 dicembre 2026 sono stati caricati sette dataset: 2.542 righe di CO₂ paese-anno fino al 2023, intensità della rete per 199 luoghi e fattori britannici 2026."
type: BlogPosting
dataYear: 2026
bindings: src/generated/changelog.json, status.json, provenance.json, edgar-divergence.json
links: [/changelog, /data, /methodology, /how-much-do-i-pollute]
---

# Che cosa è cambiato negli ultimi dati sulle emissioni (aggiornamento di dicembre 2026)

**In short:** è il nostro primo aggiornamento completo, quindi la maggior parte delle voci del [registro delle modifiche](/changelog) riporta «aggiunto» anziché «modificato». L'8 dicembre 2026 abbiamo caricato sette dataset pubblici: **2.542 righe** di CO₂ territoriale (ultimo anno 2023), **199 righe** di intensità di carbonio dell'elettricità (2025), **121 righe** di CO₂ basata sul consumo (edizione 2025), **38** impronte alimentari (2010), **203 righe** di un controllo incrociato indipendente sulla CO₂ (2024) e due serie del governo britannico. Due di essi sono cambiati in un modo che merita una spiegazione.

## Che cosa contiene l'aggiornamento
| Dataset | Editore | Ultimo anno | Righe | Modifica registrata |
|---|---|---|---|---|
| CO₂ territoriale | Global Carbon Project tramite Our World in Data | 2023 | 2.542 | aggiunto |
| CO₂ basata sul consumo | Global Carbon Project tramite Our World in Data | edizione 2025 | 121 | aggiunto |
| Intensità di carbonio dell'elettricità | Ember tramite Our World in Data | 2025 | 199 | aggiunto |
| Impronte alimentari | Poore & Nemecek (2018) tramite Our World in Data | 2010 | 38 | aggiunto |
| Controllo incrociato della CO₂ per persona | EDGAR tramite Banca Mondiale | 2024 | 203 | aggiunto |
| Fattori di conversione britannici | UK DESNZ | 2026 | 15 | nuova edizione (da e2024 a e2026), 0 valori modificati |
| Impronte delle diete britanniche | Scarborough et al., Nature Food | 2023 | 6 | rivisto, 6 valori modificati |

*Fonte: il nostro registro delle modifiche, generato l'8 dic 2026. «Edizione» (vintage) è l'edizione di un dataset; il numero di righe è il numero di righe paese-anno o per voce che possediamo.*

Gli editori usano «anno» in modi diversi: alcuni intendono l'anno dei dati, altri l'anno dell'edizione. Il dataset sul consumo è etichettato 2025 per via della sua edizione; i valori per paese nei nostri file sono del 2024. Dove conta, in una pagina indichiamo l'anno dei dati accanto al numero.

## Due cose che sono cambiate
**Fattori di conversione britannici, dall'edizione 2024 all'edizione 2026.** Il DESNZ pubblica nuovi fattori ogni anno. Abbiamo caricato l'edizione 2026 sopra quella del 2024: 15 fattori per auto, voli, riscaldamento e trasporto pubblico, e il nostro confronto ha registrato **0** variazioni di valore tra le due edizioni. Uno zero vale quanto il confronto da cui deriva, quindi va letto come «il nostro controllo non ha trovato differenze in queste 15 righe»; per ciò che è cambiato nelle sue tabelle più ampie, vedi le note del DESNZ.

**Impronte delle diete britanniche.** Tutti e 6 i valori delle diete sono stati registrati come rivisti in questo caricamento (l'etichetta dell'edizione è rimasta 2023). In parole semplici: abbiamo ricaricato lo stesso studio e i valori differivano dal primo caricamento. Non abbiamo una revisione pubblicata a cui rimandare, quindi non leggere i numeri delle diete 2023 come aggiornati dagli autori.

## Il controllo incrociato indipendente
Una singola fonte può sbagliare o può definire le cose in modo diverso. Per questo carichiamo anche la CO₂ per persona da EDGAR, il database delle emissioni del Centro comune di ricerca della Commissione europea, tramite la Banca Mondiale, e la confrontiamo con la serie del Global Carbon Project. Elenchiamo i **40 paesi** in cui le due fonti differiscono di più, come rapporto tra i valori EDGAR e quelli del Global Carbon Project. Tra quelli con più di 5 milioni di abitanti:

| Paese | GCP/OWID (t a persona, 2023) | EDGAR (t a persona, 2024) | Rapporto |
|---|---|---|---|
| Malawi | 0,1 | 0,2 | 2,7 |
| Iraq | 3,9 | 5,2 | 1,3 |
| Vietnam | 3,3 | 4,3 | 1,3 |
| Turkmenistan | 8,6 | 10,9 | 1,3 |
| Libano | 3,4 | 1,9 | 0,6 |

*Fonte: Global Carbon Project tramite Our World in Data (2023) ed EDGAR tramite Banca Mondiale (2024); rapporti calcolati su valori non arrotondati; le due serie coprono anni diversi.*

Differenze come queste sono attese: metodi, statistiche sui combustibili e anni differiscono, e a 0,1 t un piccolo scarto produce un grande rapporto. Usiamo il controllo incrociato per segnalare dove la pagina di un paese va letta con cautela, non per scegliere un vincitore.

## Che cosa significa per i numeri che vedi
- **Pagine dei paesi:** la CO₂ per persona è del 2023 e arrotondata a un decimale.
- **Intensità della rete:** la media globale in questo aggiornamento è 458 g di CO₂ per kWh (2025).
- **CO₂ mondiale:** 4,67 t per persona (2023) dalla stessa serie del Global Carbon Project.
- **Voli e riscaldamento:** fattori britannici, edizione 2026.

Quando un editore pubblica nuovi dati, li ricarichiamo, li confrontiamo con la vecchia edizione e aggiungiamo una voce al registro delle modifiche. Una pagina che usa un numero modificato si aggiorna da sola, e questo tipo di articolo è generato da quel registro.

## FAQ
**Perché tante voci dicono «aggiunto»?** Perché è il primo caricamento di ciascun dataset nel nuovo sito. Gli aggiornamenti futuri mostreranno voci «rivisto» e «nuova edizione».

**Dove posso vedere fonte e licenza di ciascun dataset?** Nella [pagina dei dati](/data).

**Posso affidarmi a questi dati per la ricerca?** Per le citazioni usa gli editori originali; li colleghiamo tutti.

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (consultato l'8 dic 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (consultato l'8 dic 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (consultato l'8 dic 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (consultato l'8 dic 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (consultato l'8 dic 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (consultato l'8 dic 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (consultato l'8 dic 2026).
