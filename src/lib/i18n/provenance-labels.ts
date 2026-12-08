import type { LocaleCode } from "@family/i18n/locales";

export type ProvenanceId =
  | "owid-co2" | "owid-consumption" | "ember-grid" | "owid-food" | "wb-edgar" | "desnz-factors" | "diet-scarborough";

const OWID = "Our World in Data / Global Carbon Project";

/** Source label per dataset: publisher names stay as proper nouns, the descriptive part is localized. */
export const PROVENANCE_LABELS: Readonly<Record<LocaleCode, Readonly<Record<ProvenanceId, string>>>> = {
  en: {
    "owid-co2": `${OWID}, territorial CO2`, "owid-consumption": `${OWID}, consumption-based CO2`,
    "ember-grid": "Ember via Our World in Data, electricity carbon intensity", "owid-food": "Poore & Nemecek (2018) via Our World in Data",
    "wb-edgar": "EDGAR via World Bank, CO2 per capita (cross-check)", "desnz-factors": "UK DESNZ factors", "diet-scarborough": "Scarborough et al. (2023)",
  },
  es: {
    "owid-co2": `${OWID}, CO2 territorial`, "owid-consumption": `${OWID}, CO2 basado en el consumo`,
    "ember-grid": "Ember vía Our World in Data, intensidad de carbono de la electricidad", "owid-food": "Poore y Nemecek (2018) vía Our World in Data",
    "wb-edgar": "EDGAR vía Banco Mundial, CO2 per cápita (contraste)", "desnz-factors": "Factores del DESNZ del Reino Unido", "diet-scarborough": "Scarborough et al. (2023)",
  },
  de: {
    "owid-co2": `${OWID}, territoriales CO2`, "owid-consumption": `${OWID}, konsumbasiertes CO2`,
    "ember-grid": "Ember über Our World in Data, Kohlenstoffintensität des Stroms", "owid-food": "Poore & Nemecek (2018) über Our World in Data",
    "wb-edgar": "EDGAR über Weltbank, CO2 pro Kopf (Gegenprobe)", "desnz-factors": "Faktoren des britischen DESNZ", "diet-scarborough": "Scarborough et al. (2023)",
  },
  fr: {
    "owid-co2": `${OWID}, CO2 territorial`, "owid-consumption": `${OWID}, CO2 basé sur la consommation`,
    "ember-grid": "Ember via Our World in Data, intensité carbone de l'électricité", "owid-food": "Poore et Nemecek (2018) via Our World in Data",
    "wb-edgar": "EDGAR via Banque mondiale, CO2 par habitant (recoupement)", "desnz-factors": "Facteurs du DESNZ britannique", "diet-scarborough": "Scarborough et al. (2023)",
  },
  "zh-cn": {
    "owid-co2": `${OWID}，领土排放 CO2`, "owid-consumption": `${OWID}，基于消费的 CO2`,
    "ember-grid": "Ember（经 Our World in Data），电力碳强度", "owid-food": "Poore 和 Nemecek（2018，经 Our World in Data）",
    "wb-edgar": "EDGAR（经世界银行），人均 CO2（交叉核对）", "desnz-factors": "英国 DESNZ 排放因子", "diet-scarborough": "Scarborough 等（2023）",
  },
  ja: {
    "owid-co2": `${OWID}、領土ベースのCO2`, "owid-consumption": `${OWID}、消費ベースのCO2`,
    "ember-grid": "Ember（Our World in Data経由）、電力の炭素強度", "owid-food": "Poore & Nemecek（2018、Our World in Data経由）",
    "wb-edgar": "EDGAR（世界銀行経由）、1人あたりCO2（クロスチェック）", "desnz-factors": "英国DESNZの排出係数", "diet-scarborough": "Scarborough ほか（2023）",
  },
  pt: {
    "owid-co2": `${OWID}, CO2 territorial`, "owid-consumption": `${OWID}, CO2 baseado no consumo`,
    "ember-grid": "Ember via Our World in Data, intensidade carbónica da eletricidade", "owid-food": "Poore e Nemecek (2018) via Our World in Data",
    "wb-edgar": "EDGAR via Banco Mundial, CO2 per capita (verificação cruzada)", "desnz-factors": "Fatores do DESNZ do Reino Unido", "diet-scarborough": "Scarborough et al. (2023)",
  },
  it: {
    "owid-co2": `${OWID}, CO2 territoriale`, "owid-consumption": `${OWID}, CO2 basata sui consumi`,
    "ember-grid": "Ember tramite Our World in Data, intensità di carbonio dell'elettricità", "owid-food": "Poore e Nemecek (2018) tramite Our World in Data",
    "wb-edgar": "EDGAR tramite Banca Mondiale, CO2 pro capite (verifica incrociata)", "desnz-factors": "Fattori del DESNZ britannico", "diet-scarborough": "Scarborough et al. (2023)",
  },
};

export function provenanceLabel(locale: LocaleCode, id: string): string | undefined {
  return (PROVENANCE_LABELS[locale] as Readonly<Record<string, string>>)[id];
}

/** Dataset JSON-LD description for a country page. `{country}` and `{year}` are substituted. */
export const COUNTRY_DATASET_DESCRIPTION: Readonly<Record<LocaleCode, string>> = {
  en: "Per-person CO2 emissions for {country}, {year}.",
  es: "Emisiones de CO2 por persona de {country}, {year}.",
  de: "CO2-Emissionen pro Person für {country}, {year}.",
  fr: "Émissions de CO2 par personne pour {country}, {year}.",
  "zh-cn": "{country} {year} 年人均 CO2 排放量。",
  ja: "{country}の1人あたりCO2排出量、{year}年。",
  pt: "Emissões de CO2 por pessoa de {country}, {year}.",
  it: "Emissioni di CO2 pro capite per {country}, {year}.",
};
