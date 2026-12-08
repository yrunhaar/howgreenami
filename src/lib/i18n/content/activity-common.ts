import type { LocaleCode } from "@family/i18n/locales";

export interface ActivityCommon {
  readonly sources: string; readonly relative: string; readonly note: string; readonly country: string;
  readonly grid: string; readonly desnz: string; readonly ember: string; readonly owidTravel: string;
  readonly cities: Readonly<Record<string, string>>;
}

const C = (london: string, paris: string, rome: string, athens: string, ny: string, tokyo: string, sydney: string, singapore: string, la: string, frankfurt: string, capeTown: string) =>
  ({ London: london, Paris: paris, Rome: rome, Athens: athens, "New York": ny, Tokyo: tokyo, Sydney: sydney, Singapore: singapore, "Los Angeles": la, Frankfurt: frankfurt, "Cape Town": capeTown }) as const;

/** Shared labels and city names for the activity pages. `{y}` is the DESNZ edition year. */
export const ACTIVITY_COMMON: Readonly<Record<LocaleCode, ActivityCommon>> = {
  en: { sources: "Sources", relative: "Relative", note: "Note", country: "Country", grid: "Grid intensity", desnz: "UK DESNZ GHG Reporting Conversion Factors {y}", ember: "Ember (via Our World in Data)", owidTravel: "Our World in Data: travel and CO2", cities: C("London", "Paris", "Rome", "Athens", "New York", "Tokyo", "Sydney", "Singapore", "Los Angeles", "Frankfurt", "Cape Town") },
  es: { sources: "Fuentes", relative: "Relativo", note: "Nota", country: "País", grid: "Intensidad de la red", desnz: "DESNZ del Reino Unido: factores de conversión de emisiones {y}", ember: "Ember (vía Our World in Data)", owidTravel: "Our World in Data: viajes y CO2", cities: C("Londres", "París", "Roma", "Atenas", "Nueva York", "Tokio", "Sídney", "Singapur", "Los Ángeles", "Fráncfort", "Ciudad del Cabo") },
  de: { sources: "Quellen", relative: "Relativ", note: "Hinweis", country: "Land", grid: "Netzintensität", desnz: "Britisches DESNZ: Emissionsumrechnungsfaktoren {y}", ember: "Ember (über Our World in Data)", owidTravel: "Our World in Data: Reisen und CO2", cities: C("London", "Paris", "Rom", "Athen", "New York", "Tokio", "Sydney", "Singapur", "Los Angeles", "Frankfurt", "Kapstadt") },
  fr: { sources: "Sources", relative: "Relatif", note: "Remarque", country: "Pays", grid: "Intensité du réseau", desnz: "DESNZ britannique : facteurs de conversion des émissions {y}", ember: "Ember (via Our World in Data)", owidTravel: "Our World in Data : voyages et CO2", cities: C("Londres", "Paris", "Rome", "Athènes", "New York", "Tokyo", "Sydney", "Singapour", "Los Angeles", "Francfort", "Le Cap") },
  pt: { sources: "Fontes", relative: "Relativo", note: "Nota", country: "País", grid: "Intensidade da rede", desnz: "DESNZ do Reino Unido: fatores de conversão de emissões {y}", ember: "Ember (via Our World in Data)", owidTravel: "Our World in Data: viagens e CO2", cities: C("Londres", "Paris", "Roma", "Atenas", "Nova Iorque", "Tóquio", "Sydney", "Singapura", "Los Angeles", "Frankfurt", "Cidade do Cabo") },
  it: { sources: "Fonti", relative: "Relativo", note: "Nota", country: "Paese", grid: "Intensità della rete", desnz: "DESNZ del Regno Unito: fattori di conversione delle emissioni {y}", ember: "Ember (tramite Our World in Data)", owidTravel: "Our World in Data: viaggi e CO2", cities: C("Londra", "Parigi", "Roma", "Atene", "New York", "Tokyo", "Sydney", "Singapore", "Los Angeles", "Francoforte", "Città del Capo") },
  ja: { sources: "出典", relative: "相対", note: "備考", country: "国", grid: "電力の炭素強度", desnz: "英国DESNZ 温室効果ガス換算係数 {y}", ember: "Ember(Our World in Data経由)", owidTravel: "Our World in Data: 移動とCO2", cities: C("ロンドン", "パリ", "ローマ", "アテネ", "ニューヨーク", "東京", "シドニー", "シンガポール", "ロサンゼルス", "フランクフルト", "ケープタウン") },
  "zh-cn": { sources: "来源", relative: "相对值", note: "备注", country: "国家", grid: "电网强度", desnz: "英国DESNZ温室气体换算系数 {y}", ember: "Ember(经由Our World in Data)", owidTravel: "Our World in Data:出行与CO2", cities: C("伦敦", "巴黎", "罗马", "雅典", "纽约", "东京", "悉尼", "新加坡", "洛杉矶", "法兰克福", "开普敦") },
};
