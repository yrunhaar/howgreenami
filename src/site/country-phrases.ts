/**
 * Hand-written "in X" / "of X" phrases (en, es, de, fr, pt, it) for the
 * countries that are published today and are not in the shared family list.
 * Countries without an entry here fall back to the generic pattern in
 * countries.ts; review that fallback before publishing them (WP G2).
 */
export type Phrase = readonly [inPhrase: string, ofPhrase: string];
export type PhraseSet = readonly [en: Phrase, es: Phrase, de: Phrase, fr: Phrase, pt: Phrase, it: Phrase];

const P = (...sets: PhraseSet): PhraseSet => sets;

export const COUNTRY_PHRASES: Readonly<Record<string, PhraseSet>> = {
  AR: P(["in Argentina", "of Argentina"], ["en Argentina", "de Argentina"], ["in Argentinien", "von Argentinien"], ["en Argentine", "de l'Argentine"], ["na Argentina", "da Argentina"], ["in Argentina", "dell'Argentina"]),
  RU: P(["in Russia", "of Russia"], ["en Rusia", "de Rusia"], ["in Russland", "von Russland"], ["en Russie", "de la Russie"], ["na Rússia", "da Rússia"], ["in Russia", "della Russia"]),
  TR: P(["in Turkey", "of Turkey"], ["en Turquía", "de Turquía"], ["in der Türkei", "von der Türkei"], ["en Turquie", "de la Turquie"], ["na Turquia", "da Turquia"], ["in Turchia", "della Turchia"]),
  UA: P(["in Ukraine", "of Ukraine"], ["en Ucrania", "de Ucrania"], ["in der Ukraine", "von der Ukraine"], ["en Ukraine", "de l'Ukraine"], ["na Ucrânia", "da Ucrânia"], ["in Ucraina", "dell'Ucraina"]),
  ID: P(["in Indonesia", "of Indonesia"], ["en Indonesia", "de Indonesia"], ["in Indonesien", "von Indonesien"], ["en Indonésie", "de l'Indonésie"], ["na Indonésia", "da Indonésia"], ["in Indonesia", "dell'Indonesia"]),
  VN: P(["in Vietnam", "of Vietnam"], ["en Vietnam", "de Vietnam"], ["in Vietnam", "von Vietnam"], ["au Viêt Nam", "du Viêt Nam"], ["no Vietnã", "do Vietnã"], ["in Vietnam", "del Vietnam"]),
  TH: P(["in Thailand", "of Thailand"], ["en Tailandia", "de Tailandia"], ["in Thailand", "von Thailand"], ["en Thaïlande", "de la Thaïlande"], ["na Tailândia", "da Tailândia"], ["in Thailandia", "della Thailandia"]),
  PH: P(["in the Philippines", "of the Philippines"], ["en Filipinas", "de Filipinas"], ["auf den Philippinen", "von den Philippinen"], ["aux Philippines", "des Philippines"], ["nas Filipinas", "das Filipinas"], ["nelle Filippine", "delle Filippine"]),
  MY: P(["in Malaysia", "of Malaysia"], ["en Malasia", "de Malasia"], ["in Malaysia", "von Malaysia"], ["en Malaisie", "de la Malaisie"], ["na Malásia", "da Malásia"], ["in Malesia", "della Malesia"]),
  PK: P(["in Pakistan", "of Pakistan"], ["en Pakistán", "de Pakistán"], ["in Pakistan", "von Pakistan"], ["au Pakistan", "du Pakistan"], ["no Paquistão", "do Paquistão"], ["in Pakistan", "del Pakistan"]),
  BD: P(["in Bangladesh", "of Bangladesh"], ["en Bangladés", "de Bangladés"], ["in Bangladesch", "von Bangladesch"], ["au Bangladesh", "du Bangladesh"], ["em Bangladesh", "de Bangladesh"], ["in Bangladesh", "del Bangladesh"]),
  EG: P(["in Egypt", "of Egypt"], ["en Egipto", "de Egipto"], ["in Ägypten", "von Ägypten"], ["en Égypte", "d'Égypte"], ["no Egito", "do Egito"], ["in Egitto", "dell'Egitto"]),
  NG: P(["in Nigeria", "of Nigeria"], ["en Nigeria", "de Nigeria"], ["in Nigeria", "von Nigeria"], ["au Nigeria", "du Nigeria"], ["na Nigéria", "da Nigéria"], ["in Nigeria", "della Nigeria"]),
  KE: P(["in Kenya", "of Kenya"], ["en Kenia", "de Kenia"], ["in Kenia", "von Kenia"], ["au Kenya", "du Kenya"], ["no Quênia", "do Quênia"], ["in Kenya", "del Kenya"]),
  MA: P(["in Morocco", "of Morocco"], ["en Marruecos", "de Marruecos"], ["in Marokko", "von Marokko"], ["au Maroc", "du Maroc"], ["em Marrocos", "de Marrocos"], ["in Marocco", "del Marocco"]),
  SA: P(["in Saudi Arabia", "of Saudi Arabia"], ["en Arabia Saudí", "de Arabia Saudí"], ["in Saudi-Arabien", "von Saudi-Arabien"], ["en Arabie saoudite", "d'Arabie saoudite"], ["na Arábia Saudita", "da Arábia Saudita"], ["in Arabia Saudita", "dell'Arabia Saudita"]),
  AE: P(["in the United Arab Emirates", "of the United Arab Emirates"], ["en los Emiratos Árabes Unidos", "de los Emiratos Árabes Unidos"], ["in den Vereinigten Arabischen Emiraten", "von den Vereinigten Arabischen Emiraten"], ["aux Émirats arabes unis", "des Émirats arabes unis"], ["nos Emirados Árabes Unidos", "dos Emirados Árabes Unidos"], ["negli Emirati Arabi Uniti", "degli Emirati Arabi Uniti"]),
  IL: P(["in Israel", "of Israel"], ["en Israel", "de Israel"], ["in Israel", "von Israel"], ["en Israël", "d'Israël"], ["em Israel", "de Israel"], ["in Israele", "di Israele"]),
  QA: P(["in Qatar", "of Qatar"], ["en Catar", "de Catar"], ["in Katar", "von Katar"], ["au Qatar", "du Qatar"], ["no Catar", "do Catar"], ["in Qatar", "del Qatar"]),
  GR: P(["in Greece", "of Greece"], ["en Grecia", "de Grecia"], ["in Griechenland", "von Griechenland"], ["en Grèce", "de la Grèce"], ["na Grécia", "da Grécia"], ["in Grecia", "della Grecia"]),
  HU: P(["in Hungary", "of Hungary"], ["en Hungría", "de Hungría"], ["in Ungarn", "von Ungarn"], ["en Hongrie", "de la Hongrie"], ["na Hungria", "da Hungria"], ["in Ungheria", "dell'Ungheria"]),
  RO: P(["in Romania", "of Romania"], ["en Rumanía", "de Rumanía"], ["in Rumänien", "von Rumänien"], ["en Roumanie", "de la Roumanie"], ["na Romênia", "da Romênia"], ["in Romania", "della Romania"]),
};
