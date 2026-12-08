---
slug: one-flight-in-context
title: "一次长途飞行，相当于几个月的家庭供暖"
description: "按英国系数，伦敦至纽约往返约排放 1.7 吨二氧化碳当量：相当于年用气 8,000 至 16,000 千瓦时的家庭 7 至 14 个月的燃气供暖，约占 2.3 吨年度水平的 74%。"
type: "BlogPosting"
dataYear: 2026
bindings: "src/generated/factors.json (desnz.flight_long_kg_km, flight_short_kg_km, flight_intl_avg_kg_km, heat_gas_kg_kwh, transit_rail_kg_km), world.json (perCapitaCO2)"
links: ["/flights","/heating","/transport","/how-much-do-i-pollute","/insights/what-2-3-tonnes-looks-like"]
---

# 一次长途飞行，相当于几个月的家庭供暖

**In short:** 按英国政府 2026 年的系数，伦敦与纽约之间的往返飞行，每位乘客约为 **1.7 吨二氧化碳当量**。这相当于燃烧约 **9,300 千瓦时燃气**供暖所产生的二氧化碳当量。对于每年用气 12,000 千瓦时的家庭，大约相当于 **9 个月**的供暖。它也约占全球人均年度二氧化碳排放量（4.67 吨，2023 年）的 **36%**，约占我们用于说明的 2.3 吨水平的 **74%**。

## 这个数字是怎么得出的
英国能源安全和净零部（DESNZ）发布转换系数，把某项活动转换为千克二氧化碳当量。我们数据中的 2026 年系数如下：

| 活动 | 每单位千克二氧化碳当量 |
|---|---|
| 长途航班，每乘客公里 | 0.15282 |
| 国际平均航班，每乘客公里 | 0.14253 |
| 短途航班，每乘客公里 | 0.12786 |
| 燃气供暖，每千瓦时 | 0.18231 |
| 铁路，每乘客公里 | 0.03092 |

*来源：DESNZ，温室气体报告：2026 年转换系数（英国）。*

伦敦到纽约沿最短路径约 5,570 公里（我们的近似值，已四舍五入）。往返约 11,140 公里，因此：

**11,140 公里 × 每公里 0.15282 千克 = 约 1,700 千克二氧化碳当量**，即 1.7 吨。

我们按发布的系数直接使用，不作额外调整。DESNZ 的方法说明解释了每套系数如何处理距离和高空的非二氧化碳效应；在将我们的数字与其他计算器比较之前，请先阅读该说明。

## 换算成家庭供暖的月数
在同一套系数下，一千瓦时燃气供暖对应 0.18231 千克二氧化碳当量。因此 1,700 千克二氧化碳当量相当于 1,700 ÷ 0.18231 = 约 9,300 千瓦时燃气。各家庭的用量差异很大，因此这里按三种年用气量给出比较：

| 家庭年用量 | 每月 | 这次飞行相当于 |
|---|---|---|
| 8,000 千瓦时 | 约 670 千瓦时 | 约 14 个月 |
| 12,000 千瓦时 | 约 1,000 千瓦时 | 约 9 个月 |
| 16,000 千瓦时 | 约 1,330 千瓦时 | 约 7 个月 |

*说明性算术：9,300 千瓦时除以每月用量。请查看你自己的账单了解实际用量。*

这一比较只是说明量级，而不是评判：人们为了工作、学习和探亲而飞行，家庭也需要取暖。

## 放在一整年的背景下
- **世界平均水平：** 1.7 吨约为 2023 年人均排放二氧化碳 4.67 吨的 36%（全球碳计划，经 Our World in Data）。
- **2.3 吨水平：** 一次旅行就约占我们用于说明的 1.5 °C 目标对应水平的 74%。参见[2.3 吨的一年是什么样子](/insights/what-2-3-tonnes-looks-like)。
- **铁路：** 同样的距离按铁路系数计算约为 344 千克，是飞行的五分之一。没有人能坐火车去纽约，所以这只是对系数的说明，而不是建议。

## 较短的航班
按每公里计算，短途航班的系数（0.128）低于长途航班（0.153），但乘客通常飞行的距离更短。按这些系数，1,000 公里单程短途航班约为 128 千克；同样距离的铁路约为 31 千克。在有火车的线路上，系数差距为四倍。

## 我们无法告诉你的
- 你的座位等级、机型、载客率和航线都会改变真实数字。这些系数是平均值。
- 飞行的非二氧化碳效应（如凝结尾迹）在不同方法中的处理各不相同。包含这些效应的方法，得出的数字可能比我们的更大。我们在此说明这一点，而不是选择某个乘数。
- 这些系数以英国为基础。它们在国际上被广泛使用，但并不是对任何一次具体飞行的测量。

## FAQ
**飞行是个人足迹中最大的部分吗？** 对一些人来说是；对大多数人来说，它是几大块之一，其他还有家庭能源、驾车和饮食。我们的[计算器](/how-much-do-i-pollute)会为你排序。

**购买碳抵消能抵消这次飞行吗？** 我们不对碳抵消建模；其质量差异很大。

**为什么使用英国系数？** 英国能源安全和净零部（DESNZ）每年依据《开放政府许可》发布一套公开的系数，我们可在注明出处的前提下重复使用。

## Sources
1. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
2. UK DESNZ, Government conversion factors for company reporting (collection and methodology), https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting (accessed 8 Dec 2026).
3. Global Carbon Project via Our World in Data, CO₂ emissions per capita, https://ourworldindata.org/grapher/co-emissions-per-capita (accessed 8 Dec 2026).
4. IPCC, AR6 Working Group III, Summary for Policymakers, 2022, https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf (accessed 8 Dec 2026).
5. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-and-greenhouse-gas-emissions (accessed 8 Dec 2026).
6. Our World in Data, Emissions by sector, https://ourworldindata.org/emissions-by-sector (accessed 8 Dec 2026).
