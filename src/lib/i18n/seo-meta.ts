/**
 * Localized SEO strings: brand, home title, per-section titles and
 * descriptions, and the country-page templates.
 *
 * Titles never carry the brand except `homeTitle`; `buildMetadata` appends
 * "| brand" exactly once. Country templates take {inCountry} (the localized
 * "in Germany" phrase), {country}, {value} (t CO2 per person) and {ratio}
 * (multiple of the world average).
 */
import type { LocaleCode } from "@family/i18n/locales";
import type { ContentSection } from "@/site.config";

export type SectionMeta = readonly [title: string, description: string];

export interface SeoStrings {
  readonly brand: string;
  readonly homeTitle: string;
  readonly countryTitle: string;
  /** Grammar-free title for countries without curated in/of phrases. */
  readonly countryTitleNeutral: string;
  readonly countryDescription: string;
  readonly sections: Readonly<Record<ContentSection, SectionMeta>>;
}

export const SEO_META: Readonly<Record<LocaleCode, SeoStrings>> = {
  en: {
    brand: "How Green Am I?",
    homeTitle: "How Green Am I? · Personal Carbon Footprint Calculator",
    countryTitle: "Carbon footprint {inCountry}: {value} t CO₂ per person",
    countryTitleNeutral: "Carbon footprint · {country}: {value} t CO₂ per person",
    countryDescription:
      "{country} emits {value} tonnes of CO2 per person per year, {ratio}× the world average. Calculate your own footprint and see how you compare with the Paris-aligned target.",
    sections: {
      compare: ["Compare countries by per-capita CO2", "Pick countries side by side: per-capita CO2, total emissions and electricity grid carbon intensity. Real public data."],
      flights: ["Flight CO2 calculator: how much your flight emits", "Emission factors for short, medium and long-haul flights, with round-trip CO2 for popular routes and how each compares to the Paris-aligned annual budget."],
      diet: ["Diet and CO2: what your food emits", "Annual CO2 for diets from heavy-meat to vegan, based on peer-reviewed cohort estimates, and what a change would save."],
      "electric-cars": ["Electric car vs petrol: CO2 per kilometre by country", "How much CO2 an electric car saves compared with petrol and diesel, depending on your country's electricity grid."],
      map: ["World map of CO2 emissions per capita", "Interactive map of per-capita CO2, electricity grid intensity and total emissions for every country. Click a country for the full breakdown."],
      heating: ["Home heating CO2: heat pump vs gas vs oil", "Per-kWh emissions by heating fuel, and how heat pump emissions vary across national grids."],
      transport: ["Transport CO2: car, train, bus and bike per kilometre", "Emissions per passenger-kilometre for every common mode of transport, from petrol cars to trains."],
      report: ["Carbon footprint report (PDF)", "A free, private PDF report of your carbon footprint: diet, transport, flights and home, with country, world and Paris-aligned context."],
      about: ["About", "Why this site exists: open data, real numbers, no tracking. A personal carbon footprint with sources you can audit."],
      faq: ["Frequently asked questions", "Answers about how the carbon footprint is calculated, where the data comes from and how to read the results."],
      methodology: ["Methodology and sources", "How your answers become tonnes of CO2: emission factors, country grid intensities, dietary estimates and the full source list."],
    },
  },
  es: {
    brand: "¿Qué tan verde soy?",
    homeTitle: "¿Qué tan verde soy? · Calculadora de huella de carbono personal",
    countryTitle: "Huella de carbono {inCountry}: {value} t CO₂ por persona",
    countryTitleNeutral: "Huella de carbono · {country}: {value} t CO₂ por persona",
    countryDescription:
      "{country} emite {value} toneladas de CO2 por persona al año, {ratio}× la media mundial. Calcula tu propia huella y compárala con el objetivo alineado con París.",
    sections: {
      compare: ["Comparar países por CO2 per cápita", "Compara países lado a lado: CO2 per cápita, emisiones totales e intensidad de carbono de la red eléctrica. Datos públicos reales."],
      flights: ["Calculadora de CO2 de vuelos: cuánto emite tu viaje", "Factores de emisión de vuelos cortos, medios y largos, con el CO2 de ida y vuelta de rutas populares frente al presupuesto anual alineado con París."],
      diet: ["Dieta y CO2: lo que emiten tus alimentos", "CO2 anual de dietas desde las ricas en carne hasta la vegana, según estimaciones revisadas por pares, y lo que ahorraría un cambio."],
      "electric-cars": ["Coche eléctrico frente a gasolina: CO2 por kilómetro según el país", "Cuánto CO2 ahorra un coche eléctrico frente a gasolina y diésel, según la red eléctrica de tu país."],
      map: ["Mapa mundial de emisiones de CO2 per cápita", "Mapa interactivo del CO2 per cápita, la intensidad de la red eléctrica y las emisiones totales de cada país. Haz clic en un país para ver el detalle."],
      heating: ["CO2 de la calefacción: bomba de calor, gas o gasóleo", "Emisiones por kWh según el combustible de calefacción y cómo varían las de la bomba de calor entre redes eléctricas."],
      transport: ["CO2 del transporte: coche, tren, autobús y bici por kilómetro", "Emisiones por pasajero-kilómetro de cada medio de transporte habitual, del coche de gasolina al tren."],
      report: ["Informe de huella de carbono (PDF)", "Un informe PDF gratuito y privado de tu huella de carbono: dieta, transporte, vuelos y hogar, con el contexto del país, el mundo y París."],
      about: ["Sobre el proyecto", "Por qué existe este sitio: datos abiertos, cifras reales, sin rastreo. Una huella de carbono personal con fuentes que puedes comprobar."],
      faq: ["Preguntas frecuentes", "Respuestas sobre cómo se calcula la huella de carbono, de dónde vienen los datos y cómo leer los resultados."],
      methodology: ["Metodología y fuentes", "Cómo tus respuestas se convierten en toneladas de CO2: factores de emisión, intensidad de la red por país, estimaciones de dieta y lista completa de fuentes."],
    },
  },
  de: {
    brand: "Wie grün bin ich?",
    homeTitle: "Wie grün bin ich? · Rechner für den persönlichen CO2-Fußabdruck",
    countryTitle: "CO2-Fußabdruck {inCountry}: {value} t CO₂ pro Person",
    countryTitleNeutral: "CO2-Fußabdruck · {country}: {value} t CO₂ pro Person",
    countryDescription:
      "{country} stößt {value} Tonnen CO2 pro Person und Jahr aus, das {ratio}-Fache des Weltdurchschnitts. Berechne deinen eigenen Fußabdruck und vergleiche ihn mit dem Paris-Ziel.",
    sections: {
      compare: ["Länder nach CO2 pro Kopf vergleichen", "Länder nebeneinander: CO2 pro Kopf, Gesamtemissionen und CO2-Intensität des Stromnetzes. Echte öffentliche Daten."],
      flights: ["Flug-CO2-Rechner: So viel emittiert dein Flug", "Emissionsfaktoren für Kurz-, Mittel- und Langstreckenflüge, mit CO2 für Hin- und Rückflug beliebter Strecken im Vergleich zum Paris-konformen Jahresbudget."],
      diet: ["Ernährung und CO2: Was dein Essen ausstößt", "Jährliches CO2 für Ernährungsweisen von fleischlastig bis vegan, nach begutachteten Kohortenschätzungen, und was eine Umstellung spart."],
      "electric-cars": ["Elektroauto gegen Benziner: CO2 pro Kilometer nach Land", "Wie viel CO2 ein Elektroauto gegenüber Benzin und Diesel spart, abhängig vom Stromnetz deines Landes."],
      map: ["Weltkarte der CO2-Emissionen pro Kopf", "Interaktive Karte mit CO2 pro Kopf, Netz-Intensität und Gesamtemissionen jedes Landes. Klicke auf ein Land für alle Details."],
      heating: ["Heizungs-CO2: Wärmepumpe, Gas oder Öl", "Emissionen pro kWh nach Heizenergie und wie die Emissionen von Wärmepumpen je nach Stromnetz schwanken."],
      transport: ["Verkehrs-CO2: Auto, Bahn, Bus und Rad pro Kilometer", "Emissionen pro Personenkilometer für alle gängigen Verkehrsmittel, vom Benziner bis zur Bahn."],
      report: ["CO2-Fußabdruck-Bericht (PDF)", "Ein kostenloser, privater PDF-Bericht über deinen CO2-Fußabdruck: Ernährung, Verkehr, Flüge und Zuhause, mit Einordnung zu Land, Welt und Paris-Ziel."],
      about: ["Über das Projekt", "Warum es diese Seite gibt: offene Daten, echte Zahlen, kein Tracking. Ein persönlicher CO2-Fußabdruck mit prüfbaren Quellen."],
      faq: ["Häufige Fragen", "Antworten dazu, wie der CO2-Fußabdruck berechnet wird, woher die Daten stammen und wie du die Ergebnisse liest."],
      methodology: ["Methodik und Quellen", "Wie aus deinen Antworten Tonnen CO2 werden: Emissionsfaktoren, Netz-Intensitäten je Land, Ernährungsschätzungen und die vollständige Quellenliste."],
    },
  },
  fr: {
    brand: "Suis-je écologique ?",
    homeTitle: "Suis-je écologique ? · Calculateur d'empreinte carbone personnelle",
    countryTitle: "Empreinte carbone {inCountry} : {value} t CO₂ par personne",
    countryTitleNeutral: "Empreinte carbone · {country} : {value} t CO₂ par personne",
    countryDescription:
      "{country} émet {value} tonnes de CO2 par personne et par an, soit {ratio}× la moyenne mondiale. Calculez votre propre empreinte et comparez-la à l'objectif aligné sur Paris.",
    sections: {
      compare: ["Comparer les pays par CO2 par habitant", "Comparez les pays côte à côte : CO2 par habitant, émissions totales et intensité carbone du réseau électrique. Données publiques réelles."],
      flights: ["Calculateur de CO2 des vols : ce qu'émet votre vol", "Facteurs d'émission des vols courts, moyens et long-courriers, avec le CO2 aller-retour des routes populaires face au budget annuel aligné sur Paris."],
      diet: ["Alimentation et CO2 : ce qu'émet votre assiette", "CO2 annuel des régimes, du très carné au végétalien, d'après des estimations de cohortes publiées, et ce qu'un changement économiserait."],
      "electric-cars": ["Voiture électrique ou essence : CO2 par kilomètre selon le pays", "Combien de CO2 une voiture électrique économise face à l'essence et au diesel, selon le réseau électrique de votre pays."],
      map: ["Carte mondiale des émissions de CO2 par habitant", "Carte interactive du CO2 par habitant, de l'intensité du réseau et des émissions totales de chaque pays. Cliquez sur un pays pour le détail."],
      heating: ["CO2 du chauffage : pompe à chaleur, gaz ou fioul", "Émissions par kWh selon le combustible, et variation des émissions des pompes à chaleur selon les réseaux nationaux."],
      transport: ["CO2 des transports : voiture, train, bus et vélo par kilomètre", "Émissions par passager-kilomètre pour chaque mode de transport courant, de la voiture essence au train."],
      report: ["Rapport d'empreinte carbone (PDF)", "Un rapport PDF gratuit et privé sur votre empreinte carbone : alimentation, transport, vols et logement, avec le contexte du pays, du monde et de Paris."],
      about: ["À propos", "Pourquoi ce site existe : données ouvertes, chiffres réels, aucun suivi. Une empreinte carbone personnelle avec des sources vérifiables."],
      faq: ["Questions fréquentes", "Réponses sur le calcul de l'empreinte carbone, l'origine des données et la lecture des résultats."],
      methodology: ["Méthodologie et sources", "Comment vos réponses deviennent des tonnes de CO2 : facteurs d'émission, intensités des réseaux par pays, estimations alimentaires et liste complète des sources."],
    },
  },
  "zh-cn": {
    brand: "我有多绿？",
    homeTitle: "我有多绿？· 个人碳足迹计算器",
    countryTitle: "{inCountry}的碳足迹：人均 {value} 吨 CO2",
    countryTitleNeutral: "{country}的碳足迹：人均 {value} 吨 CO2",
    countryDescription:
      "{country}人均每年排放 {value} 吨 CO2，是世界平均水平的 {ratio} 倍。计算你自己的碳足迹，并与符合《巴黎协定》的目标比较。",
    sections: {
      compare: ["按人均 CO2 比较各国", "并排比较各国：人均 CO2、总排放量和电网碳强度。真实公开数据。"],
      flights: ["航班 CO2 计算器：你的航班排放多少", "短途、中途和长途航班的排放因子，附热门航线往返 CO2，并与符合巴黎协定的年度预算对比。"],
      diet: ["饮食与 CO2：你吃的食物排放多少", "从多肉到纯素的饮食每年的 CO2，基于同行评审的队列估算，以及改变饮食能减少多少。"],
      "electric-cars": ["电动车与汽油车：各国每公里 CO2", "根据所在国家的电网，电动车相比汽油和柴油能减少多少 CO2。"],
      map: ["世界人均 CO2 排放地图", "交互式地图，显示各国人均 CO2、电网强度和总排放量。点击国家查看完整明细。"],
      heating: ["家庭供暖 CO2：热泵、天然气与燃油", "不同供暖燃料每千瓦时的排放，以及热泵排放如何随各国电网而变化。"],
      transport: ["交通 CO2：汽车、火车、公交和自行车每公里", "各种常见交通方式每人公里的排放，从汽油车到火车。"],
      report: ["碳足迹报告（PDF）", "免费且私密的碳足迹 PDF 报告：饮食、交通、航班和居家，附国家、世界和巴黎目标的对比。"],
      about: ["关于", "本站存在的原因：开放数据、真实数字、不追踪。附可核查来源的个人碳足迹。"],
      faq: ["常见问题", "关于碳足迹如何计算、数据来自哪里以及如何解读结果的解答。"],
      methodology: ["方法与数据来源", "你的回答如何变成吨 CO2：排放因子、各国电网强度、饮食估算和完整来源列表。"],
    },
  },
  ja: {
    brand: "私はどれだけグリーン？",
    homeTitle: "私はどれだけグリーン？ · 個人のカーボンフットプリント計算機",
    countryTitle: "{inCountry}のカーボンフットプリント：1人あたり {value} t CO₂",
    countryTitleNeutral: "{country}のカーボンフットプリント：1人あたり {value} t CO₂",
    countryDescription:
      "{country}の1人あたり年間CO2排出量は {value} トンで、世界平均の {ratio} 倍です。自分のフットプリントを計算し、パリ協定に沿った目標と比べましょう。",
    sections: {
      compare: ["1人あたりCO2で国を比較", "国を並べて比較：1人あたりCO2、総排出量、電力網の炭素強度。実際の公開データ。"],
      flights: ["フライトCO2計算機：あなたの飛行の排出量", "短距離・中距離・長距離便の排出係数と、人気路線の往復CO2、パリ協定に沿った年間予算との比較。"],
      diet: ["食事とCO2：食べ物の排出量", "肉中心からヴィーガンまでの食事の年間CO2を、査読済みのコホート推計に基づき、食事を変えた場合の削減量とともに紹介。"],
      "electric-cars": ["電気自動車とガソリン車：国別の1kmあたりCO2", "お住まいの国の電力網によって、電気自動車がガソリン車・ディーゼル車よりどれだけCO2を減らせるか。"],
      map: ["1人あたりCO2排出量の世界地図", "各国の1人あたりCO2、電力網の強度、総排出量のインタラクティブ地図。国をクリックすると詳細が見られます。"],
      heating: ["暖房のCO2：ヒートポンプ・ガス・灯油", "暖房燃料別のkWhあたり排出量と、各国の電力網によるヒートポンプ排出量の違い。"],
      transport: ["交通のCO2：車・電車・バス・自転車の1kmあたり", "ガソリン車から電車まで、主な交通手段の1人キロあたり排出量。"],
      report: ["カーボンフットプリントレポート（PDF）", "食事、交通、フライト、住まいを含む、無料で非公開のPDFレポート。国・世界・パリ協定との比較付き。"],
      about: ["このサイトについて", "このサイトの目的：オープンデータ、実際の数字、トラッキングなし。出典を確認できる個人のカーボンフットプリント。"],
      faq: ["よくある質問", "カーボンフットプリントの計算方法、データの出典、結果の読み方についての回答。"],
      methodology: ["方法論と出典", "回答がCO2トンになるまで：排出係数、国別の電力網強度、食事の推計、出典の全リスト。"],
    },
  },
  pt: {
    brand: "Quão ecológico sou?",
    homeTitle: "Quão ecológico sou? · Calculadora de pegada de carbono pessoal",
    countryTitle: "Pegada de carbono {inCountry}: {value} t CO₂ por pessoa",
    countryTitleNeutral: "Pegada de carbono · {country}: {value} t CO₂ por pessoa",
    countryDescription:
      "{country} emite {value} toneladas de CO2 por pessoa por ano, {ratio}× a média mundial. Calcule a sua própria pegada e compare com a meta alinhada a Paris.",
    sections: {
      compare: ["Comparar países por CO2 per capita", "Compare países lado a lado: CO2 per capita, emissões totais e intensidade de carbono da rede elétrica. Dados públicos reais."],
      flights: ["Calculadora de CO2 de voos: quanto o seu voo emite", "Fatores de emissão de voos curtos, médios e longos, com o CO2 de ida e volta de rotas populares frente ao orçamento anual alinhado a Paris."],
      diet: ["Dieta e CO2: o que a sua comida emite", "CO2 anual de dietas, da rica em carne à vegana, com base em estimativas revisadas por pares, e quanto uma mudança pouparia."],
      "electric-cars": ["Carro elétrico ou a gasolina: CO2 por quilómetro por país", "Quanto CO2 um carro elétrico poupa face à gasolina e ao diesel, conforme a rede elétrica do seu país."],
      map: ["Mapa mundial das emissões de CO2 per capita", "Mapa interativo do CO2 per capita, da intensidade da rede e das emissões totais de cada país. Clique num país para ver os detalhes."],
      heating: ["CO2 do aquecimento: bomba de calor, gás ou gasóleo", "Emissões por kWh por combustível de aquecimento e como as das bombas de calor variam entre redes nacionais."],
      transport: ["CO2 dos transportes: carro, comboio, autocarro e bicicleta por quilómetro", "Emissões por passageiro-quilómetro de cada meio de transporte comum, do carro a gasolina ao comboio."],
      report: ["Relatório de pegada de carbono (PDF)", "Um relatório PDF gratuito e privado da sua pegada de carbono: dieta, transporte, voos e casa, com contexto do país, do mundo e de Paris."],
      about: ["Sobre o projeto", "Por que este site existe: dados abertos, números reais, sem rastreamento. Uma pegada de carbono pessoal com fontes verificáveis."],
      faq: ["Perguntas frequentes", "Respostas sobre como a pegada de carbono é calculada, de onde vêm os dados e como ler os resultados."],
      methodology: ["Metodologia e fontes", "Como as suas respostas viram toneladas de CO2: fatores de emissão, intensidades da rede por país, estimativas de dieta e lista completa de fontes."],
    },
  },
  it: {
    brand: "Quanto sono verde?",
    homeTitle: "Quanto sono verde? · Calcolatore dell'impronta di carbonio personale",
    countryTitle: "Impronta di carbonio {inCountry}: {value} t CO₂ a persona",
    countryTitleNeutral: "Impronta di carbonio · {country}: {value} t CO₂ a persona",
    countryDescription:
      "{country} emette {value} tonnellate di CO2 a persona all'anno, {ratio}× la media mondiale. Calcola la tua impronta e confrontala con l'obiettivo allineato a Parigi.",
    sections: {
      compare: ["Confronta i paesi per CO2 pro capite", "Confronta i paesi fianco a fianco: CO2 pro capite, emissioni totali e intensità di carbonio della rete elettrica. Dati pubblici reali."],
      flights: ["Calcolatore di CO2 dei voli: quanto emette il tuo volo", "Fattori di emissione per voli a corto, medio e lungo raggio, con la CO2 di andata e ritorno delle rotte più comuni rispetto al budget annuo allineato a Parigi."],
      diet: ["Dieta e CO2: quanto emette ciò che mangi", "CO2 annua di diete dalla ricca di carne alla vegana, secondo stime di coorte sottoposte a revisione, e quanto farebbe risparmiare un cambio."],
      "electric-cars": ["Auto elettrica o a benzina: CO2 per chilometro per paese", "Quanta CO2 risparmia un'auto elettrica rispetto a benzina e diesel, in base alla rete elettrica del tuo paese."],
      map: ["Mappa mondiale delle emissioni di CO2 pro capite", "Mappa interattiva della CO2 pro capite, dell'intensità della rete e delle emissioni totali di ogni paese. Clicca su un paese per i dettagli."],
      heating: ["CO2 del riscaldamento: pompa di calore, gas o gasolio", "Emissioni per kWh per combustibile di riscaldamento e come variano quelle delle pompe di calore tra le reti nazionali."],
      transport: ["CO2 dei trasporti: auto, treno, autobus e bici per chilometro", "Emissioni per passeggero-chilometro di ogni mezzo di trasporto comune, dall'auto a benzina al treno."],
      report: ["Rapporto sull'impronta di carbonio (PDF)", "Un rapporto PDF gratuito e privato sulla tua impronta di carbonio: dieta, trasporti, voli e casa, con il contesto del paese, del mondo e di Parigi."],
      about: ["Informazioni", "Perché esiste questo sito: dati aperti, numeri reali, nessun tracciamento. Un'impronta di carbonio personale con fonti verificabili."],
      faq: ["Domande frequenti", "Risposte su come si calcola l'impronta di carbonio, da dove arrivano i dati e come leggere i risultati."],
      methodology: ["Metodologia e fonti", "Come le tue risposte diventano tonnellate di CO2: fattori di emissione, intensità della rete per paese, stime sulla dieta ed elenco completo delle fonti."],
    },
  },
};
