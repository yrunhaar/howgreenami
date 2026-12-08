/** Insights hub copy per locale (kept free of component imports so build scripts can read it). */
import type { LocaleCode } from "@family/i18n/locales";

export interface InsightsHubCopy { readonly title: string; readonly description: string; readonly intro: string }

export const INSIGHTS_HUB_ALL: Readonly<Record<LocaleCode, InsightsHubCopy>> = {
  en: {
    title: "Insights: your footprint, in context",
    description: "Data-driven reads on carbon footprints: grids, diets, flights and who emits what, built on open data with the source and year for every number.",
    intro: "Short, sourced reads on carbon footprints. Every figure is bound to the data on this site, labelled with its year and linked to its source.",
  },
  de: {
    title: "Analysen: Ihr Fußabdruck im Zusammenhang",
    description: "Datenbasierte Beiträge zu CO2-Fußabdrücken: Stromnetze, Ernährung, Flüge und wer wie viel ausstößt, auf offenen Daten mit Quelle und Jahr für jede Zahl.",
    intro: "Kurze, belegte Beiträge zu CO2-Fußabdrücken. Jede Zahl stammt aus den Daten dieser Website, ist mit ihrem Jahr gekennzeichnet und mit ihrer Quelle verlinkt.",
  },
  es: {
    title: "Análisis: tu huella, en contexto",
    description: "Lecturas basadas en datos sobre huellas de carbono: redes eléctricas, dietas, vuelos y quién emite qué, con datos abiertos y la fuente y el año de cada cifra.",
    intro: "Lecturas breves y con fuentes sobre huellas de carbono. Cada cifra procede de los datos de este sitio, indica su año y enlaza a su fuente.",
  },
  fr: {
    title: "Analyses : votre empreinte, en contexte",
    description: "Des lectures fondées sur les données au sujet des empreintes carbone : réseaux électriques, alimentation, vols et qui émet quoi, avec la source et l'année de chaque chiffre.",
    intro: "De courtes analyses sourcées sur les empreintes carbone. Chaque chiffre provient des données de ce site, porte son année et renvoie à sa source.",
  },
  "zh-cn": {
    title: "洞察：把你的碳足迹放进背景",
    description: "基于数据的碳足迹解读：电网、饮食、航班，以及谁排放了多少。全部基于开放数据，每个数字都标注来源和年份。",
    intro: "简短且有来源的碳足迹解读。每个数字都来自本站数据，标注年份并链接到来源。",
  },
  ja: {
    title: "インサイト：あなたのフットプリントを文脈の中で",
    description: "電力網、食事、フライト、誰がどれだけ排出しているかなど、カーボンフットプリントをデータで読み解きます。オープンデータに基づき、すべての数字に出典と年を付けています。",
    intro: "出典付きの短い解説です。数字はすべて本サイトのデータに基づき、年を明記し、出典にリンクしています。",
  },
  pt: {
    title: "Análises: a sua pegada, em contexto",
    description: "Leituras baseadas em dados sobre pegadas de carbono: redes elétricas, dietas, voos e quem emite o quê, com dados abertos e a fonte e o ano de cada número.",
    intro: "Leituras curtas e com fontes sobre pegadas de carbono. Cada número vem dos dados deste site, indica o seu ano e liga à sua fonte.",
  },
  it: {
    title: "Approfondimenti: la tua impronta, nel contesto",
    description: "Letture basate sui dati sulle impronte di carbonio: reti elettriche, diete, voli e chi emette cosa, con dati aperti e fonte e anno per ogni cifra.",
    intro: "Brevi letture con fonti sulle impronte di carbonio. Ogni cifra proviene dai dati di questo sito, indica il suo anno e rimanda alla sua fonte.",
  },
};
