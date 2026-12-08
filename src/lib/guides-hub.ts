/** Guides hub copy per locale (kept free of component imports so build scripts can read it). */
import type { LocaleCode } from "@family/i18n/locales";

export interface GuidesHubCopy { readonly title: string; readonly description: string; readonly intro: string }
export const GUIDES_HUB: Readonly<Record<LocaleCode, GuidesHubCopy>> = {
  en: { title: "Guides", description: "Plain-language guides to how carbon footprints and emissions are measured, with numbered sources.", intro: "Plain-language explainers on how emissions are measured. Every claim cites a numbered source." },
  es: { title: "Guías", description: "Guías en lenguaje claro sobre cómo se miden las huellas de carbono y las emisiones, con fuentes numeradas.", intro: "Explicaciones claras sobre cómo se miden las emisiones. Cada afirmación cita una fuente numerada." },
  de: { title: "Ratgeber", description: "Verständliche Ratgeber dazu, wie CO2-Fußabdrücke und Emissionen gemessen werden, mit nummerierten Quellen.", intro: "Verständliche Erklärungen dazu, wie Emissionen gemessen werden. Jede Aussage nennt eine nummerierte Quelle." },
  fr: { title: "Guides", description: "Des guides en langage clair sur la mesure des empreintes carbone et des émissions, avec des sources numérotées.", intro: "Des explications claires sur la mesure des émissions. Chaque affirmation cite une source numérotée." },
  "zh-cn": { title: "指南", description: "用通俗语言讲解碳足迹和排放是如何测算的，并附编号来源。", intro: "用通俗语言讲解排放是如何测算的。每一项论断都标注了编号来源。" },
  ja: { title: "ガイド", description: "カーボンフットプリントと排出量がどのように測定されるかを、番号付きの出典とともにやさしく解説します。", intro: "排出量の測り方をやさしく解説します。主張にはすべて番号付きの出典を付けています。" },
  pt: { title: "Guias", description: "Guias em linguagem simples sobre como se medem pegadas de carbono e emissões, com fontes numeradas.", intro: "Explicações simples sobre como as emissões são medidas. Cada afirmação cita uma fonte numerada." },
  it: { title: "Guide", description: "Guide in linguaggio semplice su come si misurano impronte di carbonio ed emissioni, con fonti numerate.", intro: "Spiegazioni semplici su come si misurano le emissioni. Ogni affermazione cita una fonte numerata." },
};
