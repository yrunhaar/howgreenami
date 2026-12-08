/** Copy for the Broadsheet home (sentence calculator, result, charts, billionaire teaser). Placeholders: {country} {avg} {world} {n} {pct}. */
import type { LocaleCode } from "@family/i18n/locales";

export interface HomeBroadsheetCopy {
  /** The lens word inside the localized H1, set in accent italic ("" = none, e.g. CJK). */
  readonly lens: string;
  readonly sub: string;
  /** Sentence: "{s1} [country]{s2} [diet] {s3} [n] {s4}" */
  readonly s1: string;
  readonly s2: string;
  readonly s3: string;
  readonly s4: string;
  readonly countryLabel: string;
  readonly dietLabel: string;
  readonly flightsLabel: string;
  readonly tag: string;
  readonly unit: string;
  readonly label: string;
  readonly compare: string;
  /** Four tiers: at or under 1.5 C share, under world average, up to 10 t, above. Aimed at the gap, never the reader. */
  readonly quips: readonly [string, string, string, string];
  readonly viewCountry: string;
  readonly chartH2: string;
  readonly chartDek: string;
  readonly tabTrend: string;
  readonly tabBench: string;
  readonly capTrend: string;
  readonly capBench: string;
  readonly you: string;
  readonly world: string;
  readonly paris: string;
  readonly note: string;
  readonly refineH2: string;
  readonly refineDek: string;
  readonly teaserEyebrow: string;
  readonly teaserH2: string;
  readonly teaserUnit: string;
  readonly teaserBody: string;
  readonly teaserMore: string;
  readonly teaserSource: string;
}

const OXFAM = "Oxfam, Carbon Billionaires (2022)";

