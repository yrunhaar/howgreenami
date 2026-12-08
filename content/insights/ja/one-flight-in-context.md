---
slug: one-flight-in-context
title: "長距離フライト1回を、家庭の暖房の月数で見る"
description: "ロンドン〜ニューヨークの往復は、英国の係数で約1.7tのCO₂eを排出します。年間8,000〜16,000kWhのガス暖房を使う家庭の約7〜14か月分で、2.3tの年の約74%にあたります。"
type: BlogPosting
dataYear: 2026
bindings: src/generated/factors.json (desnz.flight_long_kg_km, flight_short_kg_km, flight_intl_avg_kg_km, heat_gas_kg_kwh, transit_rail_kg_km), world.json (perCapitaCO2)
links: [/flights, /heating, /transport, /how-much-do-i-pollute, /insights/what-2-3-tonnes-looks-like]
---

# 長距離フライト1回を、家庭の暖房の月数で見る

**In short:** 英国政府の2026年の係数を使うと、ロンドンとニューヨークの往復フライトは、乗客1人あたり約**1.7tのCO₂e**になります。これは、暖房のために約**9,300kWhのガス**を燃やしたときのCO₂eに相当します。年に12,000kWhのガスを使う家庭では、暖房のおよそ**9か月分**です。また、1人あたりの世界の年間CO₂平均（4.67t、2023年）の約**36%**、参考として使っている2.3tの水準の約**74%**にあたります。

## 数値の求め方
英国のエネルギー安全保障・ネットゼロ省（DESNZ）は、活動をkgのCO₂eに換算する係数を公表しています。データにある2026年の係数は次のとおりです。

| 活動 | 単位あたりのkg CO₂e |
|---|---|
| 長距離フライト、乗客1kmあたり | 0.15282 |
| 国際線の平均的なフライト、乗客1kmあたり | 0.14253 |
| 短距離フライト、乗客1kmあたり | 0.12786 |
| ガス暖房、1kWhあたり | 0.18231 |
| 鉄道、乗客1kmあたり | 0.03092 |

*出典：DESNZ, Greenhouse gas reporting: conversion factors 2026（英国）。*

ロンドンからニューヨークまでは、最短経路でおよそ5,570kmです（私たちの概算、丸めた値）。往復で約11,140kmなので、次のようになります。

**11,140km × 1kmあたり0.15282kg = 約1,700kgのCO₂e**、つまり1.7tです。

係数は公表されたとおりに使い、追加の調整はしていません。距離や、高度での非CO₂の影響を各係数群でどう扱っているかは、DESNZの方法論に書かれています。私たちの数値をほかの計算ツールの数値と比べる前に、お読みください。

## 家庭の暖房の月数で見ると
同じ係数群では、ガス暖房1kWhあたり0.18231kgのCO₂eが伴います。そのため、1,700kgのCO₂eは、1,700 ÷ 0.18231 = 約9,300kWhのガスに相当します。家庭によって使用量は大きく異なるため、ガスの年間使用量が3通りの場合の比較を示します。

| 家庭の年間使用量 | 月あたり | フライトに相当する期間 |
|---|---|---|
| 8,000kWh | 約670kWh | 約14か月 |
| 12,000kWh | 約1,000kWh | 約9か月 |
| 16,000kWh | 約1,330kWh | 約7か月 |

*例示のための計算：9,300kWhを月間使用量で割ったもの。ご自身の使用量は、請求書で確認してください。*

この比較は規模を示すもので、評価ではありません。人は仕事や学業、家族に会うために飛行機に乗り、家庭には暖房が必要です。

## 1年全体のなかで
- **世界平均：** 1.7tは、2023年に1人あたり排出されたCO₂ 4.67tの約36%です（Global Carbon Project、Our World in Data経由）。
- **2.3tの水準：** 1.5℃目標に沿った参考水準の約74%が、1回の旅行で使われます。[2.3トンの年がどのようなものか](/insights/what-2-3-tonnes-looks-like)をご覧ください。
- **鉄道：** 同じ距離を鉄道の係数で計算すると、約344kgで、5分の1です。ニューヨークまで列車で行く人はいないので、これは係数についての例示であり、助言ではありません。

## 短い距離のフライト
1kmあたりでは、短距離フライトの係数（0.128）は長距離（0.153）より低くなりますが、乗客は通常、より短い距離を飛びます。片道1,000kmの短距離フライトは約128kgで、同じ距離を鉄道で行くと、これらの係数では約31kgです。鉄道が利用できる路線では、係数の差は4倍になります。

## 私たちが言えないこと
- 座席クラス、機材、搭乗率、経路によって、実際の値は変わります。係数は平均値です。
- 飛行による非CO₂の影響（飛行機雲など）の扱いは、方法によって異なります。それらを含める方法では、私たちの数値より大きくなることがあります。乗数を選ぶのではなく、この点を注記するにとどめます。
- 係数は英国に基づくものです。国際的に広く使われていますが、特定の1回のフライトの測定値ではありません。

## FAQ
**飛行機は、個人のフットプリントで最も大きな部分ですか?** 人によってはそうです。大半の人にとっては、家庭のエネルギー、運転、食事とならぶ、いくつかの大きな要素の1つです。[計算ツール](/how-much-do-i-pollute)で、あなたの順位を確認できます。

**オフセットを購入すれば、フライトは相殺されますか?** オフセットはモデル化していません。品質に大きなばらつきがあるためです。

**なぜ英国の係数を使うのですか?** DESNZは、オープンガバメントライセンスのもとで毎年オープンな係数群を公表しており、出典を示せば再利用できるためです。

## Sources
1. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
2. UK DESNZ, Government conversion factors for company reporting (collection and methodology), https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting (accessed 8 Dec 2026).
3. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
4. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (accessed 8 Dec 2026).
5. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-and-greenhouse-gas-emissions (accessed 8 Dec 2026).
6. Our World in Data, Emissions by sector, https://ourworldindata.org/emissions-by-sector (accessed 8 Dec 2026).
