import type { LocaleCode } from "@family/i18n/locales";

export interface SiteCopy {
  /** Home link to /compare (was the odd "All countries" label). */
  readonly compareCountries: string;
  readonly supportLabel: string;
}

export const SITE_COPY: Readonly<Record<LocaleCode, SiteCopy>> = {
  en: { compareCountries: "Compare countries side by side", supportLabel: "Support and further reading" },
  es: { compareCountries: "Comparar países lado a lado", supportLabel: "Apoyo y lecturas recomendadas" },
  de: { compareCountries: "Länder nebeneinander vergleichen", supportLabel: "Unterstützung und weiterführende Lektüre" },
  fr: { compareCountries: "Comparer les pays côte à côte", supportLabel: "Soutien et lectures complémentaires" },
  pt: { compareCountries: "Comparar países lado a lado", supportLabel: "Apoio e leituras recomendadas" },
  it: { compareCountries: "Confronta i paesi fianco a fianco", supportLabel: "Sostegno e letture di approfondimento" },
  ja: { compareCountries: "国を並べて比較する", supportLabel: "サポートと参考文献" },
  "zh-cn": { compareCountries: "并排比较各国", supportLabel: "支持与延伸阅读" },
};
