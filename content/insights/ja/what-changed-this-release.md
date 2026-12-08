---
slug: what-changed-this-release
title: "最新の排出量データで何が動いたか（2026年12月リリース）"
description: "2026年12月8日に7つのデータセットを読み込みました。2023年までの国・年別CO₂ 2,542行、2025年の199地域の電力の炭素強度、2024年から2026年への英国係数の更新です。"
type: BlogPosting
dataYear: 2026
bindings: src/generated/changelog.json, status.json, provenance.json, edgar-divergence.json
links: [/changelog, /data, /methodology, /how-much-do-i-pollute]
---

# 最新の排出量データで何が動いたか（2026年12月リリース）

**In short:** これは最初の本格的なリリースのため、[変更履歴](/changelog)の項目の大半は、「変更」ではなく「追加」と記載されています。2026年12月8日に、7つの公開データセットを読み込みました。領土ベースのCO₂ **2,542行**（最新年は2023年）、電力の炭素強度 **199行**（2025年）、消費ベースのCO₂ **121行**（2025年版）、食品のフットプリント **38**品目（2010年）、独立したCO₂のクロスチェック **203行**（2024年）、そして英国政府の2つのデータです。そのうち2つは、説明に値する形で変わりました。

## リリースの内容
| データセット | 公表元 | 最新年 | 行数 | 記録された変更 |
|---|---|---|---|---|
| 領土ベースのCO₂ | Global Carbon Project、Our World in Data経由 | 2023年 | 2,542 | 追加 |
| 消費ベースのCO₂ | Global Carbon Project、Our World in Data経由 | 2025年版 | 121 | 追加 |
| 電力の炭素強度 | Ember、Our World in Data経由 | 2025年 | 199 | 追加 |
| 食品のフットプリント | Poore & Nemecek（2018年）、Our World in Data経由 | 2010年 | 38 | 追加 |
| 1人あたりCO₂のクロスチェック | EDGAR、世界銀行経由 | 2024年 | 203 | 追加 |
| 英国の換算係数 | UK DESNZ | 2026年 | 15 | 新しいバージョン（e2024からe2026へ）、変更された値は0 |
| 英国の食事のフットプリント | Scarborough et al.、Nature Food | 2023年 | 6 | 改訂、変更された値は6 |

*出典：当サイトの変更履歴、2026年12月8日生成。「バージョン（vintage）」はデータセットの版を指し、行数は、保有している国・年または品目の行の数です。*

「年」の意味は、公表元によって異なります。データの年を指す場合もあれば、版の年を指す場合もあります。消費ベースのデータセットは、版の年にもとづいて2025と表示していますが、当サイトのファイルにある国別の値は2024年のものです。ページ上で重要になる場合は、数値の横にデータの年を示しています。

## 変わった2つのこと
**英国の換算係数、2024年版から2026年版へ。** DESNZは毎年、新しい係数を公表しています。2024年版の上に2026年版を読み込みました。自動車、フライト、暖房、公共交通についての15の係数で、2つのバージョンを比較した結果、変更された値は**0**と記録されました。ゼロは、比較の質以上のものではありません。「これら15行では、私たちのチェックで差異が見つからなかった」という意味として受け止め、より広い表での変更点については、DESNZ自身の注記をご覧ください。

**英国の食事のフットプリント。** 6つの食事の値すべてが、今回の実行で改訂として記録されました（バージョンのラベルは2023のままです）。分かりやすく言えば、同じ研究を再度取り込んだところ、最初の読み込みと値が異なっていたということです。示せる公表された改訂はないため、2023年の食事の数値が、著者によって更新されたものと受け取らないでください。

## 独立したクロスチェック
1つの出典は、誤っていることもあれば、定義が異なることもあります。そのため、欧州委員会共同研究センターの排出量データベースであるEDGARから、世界銀行を通じて1人あたりCO₂も読み込み、Global Carbon Projectの系列と比較しています。両者の差が最も大きい**40か国**を、EDGARの値とGlobal Carbon Projectの値の比として一覧にしています。人口500万人超の国のうち：

| 国 | GCP/OWID（1人あたりt、2023年） | EDGAR（1人あたりt、2024年） | 比 |
|---|---|---|---|
| マラウイ | 0.1 | 0.2 | 2.7 |
| イラク | 3.9 | 5.2 | 1.3 |
| ベトナム | 3.3 | 4.3 | 1.3 |
| トルクメニスタン | 8.6 | 10.9 | 1.3 |
| レバノン | 3.4 | 1.9 | 0.6 |

*出典：Global Carbon Project、Our World in Data経由（2023年）、EDGAR、世界銀行経由（2024年）。比は四捨五入前の値で計算しています。2つの系列は、異なる年を対象としています。*

このような差は想定されるものです。方法、燃料統計、年が異なり、0.1tでは小さな差でも大きな比になります。このクロスチェックは、国のページを注意して読むべき箇所を示すために使っており、どちらが正しいかを決めるためではありません。

## ご覧になる数値にとって何を意味するか
- **国のページ：** 1人あたりCO₂は2023年のもので、小数第1位に丸めています。
- **電力の炭素強度：** このリリースの世界平均は、1kWhあたり458g CO₂（2025年）です。
- **世界のCO₂：** 同じGlobal Carbon Projectの系列による、1人あたり4.67t（2023年）。
- **フライトと暖房：** 英国の係数、2026年版。

公表元が新しいデータを公開すると、読み込み直し、以前のバージョンと比較し、変更履歴にエントリを追加します。変更された数値を使うページは自動的に更新され、この種類の記事はそのログから生成されます。

## FAQ
**「追加」の記載が多いのはなぜですか?** 新しいサイトでの、各データセットの最初の読み込みだからです。今後のリリースでは、「改訂」や「新しいバージョン」のエントリが表示されます。

**各データセットの出典とライセンスはどこで確認できますか?** [データのページ](/data)です。

**研究に使っても信頼できますか?** 引用には、元の公表元をお使いください。それぞれにリンクしています。

## Sources
1. Global Carbon Project, Global Carbon Budget, https://globalcarbonbudget.org/ (accessed 8 Dec 2026).
2. Friedlingstein et al., Global Carbon Budget 2024, Earth System Science Data, https://essd.copernicus.org/articles/17/965/2025/ (accessed 8 Dec 2026).
3. Ember, electricity data, https://ember-energy.org/data/ (accessed 8 Dec 2026).
4. European Commission JRC, EDGAR emissions database, https://edgar.jrc.ec.europa.eu/ (accessed 8 Dec 2026).
5. UK DESNZ, Greenhouse gas reporting: conversion factors 2026, https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026 (accessed 8 Dec 2026).
6. Scarborough et al., Nature Food, 2023, https://www.nature.com/articles/s43016-023-00795-w (accessed 8 Dec 2026).
7. Our World in Data, CO₂ and greenhouse gas emissions, https://ourworldindata.org/co2-emissions (accessed 8 Dec 2026).
