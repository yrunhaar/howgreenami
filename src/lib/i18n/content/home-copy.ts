/** Home page editorial copy (hero, purpose, quote labels) for all eight locales. English is canonical. */
import type { LocaleCode } from "@family/i18n/locales";

export interface HomeCopy {
  /** Brand H1 ("How green am I?"); the SEO title keeps the "carbon footprint" query. */
  readonly h1: string;
  readonly eyebrow: string;
  readonly heroValue: string;
  readonly heroSub: string;
  readonly cta: string;
  readonly ctaSecondary: string;
  readonly purposeHeading: string;
  readonly purpose: readonly string[];
  readonly learnHeading: string;
  readonly learn: readonly string[];
  readonly countsHeading: string;
  readonly counts: readonly string[];
  /** Data callout: {below} of {total} countries under {paris} t. */
  readonly callout: string;
  readonly sourceLabel: string;
  readonly otherWays: string;
}

export const HOME_COPY: Readonly<Record<LocaleCode, HomeCopy>> = {
  en: {
    eyebrow: "CARBON · DATA TO {year}",
    h1: "How green am I?",
    heroValue: "Turn your diet, travel and home into tonnes of CO₂ a year, then see it next to your country, the world and a 1.5 °C-compatible level.",
    heroSub: "Your carbon footprint, in a few questions. The world average is about {world} tonnes of CO₂ per person a year. Where are you? No login, no tracking: the calculation runs in your browser.",
    cta: "Estimate my footprint",
    ctaSecondary: "What counts in a footprint?",
    purposeHeading: "Why this site exists",
    purpose: [
      "Most of us want to know whether our choices matter for the climate, and by how much. Carbon calculators often ask too much, hide the maths, or turn the answer into a guilt score. This site does the opposite. It estimates your yearly footprint from a few honest questions, shows exactly which factors it used, and puts the result in context: your country, the world, and the level compatible with limiting warming to 1.5 °C.",
      "It also shows what you cannot change alone, like how clean your electricity grid is. The aim is understanding: what is big, what is small, and where effort pays off, for you and for the systems around you.",
    ],
    learnHeading: "What you will learn",
    learn: ["Your estimated tonnes of CO₂e a year, and which part of your life contributes most.", "How your country's emissions compare, both produced at home and embodied in what it imports.", "Which changes cut the most, using sourced factors you can check."],
    countsHeading: "What counts in a footprint?",
    counts: ["We add up diet, transport, home energy and the things you buy, using published emission factors. Where a figure is CO₂ only, or CO₂-equivalent including other gases, the page says so.", "Country figures come in two kinds: emissions produced inside the borders, and emissions embodied in what people there consume, including imports. Both are shown, with their year."],
    callout: "countries already emit less than {paris} t of CO₂ per person a year, the illustrative 1.5 °C-aligned 2030 level used on this site.",
    sourceLabel: "Source",
    otherWays: "Other ways to ask",
  },
  es: {
    eyebrow: "CARBONO · DATOS HASTA {year}",
    h1: "¿Qué tan verde soy?",
    heroValue: "Convierte tu dieta, tus viajes y tu hogar en toneladas de CO₂ al año y compáralas con tu país, el mundo y un nivel compatible con 1,5 °C.",
    heroSub: "Tu huella de carbono, en unas pocas preguntas. La media mundial ronda las {world} toneladas de CO₂ por persona al año. ¿Dónde estás tú? Sin registro ni rastreo: el cálculo se hace en tu navegador.",
    cta: "Estimar mi huella",
    ctaSecondary: "¿Qué cuenta en una huella?",
    purposeHeading: "Por qué existe este sitio",
    purpose: [
      "La mayoría queremos saber si nuestras decisiones importan para el clima y cuánto. Muchas calculadoras piden demasiado, ocultan las cuentas o convierten el resultado en una nota de culpa. Este sitio hace lo contrario: estima tu huella anual con pocas preguntas honestas, muestra los factores exactos que usa y sitúa el resultado en contexto: tu país, el mundo y el nivel compatible con limitar el calentamiento a 1,5 °C.",
      "También muestra lo que no puedes cambiar tú solo, como lo limpia que es tu red eléctrica. El objetivo es entender qué pesa mucho, qué pesa poco y dónde compensa el esfuerzo, para ti y para los sistemas que te rodean.",
    ],
    learnHeading: "Qué aprenderás",
    learn: ["Tus toneladas estimadas de CO₂e al año y qué parte de tu vida pesa más.", "Cómo se comparan las emisiones de tu país, tanto las producidas dentro como las incorporadas en lo que importa.", "Qué cambios reducen más, con factores con fuente que puedes comprobar."],
    countsHeading: "¿Qué cuenta en una huella?",
    counts: ["Sumamos alimentación, transporte, energía del hogar y lo que compras, con factores de emisión publicados. Cuando una cifra es solo CO₂, o CO₂ equivalente con otros gases, la página lo indica.", "Las cifras por país son de dos tipos: emisiones producidas dentro de sus fronteras y emisiones incorporadas en lo que consumen sus habitantes, importaciones incluidas. Mostramos ambas, con su año."],
    callout: "países ya emiten menos de {paris} t de CO₂ por persona al año, el nivel ilustrativo de 2030 compatible con 1,5 °C que usa este sitio.",
    sourceLabel: "Fuente",
    otherWays: "Otras formas de preguntar",
  },
  de: {
    eyebrow: "CO₂ · DATEN BIS {year}",
    h1: "Wie grün bin ich?",
    heroValue: "Verwandle Ernährung, Reisen und Wohnen in Tonnen CO₂ pro Jahr und vergleiche sie mit deinem Land, der Welt und einem 1,5-°C-verträglichen Niveau.",
    heroSub: "Dein CO₂-Fußabdruck in wenigen Fragen. Der Weltdurchschnitt liegt bei etwa {world} Tonnen CO₂ pro Person und Jahr. Wo stehst du? Kein Login, kein Tracking: Die Berechnung läuft in deinem Browser.",
    cta: "Meinen Fußabdruck schätzen",
    ctaSecondary: "Was zählt zum Fußabdruck?",
    purposeHeading: "Warum es diese Seite gibt",
    purpose: [
      "Die meisten von uns wollen wissen, ob ihre Entscheidungen fürs Klima etwas bewirken und wie viel. Viele CO₂-Rechner fragen zu viel, verstecken die Rechnung oder machen aus dem Ergebnis eine Schuldnote. Diese Seite macht es anders: Sie schätzt deinen Jahresfußabdruck aus wenigen ehrlichen Fragen, zeigt genau, welche Faktoren sie nutzt, und ordnet das Ergebnis ein: dein Land, die Welt und das Niveau, das zur Begrenzung der Erwärmung auf 1,5 °C passt.",
      "Sie zeigt auch, was du allein nicht ändern kannst, etwa wie sauber dein Strommix ist. Ziel ist Verständnis: Was ist groß, was klein, und wo lohnt sich Aufwand, für dich und für die Systeme um dich herum.",
    ],
    learnHeading: "Was du lernst",
    learn: ["Deine geschätzten Tonnen CO₂e pro Jahr und welcher Lebensbereich am meisten beiträgt.", "Wie die Emissionen deines Landes aussehen, im Inland erzeugt und in Importen enthalten.", "Welche Änderungen am meisten bringen, mit Faktoren und Quellen zum Nachprüfen."],
    countsHeading: "Was zählt zum Fußabdruck?",
    counts: ["Wir addieren Ernährung, Verkehr, Haushaltsenergie und Konsum anhand veröffentlichter Emissionsfaktoren. Ist eine Zahl nur CO₂ oder CO₂-Äquivalent inklusive anderer Gase, steht das auf der Seite.", "Länderzahlen gibt es in zwei Arten: Emissionen innerhalb der Grenzen und Emissionen, die im Konsum der Menschen dort stecken, einschließlich Importen. Beide zeigen wir, mit Jahr."],
    callout: "Länder emittieren bereits weniger als {paris} t CO₂ pro Person und Jahr, das auf dieser Seite verwendete illustrative 1,5-°C-Niveau für 2030.",
    sourceLabel: "Quelle",
    otherWays: "Andere Fragen",
  },
  fr: {
    eyebrow: "CARBONE · DONNÉES JUSQU'EN {year}",
    h1: "Suis-je écologique ?",
    heroValue: "Transformez votre alimentation, vos trajets et votre logement en tonnes de CO₂ par an, puis comparez-les à votre pays, au monde et à un niveau compatible avec 1,5 °C.",
    heroSub: "Votre empreinte carbone en quelques questions. La moyenne mondiale est d'environ {world} tonnes de CO₂ par personne et par an. Et vous ? Sans compte ni pistage : le calcul se fait dans votre navigateur.",
    cta: "Estimer mon empreinte",
    ctaSecondary: "Que compte-t-on dans une empreinte ?",
    purposeHeading: "Pourquoi ce site existe",
    purpose: [
      "Nous voulons presque tous savoir si nos choix comptent pour le climat, et de combien. Beaucoup de calculateurs posent trop de questions, cachent les calculs ou transforment le résultat en note de culpabilité. Ce site fait l'inverse : il estime votre empreinte annuelle à partir de quelques questions honnêtes, montre les facteurs utilisés et place le résultat en contexte : votre pays, le monde et le niveau compatible avec une hausse limitée à 1,5 °C.",
      "Il montre aussi ce que vous ne pouvez pas changer seul, comme la propreté de votre réseau électrique. L'objectif est de comprendre ce qui pèse lourd, ce qui pèse peu et où l'effort est utile, pour vous et pour les systèmes autour de vous.",
    ],
    learnHeading: "Ce que vous allez apprendre",
    learn: ["Vos tonnes de CO₂e estimées par an et la part de votre vie qui pèse le plus.", "Comment se situent les émissions de votre pays, produites sur place et incorporées dans ses importations.", "Quels changements réduisent le plus, avec des facteurs sourcés que vous pouvez vérifier."],
    countsHeading: "Que compte-t-on dans une empreinte ?",
    counts: ["Nous additionnons alimentation, transports, énergie du logement et achats, avec des facteurs d'émission publiés. Quand un chiffre ne couvre que le CO₂, ou le CO₂ équivalent avec les autres gaz, la page le précise.", "Les chiffres par pays sont de deux types : les émissions produites sur le territoire et celles incorporées dans ce que ses habitants consomment, importations comprises. Nous montrons les deux, avec leur année."],
    callout: "pays émettent déjà moins de {paris} t de CO₂ par personne et par an, le niveau illustratif 2030 compatible avec 1,5 °C utilisé sur ce site.",
    sourceLabel: "Source",
    otherWays: "Autres façons de demander",
  },
  "zh-cn": {
    eyebrow: "碳排放 · 数据截至 {year}",
    h1: "我有多绿？",
    heroValue: "把你的饮食、出行和居家生活换算成每年多少吨二氧化碳,再与你所在的国家、全球平均以及符合 1.5 °C 目标的水平对比。",
    heroSub: "几个问题，算出你的碳足迹。全球人均年排放约为 {world} 吨二氧化碳。你呢?无需登录,不做追踪:计算在你的浏览器中完成。",
    cta: "估算我的碳足迹",
    ctaSecondary: "碳足迹包含哪些内容?",
    purposeHeading: "为什么有这个网站",
    purpose: [
      "我们大多数人都想知道,自己的选择对气候是否重要、重要到什么程度。许多碳计算器问得太多、隐藏算法,或把结果变成一份“内疚评分”。本站反其道而行:用几个诚实的问题估算你的年度足迹,明确列出所用系数,并把结果放在背景中:你的国家、世界,以及把升温控制在 1.5 °C 所对应的水平。",
      "本站也会展示靠个人无法改变的部分,比如电网有多清洁。目的是理解:什么影响大,什么影响小,努力在哪里最有价值,对你自己,也对你身处的体系。",
    ],
    learnHeading: "你将了解到",
    learn: ["你每年估算的二氧化碳当量吨数,以及生活中哪一部分贡献最多。", "你所在国家的排放如何,既包括本国生产的,也包括进口商品中隐含的。", "哪些改变减排最多,所用系数均有来源,可自行核对。"],
    countsHeading: "碳足迹包含哪些内容?",
    counts: ["我们依据已发布的排放系数,把饮食、交通、家庭能源和消费品加总。某个数字若只含二氧化碳,或含其他气体的二氧化碳当量,页面都会注明。", "国家数据分两类:境内产生的排放,以及该国居民消费中隐含的排放(含进口)。两者都会展示,并标注年份。"],
    callout: "个国家人均年排放已低于 {paris} 吨二氧化碳,即本站采用的、与 1.5 °C 相符的 2030 年示意水平。",
    sourceLabel: "来源",
    otherWays: "其他问法",
  },
  ja: {
    eyebrow: "炭素 · データは {year} 年まで",
    h1: "私はどれだけグリーン？",
    heroValue: "食事、移動、住まいを年間のCO₂排出量(トン)に換算し、あなたの国、世界、そして1.5 °Cに整合する水準と比べてみましょう。",
    heroSub: "いくつかの質問で、あなたのカーボンフットプリント(CO₂排出量)がわかります。世界の平均は1人あたり年間約{world}トンのCO₂です。あなたはどのくらいでしょう。ログインも追跡もなく、計算はブラウザ内で行われます。",
    cta: "自分のフットプリントを試算",
    ctaSecondary: "フットプリントに何が含まれる?",
    purposeHeading: "このサイトがある理由",
    purpose: [
      "自分の選択が気候にとって意味があるのか、どのくらいなのかを知りたい人は多いはずです。多くの計算ツールは質問が多すぎたり、計算を隠したり、結果を罪悪感のスコアにしてしまいます。このサイトは逆です。いくつかの率直な質問から年間のフットプリントを試算し、使った係数をすべて示し、結果をあなたの国、世界、そして温暖化を1.5 °Cに抑える水準と並べて見せます。",
      "電力網がどれだけクリーンかなど、1人では変えられない部分も示します。目的は理解です。何が大きく、何が小さく、どこに努力の価値があるのかを、あなた自身と周りの仕組みの両方について知ることです。",
    ],
    learnHeading: "わかること",
    learn: ["年間のCO₂e推定トン数と、生活のどの部分が最も大きいか。", "国内で排出された分と、輸入品に含まれる分の両方で見た、あなたの国の排出量。", "出典付きの係数で確かめられる、最も効果の大きい変更。"],
    countsHeading: "フットプリントに何が含まれる?",
    counts: ["公表されている排出係数を使い、食事、交通、家庭のエネルギー、購入する物を合計します。数字がCO₂のみか、他のガスを含むCO₂換算かは、ページに明記します。", "国別の数字は2種類あります。国内で排出された量と、その国の人々の消費(輸入を含む)に含まれる量です。どちらも年とともに示します。"],
    callout: "か国が、このサイトで使う1.5 °Cに整合する2030年の例示水準である1人あたり年間{paris}トンのCO₂を、すでに下回っています。",
    sourceLabel: "出典",
    otherWays: "ほかの探し方",
  },
  pt: {
    eyebrow: "CARBONO · DADOS ATÉ {year}",
    h1: "Quão ecológico sou?",
    heroValue: "Transforme a sua alimentação, as suas viagens e a sua casa em toneladas de CO₂ por ano e compare com o seu país, o mundo e um nível compatível com 1,5 °C.",
    heroSub: "A sua pegada de carbono em poucas perguntas. A média mundial é de cerca de {world} toneladas de CO₂ por pessoa por ano. E a sua? Sem registo nem rastreamento: o cálculo corre no seu navegador.",
    cta: "Estimar a minha pegada",
    ctaSecondary: "O que conta numa pegada?",
    purposeHeading: "Porque existe este site",
    purpose: [
      "A maioria de nós quer saber se as suas escolhas contam para o clima e quanto. Muitas calculadoras pedem demasiado, escondem as contas ou transformam o resultado numa nota de culpa. Este site faz o contrário: estima a sua pegada anual com poucas perguntas honestas, mostra exatamente os fatores usados e coloca o resultado em contexto: o seu país, o mundo e o nível compatível com limitar o aquecimento a 1,5 °C.",
      "Mostra também o que não pode mudar sozinho, como a limpeza da sua rede elétrica. O objetivo é perceber o que pesa muito, o que pesa pouco e onde o esforço compensa, para si e para os sistemas à sua volta.",
    ],
    learnHeading: "O que vai aprender",
    learn: ["As suas toneladas estimadas de CO₂e por ano e que parte da sua vida pesa mais.", "Como se comparam as emissões do seu país, produzidas internamente e incorporadas no que importa.", "Que mudanças reduzem mais, com fatores com fonte que pode verificar."],
    countsHeading: "O que conta numa pegada?",
    counts: ["Somamos alimentação, transportes, energia doméstica e compras, com fatores de emissão publicados. Quando um valor é só CO₂, ou CO₂ equivalente com outros gases, a página indica-o.", "Os valores por país são de dois tipos: emissões produzidas dentro das fronteiras e emissões incorporadas no que ali se consome, importações incluídas. Mostramos ambos, com o ano."],
    callout: "países já emitem menos de {paris} t de CO₂ por pessoa por ano, o nível ilustrativo de 2030 compatível com 1,5 °C usado neste site.",
    sourceLabel: "Fonte",
    otherWays: "Outras formas de perguntar",
  },
  it: {
    eyebrow: "CARBONIO · DATI FINO AL {year}",
    h1: "Quanto sono verde?",
    heroValue: "Trasforma alimentazione, viaggi e casa in tonnellate di CO₂ all'anno, poi confrontale con il tuo paese, il mondo e un livello compatibile con 1,5 °C.",
    heroSub: "La tua impronta di carbonio in poche domande. La media mondiale è di circa {world} tonnellate di CO₂ a persona all'anno. E tu? Nessun accesso, nessun tracciamento: il calcolo avviene nel tuo browser.",
    cta: "Stima la mia impronta",
    ctaSecondary: "Cosa conta in un'impronta?",
    purposeHeading: "Perché esiste questo sito",
    purpose: [
      "Quasi tutti vogliamo sapere se le nostre scelte contano per il clima e quanto. Molti calcolatori chiedono troppo, nascondono i conti o trasformano il risultato in un voto di colpa. Questo sito fa il contrario: stima la tua impronta annuale da poche domande oneste, mostra esattamente i fattori usati e mette il risultato in contesto: il tuo paese, il mondo e il livello compatibile con un riscaldamento limitato a 1,5 °C.",
      "Mostra anche ciò che non puoi cambiare da solo, come quanto è pulita la tua rete elettrica. Lo scopo è capire cosa pesa molto, cosa poco e dove l'impegno rende, per te e per i sistemi intorno a te.",
    ],
    learnHeading: "Cosa imparerai",
    learn: ["Le tue tonnellate stimate di CO₂e all'anno e quale parte della tua vita pesa di più.", "Come si confrontano le emissioni del tuo paese, prodotte all'interno e incorporate in ciò che importa.", "Quali cambiamenti riducono di più, con fattori con fonte che puoi verificare."],
    countsHeading: "Cosa conta in un'impronta?",
    counts: ["Sommiamo alimentazione, trasporti, energia domestica e acquisti, con fattori di emissione pubblicati. Quando un dato è solo CO₂, o CO₂ equivalente con altri gas, la pagina lo dice.", "I dati per paese sono di due tipi: emissioni prodotte entro i confini ed emissioni incorporate in ciò che vi si consuma, importazioni comprese. Mostriamo entrambi, con l'anno."],
    callout: "paesi emettono già meno di {paris} t di CO₂ a persona all'anno, il livello illustrativo 2030 compatibile con 1,5 °C usato in questo sito.",
    sourceLabel: "Fonte",
    otherWays: "Altri modi di chiedere",
  },
};

export const fillHome = (s: string, v: Readonly<Record<string, string>>): string => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
