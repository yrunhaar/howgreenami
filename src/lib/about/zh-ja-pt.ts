import type { AboutCopy } from "./types";

const S = (id: string, heading: string, paragraphs?: readonly string[], bullets?: readonly string[]) => ({ id, heading, paragraphs, bullets });

export const ABOUT_ZH: AboutCopy = {
  title: "关于 howgreenami.org",
  description: "howgreenami.org 是一个免费、开放的教育工具,用来估算个人碳足迹,并把它放在背景中:你的国家、全球,以及与 1.5 °C 相符的水平。",
  inShort: "howgreenami.org 是一个免费、开放的教育工具,用来估算个人碳足迹,并把它放在背景中:你的国家、全球,以及与 1.5 °C 相符的水平。",
  publisherDefault: "一个独立的非商业项目",
  citeHeading: "如何引用", quoteLabel: "来源",
  cite: "{publisher}({year})。howgreenami.org:个人碳足迹计算器。数据来自 Global Carbon Project、Ember 和 DESNZ。{url}(访问日期为你阅读之日)。",
  sections: [
    S("mission", "我们的使命", ["气候变化主要由温室气体排放造成,而我们的日常生活也是其中一部分:怎么出行、吃什么、怎么取暖。但个人的数字只有放在其周围的体系中才有意义。我们的使命是帮助人们理解两方面:自己足迹的大小、哪些部分大哪些部分小,以及有多少取决于没有哪个人能单独掌控的电网、交通和住房。我们希望你离开时更明白,而不是更羞愧。"]),
    S("what-we-believe", "我们的信念", ["我们相信气候变化的证据是清楚的,每个人都应得到诚实的数字。我们相信责任随排放增长:排放最高的家庭,往往也是最富裕的,贡献远多于其他人。这些观点决定我们提出什么问题,但从不改变任何数字。"]),
    S("who", "幕后是谁", ["howgreenami.org 由{publisher}发布。它与 howpoorami.org(收入与财富)和 howaffordable.org(住房)组成一个小型开放工具家族。代码以 MIT 许可开源,文字以 CC BY 4.0 授权。"]),
    S("how-it-works", "它如何运作,以及它不是什么", ["你回答关于饮食、交通、家庭能源和消费的简短问题。我们把答案乘以已发布的排放系数再相加。这是一个足以比较生活方式、看出什么影响最大的估算。它不是你家庭的生命周期评估,也不会计入你购买的每件产品。方法页列出每个系数和假设。"]),
    S("editorial-standards", "编辑标准", undefined, ["每个系数和国家数据都有来源、年份和链接。", "我们标明统计口径:仅二氧化碳,还是包含其他气体和土地利用的二氧化碳当量。", "我们区分一国境内产生的排放(领土口径)与其消费中隐含的排放。", "1.5 °C 参照水平是依据 IPCC AR6 路径推算的示意性均分数值,凡出现之处我们都会说明。", "我们不出售也不推荐碳抵消。"]),
    S("sources", "数据来源与更新频率", ["自动化流程会检查每个来源、验证变更,并记录在公开的更新日志中。"], ["Global Carbon Project(经 Our World in Data):各国人均二氧化碳,含境内口径与消费口径(年度)。", "Ember(经 Our World in Data):各国电力碳强度(年度)。", "英国能源安全与净零部:温室气体换算系数(年度)。", "Poore 与 Nemecek(2018,经 Our World in Data):食物与饮食排放。", "EDGAR(欧盟委员会联合研究中心,经世界银行):各国总量的交叉核对。"]),
    S("corrections", "更正", ["如发现错误,请在 GitHub 上提交 issue({repo}/issues)。更正会连同日期和涉及页面记录在更新日志中。我们不会悄悄修改数字。"]),
    S("independence", "独立性与资金", ["没有广告,没有赞助内容,也没有抵消合作。本站依靠通过 Ko-fi 的自愿捐赠维持。外部链接不带任何联盟或推荐参数。"]),
    S("privacy", "隐私", ["你的回答在浏览器中处理,绝不会发送到服务器。本站不使用统计分析,也不设置跟踪 cookie。"]),
  ],
};

