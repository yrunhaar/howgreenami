/** UI strings for intent landings, all eight locales. */
import type { LocaleCode } from "@family/i18n/locales";

export interface LandingUi {
  readonly home: string;
  readonly faq: string;
  readonly related: string;
  readonly calculator: string;
  readonly country: string;
  readonly territorial: string;
  readonly consumption: string;
  readonly grid: string;
  readonly perPerson: string;
  readonly level: string;
  readonly poorami: string;
  readonly afford: string;
  readonly guides: string;
  readonly insights: string;
  readonly world: string;
  readonly parisLevel: string;
}

export const LANDING_UI: Readonly<Record<LocaleCode, LandingUi>> = {
  en: { home: "Home", faq: "Frequently asked questions", related: "Keep exploring", calculator: "The full calculator", country: "Country", territorial: "At home (t CO₂ per person)", consumption: "Incl. imports (t CO₂ per person)", grid: "g CO₂ per kWh", perPerson: "t CO₂ per person", level: "Reference", poorami: "howpoorami.org: where do you rank on income and wealth?", afford: "howaffordable.org: can you afford a home?", guides: "Guides", insights: "Insights", world: "World average", parisLevel: "1.5 °C-aligned level, 2030 (illustrative)" },
  es: { home: "Inicio", faq: "Preguntas frecuentes", related: "Sigue explorando", calculator: "La calculadora completa", country: "País", territorial: "En casa (t CO₂ por persona)", consumption: "Con importaciones (t CO₂ por persona)", grid: "g CO₂ por kWh", perPerson: "t CO₂ por persona", level: "Referencia", poorami: "howpoorami.org: ¿dónde te sitúas en ingresos y patrimonio?", afford: "howaffordable.org: ¿puedes pagar una vivienda?", guides: "Guías", insights: "Análisis", world: "Media mundial", parisLevel: "Nivel compatible con 1,5 °C, 2030 (ilustrativo)" },
  de: { home: "Startseite", faq: "Häufige Fragen", related: "Weiterlesen", calculator: "Der vollständige Rechner", country: "Land", territorial: "Im Inland (t CO₂ pro Person)", consumption: "Inkl. Importe (t CO₂ pro Person)", grid: "g CO₂ pro kWh", perPerson: "t CO₂ pro Person", level: "Referenz", poorami: "howpoorami.org: Wo stehst du bei Einkommen und Vermögen?", afford: "howaffordable.org: Kannst du dir ein Zuhause leisten?", guides: "Ratgeber", insights: "Analysen", world: "Weltdurchschnitt", parisLevel: "1,5-°C-verträgliches Niveau 2030 (illustrativ)" },
  fr: { home: "Accueil", faq: "Questions fréquentes", related: "Pour aller plus loin", calculator: "Le calculateur complet", country: "Pays", territorial: "Sur place (t CO₂ par personne)", consumption: "Importations incluses (t CO₂ par personne)", grid: "g CO₂ par kWh", perPerson: "t CO₂ par personne", level: "Référence", poorami: "howpoorami.org : où vous situez-vous en revenus et patrimoine ?", afford: "howaffordable.org : pouvez-vous vous loger ?", guides: "Guides", insights: "Analyses", world: "Moyenne mondiale", parisLevel: "Niveau compatible 1,5 °C, 2030 (illustratif)" },
  "zh-cn": { home: "首页", faq: "常见问题", related: "继续探索", calculator: "完整计算器", country: "国家", territorial: "境内排放(吨二氧化碳/人)", consumption: "含进口(吨二氧化碳/人)", grid: "克二氧化碳/千瓦时", perPerson: "吨二氧化碳/人", level: "参照", poorami: "howpoorami.org:你的收入和财富排在哪里?", afford: "howaffordable.org:你买得起房吗?", guides: "指南", insights: "分析", world: "全球平均", parisLevel: "1.5 °C 对应水平,2030 年(示意)" },
  ja: { home: "ホーム", faq: "よくある質問", related: "さらに見る", calculator: "完全版の計算ツール", country: "国", territorial: "国内排出(t CO₂/人)", consumption: "輸入分を含む(t CO₂/人)", grid: "g CO₂/kWh", perPerson: "t CO₂/人", level: "基準", poorami: "howpoorami.org: 収入と資産で自分はどこ?", afford: "howaffordable.org: 住まいは買える?", guides: "ガイド", insights: "分析", world: "世界平均", parisLevel: "1.5 °Cに整合する水準(2030年、例示)" },
  pt: { home: "Início", faq: "Perguntas frequentes", related: "Continue a explorar", calculator: "A calculadora completa", country: "País", territorial: "Em casa (t CO₂ por pessoa)", consumption: "Com importações (t CO₂ por pessoa)", grid: "g CO₂ por kWh", perPerson: "t CO₂ por pessoa", level: "Referência", poorami: "howpoorami.org: onde está em rendimento e riqueza?", afford: "howaffordable.org: consegue comprar casa?", guides: "Guias", insights: "Análises", world: "Média mundial", parisLevel: "Nível compatível com 1,5 °C, 2030 (ilustrativo)" },
  it: { home: "Home", faq: "Domande frequenti", related: "Continua a esplorare", calculator: "Il calcolatore completo", country: "Paese", territorial: "In casa (t CO₂ a persona)", consumption: "Con importazioni (t CO₂ a persona)", grid: "g CO₂ per kWh", perPerson: "t CO₂ a persona", level: "Riferimento", poorami: "howpoorami.org: dove ti collochi per reddito e patrimonio?", afford: "howaffordable.org: puoi permetterti una casa?", guides: "Guide", insights: "Analisi", world: "Media mondiale", parisLevel: "Livello compatibile con 1,5 °C, 2030 (indicativo)" },
};