export const HOME_BROADSHEET: Readonly<Record<LocaleCode, HomeBroadsheetCopy>> = {
  en: {
    lens: "green", sub: "Your year in tonnes of CO₂, next to everyone else’s.",
    s1: "I live in", s2: ", eat", s3: "and take", s4: "flights a year.",
    countryLabel: "Country", dietLabel: "Diet", flightsLabel: "Flights per year",
    tag: "Your footprint", unit: "t CO₂e",
    label: "a year, with a typical car, home and spending in {country}",
    compare: "{country} averages {avg} t. The world averages {world} t.",
    quips: [
      "At or under the 1.5 °C-aligned share. The heavy lifting is not yours.",
      "Below the world average. The richest 1% emit as much as the poorest two-thirds.",
      "About where much of {country} sits. Systems, not willpower, set most of this.",
      "A heavy year. Grids, cars and planes are built to make it so.",
    ],
    viewCountry: "See the country",
    chartH2: "Who is actually emitting", chartDek: "Per person, over time and against the benchmarks.",
    tabTrend: "Over time", tabBench: "Against the benchmarks",
    capTrend: "Tonnes of CO₂ per person per year, {country} and the world", capBench: "Tonnes of CO₂e per person per year",
    you: "You", world: "World average", paris: "1.5 °C-aligned share",
    note: "Country series are territorial CO₂; your figure is a consumption estimate, so compare with care.",
    refineH2: "Refine your number", refineDek: "Add your car, home energy and spending for a fuller estimate.",
    teaserEyebrow: "The billionaire gap", teaserH2: "Your year, next to a billionaire’s investments",
    teaserUnit: "years of you", teaserBody: "A billionaire’s investments emit about 3 million tonnes of CO₂ a year. That is {n} of your years, every year.",
    teaserMore: "Compare with a billionaire", teaserSource: `Source: ${OXFAM}.`,
  },
  es: {
    lens: "verde", sub: "Tu año en toneladas de CO₂, junto al de todos los demás.",
    s1: "Vivo en", s2: ", como", s3: "y hago", s4: "vuelos al año.",
    countryLabel: "País", dietLabel: "Dieta", flightsLabel: "Vuelos al año",
    tag: "Tu huella", unit: "t CO₂e",
    label: "al año, con un coche, un hogar y un consumo típicos en {country}",
    compare: "{country} promedia {avg} t. El mundo promedia {world} t.",
    quips: [
      "En o por debajo de la cuota compatible con 1,5 °C. El trabajo pesado no es tuyo.",
      "Por debajo del promedio mundial. El 1 % más rico emite tanto como los dos tercios más pobres.",
      "Cerca de donde está buena parte de {country}. Los sistemas, no la fuerza de voluntad, fijan casi todo.",
      "Un año pesado. Las redes, los coches y los aviones están hechos para que así sea.",
    ],
    viewCountry: "Ver el país",
    chartH2: "Quién emite de verdad", chartDek: "Por persona, a lo largo del tiempo y frente a las referencias.",
    tabTrend: "Con el tiempo", tabBench: "Frente a las referencias",
    capTrend: "Toneladas de CO₂ por persona al año, {country} y el mundo", capBench: "Toneladas de CO₂e por persona al año",
    you: "Tú", world: "Promedio mundial", paris: "Cuota compatible con 1,5 °C",
    note: "Las series por país son CO₂ territorial; tu cifra es una estimación de consumo, así que compara con cautela.",
    refineH2: "Afina tu cifra", refineDek: "Añade tu coche, la energía del hogar y tu consumo para una estimación más completa.",
    teaserEyebrow: "La brecha de los milmillonarios", teaserH2: "Tu año, junto a las inversiones de un milmillonario",
    teaserUnit: "años tuyos", teaserBody: "Las inversiones de un milmillonario emiten unos 3 millones de toneladas de CO₂ al año. Son {n} de tus años, cada año.",
    teaserMore: "Compárate con un milmillonario", teaserSource: `Fuente: ${OXFAM}.`,
  },
  de: {
    lens: "grün", sub: "Dein Jahr in Tonnen CO₂, neben dem aller anderen.",
    s1: "Ich lebe in", s2: ", esse", s3: "und fliege", s4: "Mal im Jahr.",
    countryLabel: "Land", dietLabel: "Ernährung", flightsLabel: "Flüge pro Jahr",
    tag: "Dein Fußabdruck", unit: "t CO₂e",
    label: "im Jahr, mit typischem Auto, Zuhause und Konsum in {country}",
    compare: "{country} liegt im Schnitt bei {avg} t. Die Welt bei {world} t.",
    quips: [
      "Auf oder unter dem 1,5-°C-kompatiblen Anteil. Die Hauptlast liegt nicht bei dir.",
      "Unter dem Weltdurchschnitt. Das reichste 1 % emittiert so viel wie die ärmsten zwei Drittel.",
      "Etwa dort, wo ein großer Teil von {country} liegt. Systeme, nicht Willenskraft, bestimmen das meiste.",
      "Ein schweres Jahr. Netze, Autos und Flugzeuge sind darauf ausgelegt.",
    ],
    viewCountry: "Zum Land",
    chartH2: "Wer wirklich ausstößt", chartDek: "Pro Kopf, im Zeitverlauf und gegen die Richtwerte.",
    tabTrend: "Im Zeitverlauf", tabBench: "Gegen die Richtwerte",
    capTrend: "Tonnen CO₂ pro Kopf und Jahr, {country} und die Welt", capBench: "Tonnen CO₂e pro Kopf und Jahr",
    you: "Du", world: "Weltdurchschnitt", paris: "1,5-°C-kompatibler Anteil",
    note: "Länderreihen sind territoriales CO₂; deine Zahl ist eine Konsumschätzung, vergleiche also mit Vorsicht.",
    refineH2: "Verfeinere deine Zahl", refineDek: "Ergänze Auto, Heizenergie und Konsum für eine vollständigere Schätzung.",
    teaserEyebrow: "Die Milliardärslücke", teaserH2: "Dein Jahr, neben den Investitionen eines Milliardärs",
    teaserUnit: "Jahre von dir", teaserBody: "Die Investitionen eines Milliardärs stoßen etwa 3 Millionen Tonnen CO₂ im Jahr aus. Das sind {n} deiner Jahre, jedes Jahr.",
    teaserMore: "Mit einem Milliardär vergleichen", teaserSource: `Quelle: ${OXFAM}.`,
  },
  fr: {
    lens: "écologique", sub: "Votre année en tonnes de CO₂, à côté de celle de tous les autres.",
    s1: "J’habite en", s2: ", je mange", s3: "et je prends", s4: "vols par an.",
    countryLabel: "Pays", dietLabel: "Alimentation", flightsLabel: "Vols par an",
    tag: "Votre empreinte", unit: "t CO₂e",
    label: "par an, avec une voiture, un logement et une consommation typiques en {country}",
    compare: "{country} émet en moyenne {avg} t. Le monde, {world} t.",
    quips: [
      "À la part compatible 1,5 °C ou en dessous. Le gros du travail n’est pas le vôtre.",
      "Sous la moyenne mondiale. Les 1 % les plus riches émettent autant que les deux tiers les plus pauvres.",
      "À peu près là où se trouve une bonne partie de {country}. Ce sont les systèmes, pas la volonté, qui décident l’essentiel.",
      "Une année lourde. Les réseaux, les voitures et les avions sont conçus pour cela.",
    ],
    viewCountry: "Voir le pays",
    chartH2: "Qui émet vraiment", chartDek: "Par personne, dans le temps et face aux repères.",
    tabTrend: "Dans le temps", tabBench: "Face aux repères",
    capTrend: "Tonnes de CO₂ par personne et par an, {country} et le monde", capBench: "Tonnes de CO₂e par personne et par an",
    you: "Vous", world: "Moyenne mondiale", paris: "Part compatible 1,5 °C",
    note: "Les séries par pays sont du CO₂ territorial ; votre chiffre est une estimation de consommation, comparez avec prudence.",
    refineH2: "Affinez votre chiffre", refineDek: "Ajoutez votre voiture, l’énergie du logement et vos dépenses pour une estimation plus complète.",
    teaserEyebrow: "L’écart des milliardaires", teaserH2: "Votre année, à côté des investissements d’un milliardaire",
    teaserUnit: "années de vous", teaserBody: "Les investissements d’un milliardaire émettent environ 3 millions de tonnes de CO₂ par an. Cela fait {n} de vos années, chaque année.",
    teaserMore: "Comparer avec un milliardaire", teaserSource: `Source : ${OXFAM}.`,
  },
  "zh-cn": {
    lens: "", sub: "把你一年的二氧化碳吨数，放在所有人旁边。",
    s1: "我住在", s2: "，饮食为", s3: "，每年乘飞机", s4: "次。",
    countryLabel: "国家", dietLabel: "饮食", flightsLabel: "每年航班数",
    tag: "你的足迹", unit: "吨 CO₂e",
    label: "每年，按{country}典型的汽车、住房和消费计算",
    compare: "{country}人均 {avg} 吨，全球人均 {world} 吨。",
    quips: [
      "在 1.5 °C 对应份额之内。重担不在你身上。",
      "低于全球平均。最富有的 1% 排放量相当于最贫穷的三分之二人口。",
      "大致是{country}多数人所在的位置。决定这一切的主要是制度，而不是意志力。",
      "排放较高的一年。电网、汽车和飞机本来就是这样设计的。",
    ],
    viewCountry: "查看该国",
    chartH2: "究竟是谁在排放", chartDek: "人均，随时间变化，并对照基准。",
    tabTrend: "随时间变化", tabBench: "对照基准",
    capTrend: "人均每年二氧化碳吨数：{country}与全球", capBench: "人均每年 CO₂e 吨数",
    you: "你", world: "全球平均", paris: "1.5 °C 对应份额",
    note: "国家序列为领土 CO₂；你的数字是消费估算，比较时请谨慎。",
    refineH2: "让数字更准确", refineDek: "补充汽车、家庭能源和消费，得到更完整的估算。",
    teaserEyebrow: "亿万富翁的差距", teaserH2: "你的一年，对比亿万富翁的投资",
    teaserUnit: "个你的年份", teaserBody: "一位亿万富翁的投资每年排放约 300 万吨二氧化碳，相当于你的 {n} 年，每年如此。",
    teaserMore: "与亿万富翁比较", teaserSource: `来源：${OXFAM}。`,
  },
  ja: {
    lens: "", sub: "あなたの1年のCO₂排出量を、みんなの隣に並べて。",
    s1: "私は", s2: "に住み、食事は", s3: "、飛行機は年に", s4: "回乗る。",
    countryLabel: "国", dietLabel: "食事", flightsLabel: "年間のフライト数",
    tag: "あなたのフットプリント", unit: "t CO₂e",
    label: "年間。{country}の標準的な車・住まい・消費を含む",
    compare: "{country}の平均は{avg} t、世界平均は{world} tです。",
    quips: [
      "1.5 °C整合の割当以下です。大きな負担はあなたのものではありません。",
      "世界平均より低めです。最も裕福な1%は、最も貧しい3分の2と同じだけ排出しています。",
      "{country}の多くの人と同じあたりです。大半は意志ではなく仕組みが決めています。",
      "排出の多い1年です。電力網も車も飛行機も、そうなるように作られています。",
    ],
    viewCountry: "国のページを見る",
    chartH2: "実際に排出しているのは誰か", chartDek: "1人あたり、時系列、そして基準との比較。",
    tabTrend: "時系列", tabBench: "基準との比較",
    capTrend: "1人あたり年間CO₂排出量（トン）：{country}と世界", capBench: "1人あたり年間CO₂e（トン）",
    you: "あなた", world: "世界平均", paris: "1.5 °C整合の割当",
    note: "国の系列は領土内のCO₂です。あなたの数値は消費ベースの推計なので、比較は慎重に。",
    refineH2: "数値を精緻にする", refineDek: "車、住宅のエネルギー、消費を加えると、より詳しい推計になります。",
    teaserEyebrow: "億万長者との差", teaserH2: "あなたの1年と、億万長者の投資",
    teaserUnit: "年分のあなた", teaserBody: "億万長者の投資は年間およそ300万トンのCO₂を排出します。あなたの{n}年分にあたり、毎年です。",
    teaserMore: "億万長者と比べる", teaserSource: `出典：${OXFAM}。`,
  },
  pt: {
    lens: "ecológico", sub: "O seu ano em toneladas de CO₂, ao lado do de todos os outros.",
    s1: "Vivo em", s2: ", como", s3: "e faço", s4: "voos por ano.",
    countryLabel: "País", dietLabel: "Alimentação", flightsLabel: "Voos por ano",
    tag: "A sua pegada", unit: "t CO₂e",
    label: "por ano, com carro, casa e consumo típicos em {country}",
    compare: "{country} emite em média {avg} t. O mundo, {world} t.",
    quips: [
      "Na parcela compatível com 1,5 °C ou abaixo. O trabalho pesado não é seu.",
      "Abaixo da média mundial. O 1% mais rico emite tanto quanto os dois terços mais pobres.",
      "Perto de onde está boa parte de {country}. Os sistemas, não a força de vontade, definem quase tudo.",
      "Um ano pesado. As redes, os carros e os aviões foram feitos para isso.",
    ],
    viewCountry: "Ver o país",
    chartH2: "Quem realmente emite", chartDek: "Por pessoa, ao longo do tempo e frente às referências.",
    tabTrend: "Ao longo do tempo", tabBench: "Frente às referências",
    capTrend: "Toneladas de CO₂ por pessoa por ano, {country} e o mundo", capBench: "Toneladas de CO₂e por pessoa por ano",
    you: "Você", world: "Média mundial", paris: "Parcela compatível com 1,5 °C",
    note: "As séries por país são CO₂ territorial; o seu valor é uma estimativa de consumo, compare com cautela.",
    refineH2: "Afine o seu número", refineDek: "Acrescente carro, energia da casa e consumo para uma estimativa mais completa.",
    teaserEyebrow: "A lacuna dos bilionários", teaserH2: "O seu ano, ao lado dos investimentos de um bilionário",
    teaserUnit: "anos seus", teaserBody: "Os investimentos de um bilionário emitem cerca de 3 milhões de toneladas de CO₂ por ano. São {n} dos seus anos, todos os anos.",
    teaserMore: "Compare com um bilionário", teaserSource: `Fonte: ${OXFAM}.`,
  },
  it: {
    lens: "verde", sub: "Il tuo anno in tonnellate di CO₂, accanto a quello di tutti gli altri.",
    s1: "Vivo in", s2: ", mangio", s3: "e faccio", s4: "voli all’anno.",
    countryLabel: "Paese", dietLabel: "Alimentazione", flightsLabel: "Voli all’anno",
    tag: "La tua impronta", unit: "t CO₂e",
    label: "all’anno, con auto, casa e consumi tipici in {country}",
    compare: "{country} emette in media {avg} t. Il mondo, {world} t.",
    quips: [
      "Alla quota compatibile con 1,5 °C o sotto. Il grosso del lavoro non è tuo.",
      "Sotto la media mondiale. Il 1% più ricco emette quanto i due terzi più poveri.",
      "Circa dove si trova buona parte di {country}. Sono i sistemi, non la forza di volontà, a decidere quasi tutto.",
      "Un anno pesante. Reti, auto e aerei sono fatti per questo.",
    ],
    viewCountry: "Vedi il paese",
    chartH2: "Chi emette davvero", chartDek: "Per persona, nel tempo e rispetto ai riferimenti.",
    tabTrend: "Nel tempo", tabBench: "Rispetto ai riferimenti",
    capTrend: "Tonnellate di CO₂ a persona all’anno, {country} e il mondo", capBench: "Tonnellate di CO₂e a persona all’anno",
    you: "Tu", world: "Media mondiale", paris: "Quota compatibile con 1,5 °C",
    note: "Le serie per paese sono CO₂ territoriale; il tuo valore è una stima dei consumi, confronta con cautela.",
    refineH2: "Affina il tuo numero", refineDek: "Aggiungi auto, energia della casa e consumi per una stima più completa.",
    teaserEyebrow: "Il divario dei miliardari", teaserH2: "Il tuo anno, accanto agli investimenti di un miliardario",
    teaserUnit: "anni tuoi", teaserBody: "Gli investimenti di un miliardario emettono circa 3 milioni di tonnellate di CO₂ all’anno. Sono {n} dei tuoi anni, ogni anno.",
    teaserMore: "Confrontati con un miliardario", teaserSource: `Fonte: ${OXFAM}.`,
  },
};

export function fillHome(template: string, vars: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");
}