export const ABOUT_JA: AboutCopy = {
  title: "howgreenami.orgについて",
  description: "howgreenami.orgは、個人のカーボンフットプリントを試算し、あなたの国、世界、1.5 °Cに整合する水準と並べて示す、無料でオープンな教育ツールです。",
  inShort: "howgreenami.orgは、個人のカーボンフットプリントを試算し、あなたの国、世界、1.5 °Cに整合する水準と並べて示す、無料でオープンな教育ツールです。",
  publisherDefault: "独立した非営利のプロジェクト",
  citeHeading: "引用の仕方", quoteLabel: "出典",
  cite: "{publisher}({year})。howgreenami.org: 個人のカーボンフットプリント計算ツール。データはGlobal Carbon Project、Ember、DESNZ。{url}(閲覧日はお読みになった日)。",
  sections: [
    S("mission", "私たちの使命", ["気候変動は主に温室効果ガスの排出によって起こり、日々の暮らしもその一部です。どう移動し、何を食べ、どう家を暖めるか。ただし個人の数字は、その周りにある仕組みと並べてはじめて意味を持ちます。私たちの使命は、その両方を理解してもらうことです。自分のフットプリントの大きさ、どの部分が大きく小さいか、そして誰も1人では動かせない電力網、交通、住宅にどれだけ左右されるか。読み終えたとき、恥じるのではなく、よりよく知っていてほしいと考えています。"]),
    S("what-we-believe", "私たちが信じること", ["気候変動の証拠は明確であり、誰もが正直な数字を得るに値すると信じています。責任は排出量とともに大きくなり、最も多く排出する世帯、多くは最も裕福な世帯が、それ以外よりはるかに大きな割合を占めると考えています。こうした考えは、私たちが何を尋ねるかを形づくりますが、数字を変えることはありません。"]),
    S("who", "運営者", ["howgreenami.orgは{publisher}が公開しています。howpoorami.org(収入と資産)とhowaffordable.org(住宅)とともに、小さなオープンツールの一員です。コードはMITライセンスのオープンソース、文章はCC BY 4.0で提供されます。"]),
    S("how-it-works", "仕組みと、できないこと", ["食事、交通、家庭のエネルギー、消費についての短い質問に答えます。回答に公表された排出係数を掛けて合計します。生活スタイルの比較や、何が大きいかを見るには十分な推定です。世帯のライフサイクル評価ではなく、購入するすべての製品を数えるものでもありません。方法のページに各係数と前提を載せています。"]),
    S("editorial-standards", "編集基準", undefined, ["すべての係数と国の数字に、出典、年、リンクがあります。", "何を数えているかを明記します。CO₂のみか、他のガスと土地利用を含むCO₂換算か。", "国内で排出された量(領土ベース)と、その国の消費に含まれる量を区別します。", "1.5 °Cの基準水準は、IPCC AR6の経路から導いた例示的な均等配分値で、表示する箇所ごとにそう明記します。", "カーボンオフセットは販売も推奨もしません。"]),
    S("sources", "出典と更新頻度", ["自動化されたパイプラインが各出典を確認し、変更を検証し、公開の変更履歴に記録します。"], ["Global Carbon Project(Our World in Data経由): 国別の1人あたりCO₂、領土ベースと消費ベース(年次)。", "Ember(Our World in Data経由): 国別の電力の炭素強度(年次)。", "英国エネルギー安全保障・ネットゼロ省: 温室効果ガス換算係数(年次)。", "Poore and Nemecek(2018、Our World in Data経由): 食品と食事の排出。", "EDGAR(欧州委員会JRC、世界銀行経由): 国別合計のクロスチェック。"]),
    S("corrections", "訂正", ["誤りを見つけたら、GitHubでissueを作成してください({repo}/issues)。訂正は日付と該当ページとともに変更履歴に記録します。数字を黙って書き換えることはありません。"]),
    S("independence", "独立性と資金", ["広告も、スポンサー付きコンテンツも、オフセットの提携もありません。サイトはKo-fiを通じた自発的な寄付で支えられています。外部リンクにアフィリエイトや紹介のパラメータは付きません。"]),
    S("privacy", "プライバシー", ["回答はブラウザ内で処理され、サーバーには送信されません。このサイトはアクセス解析を使わず、追跡用のCookieも設定しません。"]),
  ],
};

