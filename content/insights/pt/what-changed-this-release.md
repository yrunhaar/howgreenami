---
slug: what-changed-this-release
title: "O que mudou nos dados de emissões mais recentes (edição de dezembro de 2026)"
description: "Sete conjuntos de dados carregados a 8 de dezembro de 2026: 2 542 linhas país-ano de CO₂ até 2023, intensidade da rede de 199 locais em 2025 e fatores do Reino Unido de 2024 para 2026."
---

# O que mudou nos dados de emissões mais recentes (edição de dezembro de 2026)

**In short:** esta é a nossa primeira edição completa, pelo que a maioria das entradas do [registo de alterações](/changelog) diz «adicionado» e não «alterado». A 8 de dezembro de 2026 carregámos sete conjuntos de dados públicos: **2 542 linhas** de CO₂ territorial (último ano 2023), **199 linhas** de intensidade carbónica da eletricidade (2025), **121 linhas** de CO₂ baseado no consumo (edição de 2025), **38** pegadas alimentares (2010), **203 linhas** de uma verificação cruzada independente de CO₂ (2024) e dois conjuntos do governo do Reino Unido. Dois deles mudaram de uma forma que vale a pena explicar.

## O que contém a edição
| Conjunto de dados | Editor | Último ano | Linhas | Alteração registada |
|---|---|---|---|---|
| CO₂ territorial | Global Carbon Project via Our World in Data | 2023 | 2 542 | adicionado |
| CO₂ baseado no consumo | Global Carbon Project via Our World in Data | edição de 2025 | 121 | adicionado |
| Intensidade carbónica da eletricidade | Ember via Our World in Data | 2025 | 199 | adicionado |
| Pegadas alimentares | Poore & Nemecek (2018) via Our World in Data | 2010 | 38 | adicionado |
| Verificação cruzada do CO₂ por pessoa | EDGAR via Banco Mundial | 2024 | 203 | adicionado |
| Fatores de conversão do Reino Unido | UK DESNZ | 2026 | 15 | nova edição (e2024 para e2026), 0 valores alterados |
| Pegadas das dietas no Reino Unido | Scarborough et al., Nature Food | 2023 | 6 | revisto, 6 valores alterados |

*Fonte: o nosso próprio registo de alterações, gerado a 8 dez. 2026. «Vintage» (edição) é a edição de um conjunto de dados; o número de linhas é o número de linhas país-ano ou de itens que mantemos.*

Os editores usam «ano» de formas diferentes: alguns referem-se ao ano dos dados, outros ao ano da edição. O conjunto baseado no consumo está rotulado como 2025 por causa da sua edição; os valores por país nos nossos ficheiros são de 2024. Quando isto importa numa página, indicamos o ano dos dados junto ao número.

## Duas coisas que mudaram
**Fatores de conversão do Reino Unido, edição de 2024 para edição de 2026.** O DESNZ publica novos fatores todos os anos. Carregámos a edição de 2026 por cima da de 2024: 15 fatores para automóveis, voos, aquecimento e transportes públicos, e a nossa comparação registou **0** alterações de valor entre as duas edições. Um zero só vale o que vale a comparação, pelo que deve ser lido como «a nossa verificação não encontrou diferenças nestas 15 linhas»; consulte as notas do próprio DESNZ para saber o que mudou nas suas tabelas mais amplas.

**Pegadas das dietas no Reino Unido.** Os 6 valores das dietas foram registados como revistos nesta execução (a etiqueta da edição manteve-se 2023). Em termos simples: voltámos a carregar o mesmo estudo e os valores diferiram do primeiro carregamento. Não temos uma revisão publicada a que nos referir, pelo que não deve ler os números das dietas de 2023 como atualizados pelos autores.

## A verificação cruzada independente
Uma única fonte pode estar errada ou definir as coisas de forma diferente. Por isso, carregamos também o CO₂ por pessoa do EDGAR, a base de dados de emissões do Joint Research Centre da Comissão Europeia, através do Banco Mundial, e comparamo-lo com a série do Global Carbon Project. Listamos os **40 países** em que as duas mais diferem, como razão entre os valores do EDGAR e os do Global Carbon Project. Entre os que têm mais de 5 milhões de habitantes:

| País | GCP/OWID (t por pessoa, 2023) | EDGAR (t por pessoa, 2024) | Razão |
|---|---|---|---|
| Maláui | 0,1 | 0,2 | 2,7 |
| Iraque | 3,9 | 5,2 | 1,3 |
| Vietname | 3,3 | 4,3 | 1,3 |
| Turquemenistão | 8,6 | 10,9 | 1,3 |
| Líbano | 3,4 | 1,9 | 0,6 |

*Fonte: Global Carbon Project via Our World in Data (2023) e EDGAR via Banco Mundial (2024); razões calculadas com valores não arredondados; as duas séries abrangem anos diferentes.*

Diferenças como estas são esperadas: os métodos, as estatísticas de combustíveis e os anos diferem, e com 0,1 t uma pequena diferença dá uma grande razão. Usamos a verificação cruzada para assinalar onde uma página de país deve ser lida com cuidado, não para escolher um vencedor.

## O que significa para os números que vê
- **Páginas de país:** o CO₂ por pessoa é de 2023 e arredondado a uma casa decimal.
- **Intensidade da rede:** a média mundial nesta edição é de 458 g de CO₂ por kWh (2025).
- **CO₂ mundial:** 4,67 t por pessoa (2023), da mesma série do Global Carbon Project.
- **Voos e aquecimento:** fatores do Reino Unido, edição de 2026.

Quando um editor divulga novos dados, voltamos a carregá-los, comparamo-los com a edição anterior e acrescentamos uma entrada ao registo de alterações. Uma página que usa um número alterado atualiza-se sozinha, e este tipo de artigo é gerado a partir desse registo.

## FAQ
**Porque diz tanta coisa «adicionado»?** Porque este é o primeiro carregamento de cada conjunto de dados no novo site. As próximas edições mostrarão entradas «revisto» e «nova edição».

**Onde posso ver a fonte e a licença de cada conjunto de dados?** Na [página de dados](/data).

**Posso confiar nestes dados para investigação?** Use os editores originais para citações; ligamos a cada um deles.

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (accessed 8 Dec 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
