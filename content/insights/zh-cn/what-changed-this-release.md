---
slug: what-changed-this-release
title: "最新排放数据有哪些变化（2026 年 12 月发布）"
description: "2026 年 12 月 8 日载入了七个数据集：截至 2023 年的 2,542 行国家年度二氧化碳数据、199 个地区 2025 年的电网强度，以及英国系数从 2024 年到 2026 年的更新。"
type: "BlogPosting"
dataYear: 2026
bindings: "src/generated/changelog.json, status.json, provenance.json, edgar-divergence.json"
links: ["/changelog","/data","/methodology","/how-much-do-i-pollute"]
---

# 最新排放数据有哪些变化（2026 年 12 月发布）

**In short:** 这是我们第一次完整发布，因此[更新日志](/changelog)中的大多数条目写的是“新增”而不是“变更”。2026 年 12 月 8 日，我们载入了七个公开数据集：**2,542 行**按领土计算的二氧化碳（最新年份 2023 年）、**199 行**电力碳强度（2025 年）、**121 行**基于消费的二氧化碳（2025 年版）、**38 项**食物足迹（2010 年）、**203 行**独立的二氧化碳交叉核对数据（2024 年），以及两套英国政府数据集。其中两项的变化值得说明。

## 本次发布包含什么
| 数据集 | 发布机构 | 最新年份 | 行数 | 记录的变更 |
|---|---|---|---|---|
| 按领土计算的二氧化碳 | 全球碳计划，经 Our World in Data | 2023 年 | 2,542 | 新增 |
| 基于消费的二氧化碳 | 全球碳计划，经 Our World in Data | 2025 年版 | 121 | 新增 |
| 电力碳强度 | Ember，经 Our World in Data | 2025 年 | 199 | 新增 |
| 食物足迹 | Poore & Nemecek（2018 年），经 Our World in Data | 2010 年 | 38 | 新增 |
| 人均二氧化碳交叉核对 | EDGAR，经世界银行 | 2024 年 | 203 | 新增 |
| 英国转换系数 | 英国 DESNZ | 2026 年 | 15 | 新版本（e2024 到 e2026），0 个数值变化 |
| 英国饮食足迹 | Scarborough 等，《自然·食品》 | 2023 年 | 6 | 已修订，6 个数值变化 |

*来源：我们自己的更新日志，生成于 2026 年 12 月 8 日。“版本”指数据集的版次；行数是我们持有的国家年度或条目行数。*

各发布机构对“年份”的用法不同：有的指数据年份，有的指版次年份。基于消费的数据集因其版次而标为 2025 年；我们文件中其国家数值对应的是 2024 年。在页面上有影响的地方，我们会在数字旁注明数据年份。

## 发生变化的两件事
**英国转换系数，从 2024 年版到 2026 年版。** DESNZ 每年发布新的系数。我们把 2026 年版载入到 2024 年版之上：涵盖汽车、航班、供暖和公共交通的 15 项系数，我们的比较记录到两个版本之间有 **0** 个数值变化。零的可靠程度取决于比较本身，因此应理解为“我们的核对在这 15 行中没有发现差异”，至于 DESNZ 更广泛表格中有哪些变化，请参阅其自己的说明。

**英国饮食足迹。** 本次运行中，全部 6 个饮食数值都被记录为已修订（版本标签仍为 2023）。简单说：我们重新载入了同一项研究，数值与第一次载入时不同。我们没有可指向的已发布修订，因此不要把 2023 年的饮食数字理解为作者作出的更新。

## 独立的交叉核对
单一来源可能出错，也可能对事物有不同的定义。因此，我们还通过世界银行载入了欧盟委员会联合研究中心的排放数据库 EDGAR 的人均二氧化碳数据，并与全球碳计划的序列进行比较。我们列出两者差异最大的 **40 个国家**，以 EDGAR 与全球碳计划数值的比值表示。人口超过 500 万的国家中：

| 国家 | GCP/OWID（人均吨，2023 年） | EDGAR（人均吨，2024 年） | 比值 |
|---|---|---|---|
| 马拉维 | 0.1 | 0.2 | 2.7 |
| 伊拉克 | 3.9 | 5.2 | 1.3 |
| 越南 | 3.3 | 4.3 | 1.3 |
| 土库曼斯坦 | 8.6 | 10.9 | 1.3 |
| 黎巴嫩 | 3.4 | 1.9 | 0.6 |

*来源：全球碳计划，经 Our World in Data（2023 年）；EDGAR，经世界银行（2024 年）；比值按未四舍五入的数值计算；两个序列涵盖的年份不同。*

这样的差异是预料之中的：方法、燃料统计和年份各不相同，而在 0.1 吨的水平上，微小的差距就会形成很大的比值。我们使用交叉核对，是为了标出哪些国家页面需要谨慎阅读，而不是为了评出谁对谁错。

## 这对你看到的数字意味着什么
- **国家页面：** 人均二氧化碳为 2023 年的数据，保留一位小数。
- **电网强度：** 本次发布中的全球平均值为每千瓦时 458 克二氧化碳（2025 年）。
- **全球二氧化碳：** 人均 4.67 吨（2023 年），来自同一全球碳计划序列。
- **航班与供暖：** 英国系数，2026 年版。

当发布机构发布新数据时，我们会重新载入，与旧版本比较，并在更新日志中添加一个条目。使用了已变动数字的页面会自动更新，而这类文章即是根据该日志生成的。

## FAQ
**为什么这么多写的是“新增”？** 因为这是新网站首次载入每个数据集。今后的发布将显示“修订”和“新版本”的条目。

**在哪里可以看到每个数据集的来源和许可？** 在[数据页面](/data)。

**我可以将这些数据用于研究吗？** 引用时请使用原始发布机构的数据；我们为每一项都提供了链接。

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (accessed 8 Dec 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