export const ABOUT_PT: AboutCopy = {
  title: "Sobre howgreenami.org",
  description: "howgreenami.org é uma ferramenta educativa gratuita e aberta que estima uma pegada de carbono pessoal e a coloca em contexto: o seu país, o mundo e um nível compatível com 1,5 °C.",
  inShort: "howgreenami.org é uma ferramenta educativa gratuita e aberta que estima uma pegada de carbono pessoal e a coloca em contexto: o seu país, o mundo e um nível compatível com 1,5 °C.",
  publisherDefault: "um projeto independente e sem fins comerciais",
  citeHeading: "Como citar", quoteLabel: "Fonte",
  cite: "{publisher} ({year}). howgreenami.org: calculadora de pegada de carbono pessoal. Dados de Global Carbon Project, Ember e DESNZ. {url} (consultado na data em que o ler).",
  sections: [
    S("mission", "A nossa missão", ["As alterações climáticas são causadas sobretudo pelas emissões de gases com efeito de estufa, e o nosso dia a dia faz parte dessa história: como viajamos, o que comemos, como aquecemos a casa. Mas os números individuais só significam algo ao lado dos sistemas que os rodeiam. A nossa missão é ajudar a perceber ambos: o tamanho da sua pegada, que partes são grandes ou pequenas e quanto depende de redes elétricas, transportes e habitação que ninguém controla sozinho. Queremos que saia mais informado, não envergonhado."]),
    S("what-we-believe", "Em que acreditamos", ["Acreditamos que a evidência sobre as alterações climáticas é clara e que todos merecem números honestos. Acreditamos que a responsabilidade cresce com as emissões: os agregados que mais emitem, muitas vezes os mais ricos, contribuem com uma parte muito maior do que os restantes. Estas ideias moldam as perguntas que fazemos. Nunca mudam um número."]),
    S("who", "Quem está por trás", ["howgreenami.org é publicado por {publisher}. Faz parte de uma pequena família de ferramentas abertas com howpoorami.org (rendimento e riqueza) e howaffordable.org (habitação). O código é aberto sob licença MIT e o texto tem licença CC BY 4.0."]),
    S("how-it-works", "Como funciona e o que não é", ["Responde a perguntas curtas sobre alimentação, transportes, energia da casa e consumo. Multiplicamos as respostas por fatores de emissão publicados e somamos. É uma estimativa suficiente para comparar estilos de vida e ver o que pesa mais. Não é uma análise de ciclo de vida da sua casa nem conta todos os produtos que compra. A página de metodologia lista cada fator e pressuposto."]),
    S("editorial-standards", "Normas editoriais", undefined, ["Cada fator e cada valor de país tem fonte, ano e ligação.", "Indicamos o que é contado: só CO₂, ou CO₂ equivalente com outros gases e uso do solo.", "Distinguimos as emissões produzidas num país (territoriais) das incorporadas no que consome.", "O nível de referência de 1,5 °C é um valor ilustrativo de partilha igual derivado das trajetórias do IPCC AR6, e di-lo-emos sempre que aparecer.", "Não vendemos nem recomendamos compensações de carbono."]),
    S("sources", "Fontes e frequência de atualização", ["Um processo automático verifica cada fonte, valida as alterações e regista-as no registo público de alterações."], ["Global Carbon Project via Our World in Data: CO₂ nacional por pessoa, territorial e de consumo (anual).", "Ember via Our World in Data: intensidade carbónica da eletricidade por país (anual).", "Departamento britânico de Segurança Energética e Net Zero: fatores de conversão de gases com efeito de estufa (anual).", "Poore e Nemecek (2018) via Our World in Data: emissões da alimentação.", "EDGAR (Comissão Europeia, JRC) via Banco Mundial: confirmação dos totais nacionais."]),
    S("corrections", "Correções", ["Se encontrar um erro, abra uma issue no GitHub ({repo}/issues). As correções são registadas no registo de alterações com data e páginas afetadas. Nunca alteramos números em silêncio."]),
    S("independence", "Independência e dinheiro", ["Sem publicidade, sem conteúdo patrocinado, sem parcerias de compensação. O site é apoiado por donativos voluntários através do Ko-fi. As ligações externas não levam parâmetros de afiliação ou referência."]),
    S("privacy", "Privacidade", ["As suas respostas são processadas no seu navegador e nunca enviadas para um servidor. O site não usa análises nem define cookies de rastreamento."]),
  ],
};
