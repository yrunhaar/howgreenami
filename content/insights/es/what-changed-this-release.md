---
slug: what-changed-this-release
title: "Qué cambió en los últimos datos de emisiones (edición de diciembre de 2026)"
description: "El 8 de diciembre de 2026 se cargaron siete conjuntos de datos: 2542 filas de CO₂ hasta 2023, intensidad de red de 199 lugares y factores del Reino Unido."
---

# Qué cambió en los últimos datos de emisiones (edición de diciembre de 2026)

**In short:** esta es nuestra primera edición completa, por lo que la mayoría de las entradas del [registro de cambios](/changelog) dicen «añadido» y no «modificado». El 8 de diciembre de 2026 cargamos siete conjuntos de datos públicos: **2542 filas** de CO₂ territorial (último año 2023), **199 filas** de intensidad de carbono de la electricidad (2025), **121 filas** de CO₂ basado en el consumo (edición de 2025), **38** huellas de alimentos (2010), **203 filas** de una verificación independiente del CO₂ (2024) y dos conjuntos del Gobierno del Reino Unido. Dos de ellos cambiaron de un modo que conviene explicar.

## Qué incluye la edición
| Conjunto de datos | Editor | Último año | Filas | Cambio registrado |
|---|---|---|---|---|
| CO₂ territorial | Global Carbon Project a través de Our World in Data | 2023 | 2542 | añadido |
| CO₂ basado en el consumo | Global Carbon Project a través de Our World in Data | edición de 2025 | 121 | añadido |
| Intensidad de carbono de la electricidad | Ember a través de Our World in Data | 2025 | 199 | añadido |
| Huellas de alimentos | Poore y Nemecek (2018) a través de Our World in Data | 2010 | 38 | añadido |
| Verificación del CO₂ por persona | EDGAR a través del Banco Mundial | 2024 | 203 | añadido |
| Factores de conversión del Reino Unido | UK DESNZ | 2026 | 15 | nueva edición (e2024 a e2026), 0 valores modificados |
| Huellas de dietas del Reino Unido | Scarborough et al., Nature Food | 2023 | 6 | revisado, 6 valores modificados |

*Fuente: nuestro propio registro de cambios, generado el 8 dic 2026. «Edición» (vintage) es la versión de un conjunto de datos; el número de filas es el de filas por país y año o por elemento que conservamos.*

Los editores usan «año» de forma distinta: unos se refieren al año de los datos y otros al año de la edición. El conjunto basado en el consumo se etiqueta como 2025 por su edición; sus valores por país en nuestros archivos son de 2024. Cuando esto importa en una página, indicamos el año de los datos junto a la cifra.

## Dos cosas que cambiaron
**Factores de conversión del Reino Unido, de la edición de 2024 a la de 2026.** El DESNZ publica nuevos factores cada año. Cargamos la edición de 2026 sobre la de 2024: 15 factores de coches, vuelos, calefacción y transporte público, y nuestra comparación registró **0** cambios de valor entre las dos ediciones. Un cero solo vale lo que valga la comparación, así que léelo como «nuestra verificación no encontró diferencias en estas 15 filas» y consulta las notas del propio DESNZ para ver qué cambió en sus tablas más amplias.

**Huellas de dietas del Reino Unido.** Los 6 valores de dietas se registraron como revisados en esta carga (la etiqueta de edición se mantuvo en 2023). En términos sencillos: volvimos a ingerir el mismo estudio y los valores diferían de la primera carga. No tenemos una revisión publicada a la que remitirnos, así que no debe entenderse que los autores hayan actualizado las cifras de dietas de 2023.

## La verificación independiente
Una sola fuente puede equivocarse o definir las cosas de otra manera. Por eso cargamos también el CO₂ por persona de EDGAR, la base de datos de emisiones del Centro Común de Investigación de la Comisión Europea, a través del Banco Mundial, y lo comparamos con la serie del Global Carbon Project. Enumeramos **40 países** donde ambas difieren más, como relación entre los valores de EDGAR y los del Global Carbon Project. Entre los de más de 5 millones de habitantes:

| País | GCP/OWID (t por persona, 2023) | EDGAR (t por persona, 2024) | Relación |
|---|---|---|---|
| Malaui | 0,1 | 0,2 | 2,7 |
| Irak | 3,9 | 5,2 | 1,3 |
| Vietnam | 3,3 | 4,3 | 1,3 |
| Turkmenistán | 8,6 | 10,9 | 1,3 |
| Líbano | 3,4 | 1,9 | 0,6 |

*Fuente: Global Carbon Project a través de Our World in Data (2023) y EDGAR a través del Banco Mundial (2024); relaciones calculadas con valores sin redondear; las dos series abarcan años distintos.*

Diferencias como estas son de esperar: los métodos, las estadísticas de combustibles y los años difieren, y con 0,1 t una pequeña brecha da una relación grande. Usamos la verificación para señalar dónde conviene leer con cuidado la página de un país, no para elegir un ganador.

## Qué significa para las cifras que ves
- **Páginas de país:** el CO₂ por persona es de 2023 y se redondea a un decimal.
- **Intensidad de la red:** el promedio mundial en esta edición es de 458 g de CO₂ por kWh (2025).
- **CO₂ mundial:** 4,67 t por persona (2023) de la misma serie del Global Carbon Project.
- **Vuelos y calefacción:** factores del Reino Unido, edición de 2026.

Cuando un editor publica datos nuevos, los volvemos a cargar, los comparamos con la edición anterior y añadimos una entrada al registro de cambios. Una página que usa una cifra modificada se actualiza sola, y este tipo de artículo se genera a partir de ese registro.

## FAQ
**¿Por qué tanto dice «añadido»?** Porque es la primera carga de cada conjunto de datos en el sitio nuevo. Las próximas ediciones mostrarán entradas de «revisado» y de «nueva edición».

**¿Dónde puedo ver la fuente y la licencia de cada conjunto de datos?** En la [página de datos](/data).

**¿Puedo fiarme de ellos para una investigación?** Usa a los editores originales para las citas; enlazamos a cada uno.

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (consultado el 8 dic 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (consultado el 8 dic 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (consultado el 8 dic 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (consultado el 8 dic 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (consultado el 8 dic 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (consultado el 8 dic 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (consultado el 8 dic 2026).
