import type { LandingCopySet } from "./types";

export const COPY_PT: LandingCopySet = {
  "how-much-do-i-pollute": {
    t: "Quanto poluo?",
    s: "Quanto poluo? O seu CO₂ anual em números claros",
    d: "Responda a quatro perguntas sobre comida, viagens e casa e veja quantas toneladas de CO₂ causa por ano, ao lado do seu país e do mundo. Corre no seu navegador.",
    a: "Uma pessoa média no mundo é responsável por cerca de {world} toneladas de CO₂ por ano. Nos Estados Unidos são {us} t, na Alemanha {de} t, no Reino Unido {gb} t e na Índia {in} t ({co2Year}, Global Carbon Project). O seu número depende do que come, de como viaja e de como a sua casa é alimentada. Responda a quatro perguntas curtas abaixo para o ver.",
    sec: [
      ["De que se compõe a sua pegada", "Na maioria dos países ricos, as maiores parcelas são os transportes (carro e voos), o aquecimento e a eletricidade da casa e a alimentação. As compras de bens e serviços fazem o resto. A calculadora lista cada categoria em toneladas de CO₂e por ano, da maior para a menor, para ver onde o esforço compensa.", "Parte depende de si, como o que come ou quanto conduz. Outra parte não: um quilowatt-hora da rede da Noruega leva {gridNo} g de CO₂, um da rede da Polónia {gridPl} g ({gridYear}). Mostramos ambos, para que o resultado não seja um veredicto sobre si."],
      ["Produzido cá ou comprado lá fora", "As emissões territoriais são libertadas dentro das fronteiras de um país. As baseadas no consumo somam o que vem incorporado nas importações e retiram o que se exporta. A Suíça emite {chT} t por pessoa em casa, mas {chC} t quando se contam as importações. Abaixo estão as duas visões, cada uma com o seu ano."],
    ],
    faq: [
      ["Quanto CO₂ emite uma pessoa média?", "Cerca de {world} toneladas por ano no mundo em {co2Year}, de combustíveis fósseis e cimento. As médias nacionais vão de menos de 1 t a mais de 30 t por pessoa."],
      ["O que conta para a minha pegada?", "Alimentação, carro e transportes públicos, voos, aquecimento e eletricidade da casa e o que compra. A página indica se um valor é só CO₂ ou CO₂ equivalente."],
      ["CO₂e é diferente de CO₂?", "Sim. O CO₂e converte outros gases com efeito de estufa, como o metano, na quantidade de CO₂ com o mesmo efeito de aquecimento, para se poderem somar."],
      ["Qual é a maior fonte para a maioria?", "Em muitos países, o transporte ou o aquecimento, com a comida logo a seguir. A ordem depende da eletricidade do seu país e dos seus hábitos, por isso o resultado vem ordenado."],
      ["Quão precisa é a estimativa?", "Serve para comparar estilos de vida e ver o que pesa mais, não é uma auditoria à sua casa. A página de metodologia lista cada fator e a sua fonte."],
    ],
  },
  "is-my-footprint-high": {
    t: "A minha pegada de carbono é elevada?",
    s: "A minha pegada de carbono é elevada? Compare com o seu país e 1,5 °C",
    d: "Veja se o seu CO₂ anual é alto ou baixo face ao seu país, à média mundial de {world} t e a um nível ilustrativo compatível com 1,5 °C de {paris} t.",
    a: "Uma pegada ser elevada depende daquilo com que se compara. A média mundial é de cerca de {world} t de CO₂ por pessoa por ano, os Estados Unidos têm {us} t e um nível igualitário compatível com 1,5 °C para 2030 ronda as {paris} t (ilustrativo, derivado das trajetórias do IPCC AR6). {below} de {total} países já ficam abaixo. Calcule a sua e leia-a face a estas três referências.",
    sec: [
      ["Três réguas", "A média do seu país diz quão típico é. A média mundial mostra onde está entre todos os habitantes. O nível compatível com 1,5 °C mostra o quanto um estilo de vida se afasta de uma parte justa de um orçamento limitado. Nenhuma é nota de passagem; cada uma responde a outra pergunta.", "Uma pegada muito acima da média do seu país costuma vir de poucas parcelas grandes: voos de longo curso, uma casa grande com aquecimento fóssil ou muita condução."],
      ["Quem mais emite", "As emissões repartem-se de forma muito desigual. O IPCC indica que os 10 % de agregados com maiores emissões per capita contribuem com 34–45 % das emissões de consumo das famílias, e a metade inferior com 13–15 %. A tabela compara valores típicos."],
    ],
    faq: [
      ["O que é uma boa pegada de carbono?", "Não há uma nota de passagem única. A referência habitual é o nível compatível com 1,5 °C, de cerca de {paris} t por ano, com a média mundial de {world} t como marco intermédio."],
      ["10 toneladas por ano é muito?", "É mais do dobro da média mundial de {world} t e mais do que a Alemanha ({de} t), mas menos do que as {us} t dos Estados Unidos."],
      ["O que é o nível de 1,5 °C neste site?", "Um valor ilustrativo de partilha igual de {paris} t de CO₂ por pessoa em 2030, derivado das trajetórias do IPCC AR6. É uma referência, não uma meta legal."],
      ["Sou um grande emissor?", "Se o seu resultado ultrapassa a média do país, poucas categorias costumam explicá-lo. O detalhe mostra quais, da maior para a menor."],
      ["Porque é elevada a média do meu país?", "A eletricidade fóssil, o aquecimento, os veículos grandes e a indústria pesada elevam-na. Os valores territoriais e de consumo podem diferir muito, por isso mostramos ambos."],
    ],
  },
  "lifestyle-check": {
    t: "Quão verde é o meu estilo de vida? Teste de 2 minutos",
    s: "Quão verde é o meu estilo de vida? Teste de pegada em 2 minutos",
    d: "Um teste rápido em quatro passos: comida, viagens, casa e compras. Veja o seu CO₂ anual e que hábito pesa mais. Nada é guardado nem enviado.",
    a: "Quatro passos, cerca de dois minutos: o que come, como viaja, como a casa é alimentada e quanto compra. Os valores por omissão refletem um estilo de vida típico do país escolhido, por isso pode saltar o que não souber. Obtém um valor em toneladas de CO₂e por ano, face à média mundial de {world} t.",
    sec: [
      ["O que cada pergunta move", "Só a dieta vai de {vegan} t por ano numa pessoa vegana a {heavy} t em quem come muita carne, nos nossos fatores. Os transportes podem somar várias toneladas com carro e voos. A energia da casa depende do combustível de aquecimento e da rede. As compras cobrem tudo o resto.", "Como os valores por omissão mudam com o país, as mesmas respostas dão totais diferentes na Alemanha e na Índia."],
      ["Questionário ou calculadora?", "É uma calculadora com a forma de um questionário curto. Cada resposta é multiplicada por um fator de emissão publicado e os fatores estão na página de metodologia. As suas respostas ficam no navegador: sem conta e sem nada a guardar."],
    ],
    faq: [
      ["Isto é um questionário ou uma calculadora?", "Uma calculadora com fluxo de questionário. Cada resposta corresponde a um fator de emissão documentado, por isso o resultado é reprodutível, não uma nota."],
      ["Porquê estas quatro perguntas?", "Comida, viagens, casa e consumo cobrem a maior parte da pegada de um agregado típico e respondem-se sem recibos."],
      ["Como se comparam dieta e voos?", "Passar de muita carne a vegano poupa cerca de {dietGap} t por ano. Um voo de longo curso de cerca de 9000 km emite cerca de {flightLong} t."],
      ["Posso guardar os resultados?", "Não. Nada é guardado nem enviado. Pode copiar uma ligação de partilha, que leva as suas respostas no próprio endereço."],
      ["Inclui as emissões do meu empregador?", "Não. Cobre o consumo pessoal, não o seu local de trabalho, exceto a sua própria despesa que conta na categoria de compras."],
    ],
  },
  "how-to-reduce-my-carbon-footprint": {
    t: "Como reduzir a minha pegada de carbono",
    s: "Como reduzir a pegada de carbono: o que mexe mesmo no número",
    d: "Parta da sua própria estimativa e veja que mudanças cortam mais: comida, carro, voos, aquecimento, eletricidade. Fatores com fonte, sem nota de culpa.",
    a: "Reduzir uma pegada começa por saber que parte é grande. Esta calculadora abre no passo de transportes com uma distância anual de condução menor já aplicada, para ver o efeito de uma mudança de imediato e depois ajustar dieta, voos e casa. A maioria dos agregados vê que duas ou três parcelas explicam quase todo o total.",
    sec: [
      ["As alavancas grandes primeiro", "Em muitos países as maiores parcelas são os voos de longo curso, um carro a gasolina (cerca de {car} t por ano com 12 000 km) e o aquecimento a gás ({gas} t por ano com 12 000 kWh). A dieta também conta: {medium} t para quem come carne em média contra {vegan} t vegana. Pequenas mudanças noutros sítios raramente igualam uma destas.", "Algumas alavancas ficam fora de casa. Uma rede limpa corta cada quilowatt-hora: {gridFr} g de CO₂ em França contra {gridPl} g na Polónia ({gridYear})."],
      ["Mude o que pode, saiba o que não pode", "Eletrificar aquecimento e transporte ajuda mais onde a rede é limpa. Isolamento e menos voos de longo curso ajudam em todo o lado. O IPCC refere que as escolhas desta década terão efeitos durante milhares de anos; por isso aqui trata-se de esforço que compensa, não de perfeição."],
    ],
    faq: [
      ["O que reduz mais a pegada de carbono?", "Normalmente menos voos de longo curso, deixar o carro a gasolina, substituir o aquecimento fóssil e comer menos carne. A ordem do seu resultado mostra o que se aplica a si."],
      ["Ser vegano ajuda muito?", "Baixa a parcela da dieta de {medium} t para {vegan} t por ano nos nossos fatores: um corte real e uma alavanca entre várias."],
      ["Um carro elétrico é sempre melhor?", "Quase sempre ao longo da vida, mas o ganho depende da rede: cerca de {evNo} t por ano na Noruega contra {evPl} t na Polónia, com 12 000 km."],
      ["As compensações de carbono contam?", "Este site não subtrai compensações nem as recomenda. Mostramos as emissões que causa."],
      ["Uma pessoa pode fazer diferença?", "As mudanças individuais são reais mas limitadas por redes, transportes e habitação. Conhecer o tamanho de cada alavanca ajuda a dirigir o esforço."],
    ],
  },
  "does-going-vegan-reduce-carbon-footprint": {
    t: "Tornar-se vegano reduz a pegada de carbono?",
    s: "Ser vegano reduz a pegada de carbono? O que dizem os dados",
    d: "Uma dieta vegana soma cerca de {vegan} t de CO₂e por ano contra {medium} t de quem come carne em média, nos nossos fatores. Experimente na calculadora.",
    a: "Sim, e de forma clara. Nos nossos fatores, a comida emite cerca de {vegan} toneladas de CO₂e por ano numa dieta vegana, {medium} t numa dieta com carne moderada e {heavy} t numa dieta rica em carne. A calculadora abre no passo da dieta com a opção vegana, para comparar com o seu total.",
    sec: [
      ["O que dizem os números", "As pegadas da dieta vêm de estudos de ciclo de vida de como a comida é cultivada, processada e transportada. A carne de ruminantes e os lacticínios emitem mais por quilo; ervilhas e frutos secos, muitas vezes menos. Passar de muita carne a vegano poupa cerca de {dietGap} toneladas por ano.", "Para uma pessoa típica a poupança é significativa, mas é uma alavanca entre várias. De carne moderada a vegano poupa cerca de {dietGapMed} t, perto das {car} t que um carro a gasolina emite em 12 000 km."],
      ["Onde a poupança é maior", "Grande parte do benefício vem de cortar primeiro a carne de vaca e de borrego. Uma dieta vegetariana ou com menos carne apanha boa parte do ganho. A tabela mostra como os totais variam por país, porque o resto da sua pegada define o peso de uma mudança de dieta."],
    ],
    faq: [
      ["Quanto CO₂ poupa uma dieta vegana?", "Cerca de {dietGapMed} t de CO₂e por ano face a uma dieta com carne moderada ({medium} t contra {vegan} t) nos nossos fatores, e cerca de {dietGap} t face a uma rica em carne."],
      ["Ser vegetariano é quase igual?", "Quase: grande parte da poupança vem da carne de vaca, de borrego e de outros alimentos de grande impacto, por isso a dieta vegetariana apanha boa parte do ganho."],
      ["Que alimentos pesam mais?", "Primeiro vaca e borrego, depois queijo e outros lacticínios, depois porco e aves. Os alimentos vegetais emitem muito menos por quilo."],
      ["A origem da comida importa?", "Menos do que o tipo de alimento. O transporte costuma ser uma pequena parte da pegada, por isso o que come pesa em geral mais do que ser local."],
      ["Estes valores são exatos?", "São médias de investigação publicada de ciclo de vida. As pegadas reais variam por exploração, região e época; veja as fontes na metodologia."],
    ],
  },
  "heat-pump-vs-gas-boiler": {
    t: "Bomba de calor ou caldeira a gás: qual emite menos CO₂?",
    s: "Bomba de calor vs caldeira a gás: quanto CO₂ se poupa?",
    d: "Uma bomba de calor emite bem menos CO₂ do que uma caldeira a gás na maioria das redes. Veja os números para 12 000 kWh de calor, por rede nacional, e experimente.",
    a: "Em redes limpas e mistas, uma bomba de calor emite muito menos do que uma caldeira a gás; nas mais dependentes do carvão, ficam próximas. Com 12 000 kWh de calor por ano, o gás emite cerca de {gas} t de CO₂. Uma bomba de calor com coeficiente de desempenho 3 emite cerca de {hpNo} t na rede da Noruega ({gridNo} g por kWh), mas cerca de {hpPl} t na da Polónia ({gridPl} g). A calculadora abre no passo da casa com bomba de calor elétrica.",
    sec: [
      ["Porque decide a rede", "Uma bomba de calor move calor em vez de queimar combustível: entrega cerca de três unidades de calor por cada unidade de eletricidade. As suas emissões são um terço da intensidade da rede por unidade de calor. Uma caldeira a gás emite o mesmo em todo o lado.", "O ganho é maior em redes limpas e desaparece nas mais dependentes do carvão. À medida que as redes descarbonizam, cada bomba instalada melhora sem mais ação; uma caldeira a gás nunca."],
      ["Intensidade da rede por país", "As emissões da eletricidade em {gridYear} variam muito. A tabela mostra os gramas de CO₂ por quilowatt-hora de vários países, que pode multiplicar pela sua necessidade de calor."],
    ],
    faq: [
      ["Uma bomba de calor vence sempre uma caldeira a gás?", "Não. Com coeficiente 3, emite muito menos em redes limpas e mistas, mas nas mais dependentes do carvão ficam quase iguais."],
      ["O que é o coeficiente de desempenho?", "As unidades de calor entregues por unidade de eletricidade. Assumimos 3, razoável em clima ameno; em climas frios ou com má instalação é menor."],
      ["O isolamento ainda importa?", "Sim. Uma bomba de calor numa casa bem isolada gasta menos eletricidade, por isso baixam a fatura e as emissões."],
      ["Quanto se poupa por ano ao mudar?", "Com 12 000 kWh de calor: de cerca de {gas} t com gás para {hpNo} t na rede da Noruega, mas {hpPl} t na da Polónia."],
      ["E as caldeiras a gasóleo?", "O gasóleo emite mais por kWh do que o gás, por isso a poupança ao mudar é maior. Veja a página do aquecimento."],
    ],
  },
  "is-an-electric-car-greener": {
    t: "Um carro elétrico é mais verde do que um a gasolina?",
    s: "Um carro elétrico é mais verde do que a gasolina? Depende da rede",
    d: "Compare conduzir 12 000 km num carro elétrico e num a gasolina pela rede de cada país. Com rede limpa a diferença é enorme; com rede a carvão, estreita-se.",
    a: "Com a eletricidade usada ao conduzir, um carro elétrico é mais limpo na maioria das redes, mas a diferença depende da rede. Conduzir 12 000 km a gasolina emite cerca de {car} t de CO₂. Um elétrico emite cerca de {evNo} t na rede da Noruega ({gridNo} g por kWh) e {evPl} t na da Polónia ({gridPl} g). A calculadora abre no passo dos transportes com um carro elétrico.",
    sec: [
      ["O que a comparação cobre", "Comparamos as emissões do escape de um carro a gasolina com as da rede para a eletricidade de um elétrico, a cerca de 0,18 kWh por quilómetro. O fabrico, bateria incluída, emite mais num elétrico, e o ponto de equilíbrio chega mais cedo em redes limpas.", "Numa vida típica o elétrico sai a ganhar na maioria dos países, e a vantagem cresce à medida que a rede se torna mais limpa."],
      ["O mesmo carro em redes diferentes", "A tabela mostra a intensidade da rede de vários países. Multiplique por 0,18 kWh por quilómetro para obter gramas de CO₂ por quilómetro e compare com um carro a gasolina."],
    ],
    faq: [
      ["Um carro elétrico é mais limpo em todos os países?", "Na maioria das redes, e por larga margem nas limpas. Nas poucas mais dependentes do carvão, a vantagem ao conduzir desaparece; a tabela mostra o intervalo."],
      ["E o fabrico da bateria?", "Acrescenta emissões à partida, que a poupança ao conduzir compensa com o tempo. Esta página compara emissões de condução; a metodologia explica os limites."],
      ["A hora de carregamento importa?", "Um pouco, em redes com grandes oscilações solares ou eólicas, mas usamos a intensidade média anual."],
      ["Quanto poupo no meu país?", "Escolha o seu país na calculadora. O resultado mostra a parte dos transportes antes e depois."],
      ["Os híbridos são um meio-termo?", "Sim. Híbridos e híbridos plug-in ficam entre gasolina e elétrico nos nossos fatores."],
    ],
  },
  "how-much-co2-does-a-flight-emit": {
    t: "Quanto CO₂ emite um voo?",
    s: "Quanto CO₂ emite um voo por passageiro? Curto, médio e longo curso",
    d: "Um voo de longo curso pode emitir mais CO₂ do que meses de aquecimento ou de carro. Valores por passageiro para voos curtos, médios e longos, e junte os seus à calculadora.",
    a: "Por passageiro, um voo de longo curso de cerca de 9000 km emite cerca de {flightLong} toneladas de CO₂ nos nossos fatores, baseados nos do governo britânico (DESNZ). Voos curtos e médios emitem menos no total. A calculadora abre no passo das viagens com um voo curto, um médio e um longo adicionados, para ver a sua parte no total anual.",
    sec: [
      ["Por quilómetro e por viagem", "Os fatores variam com a distância. Um voo curto típico de cerca de 750 km soma cerca de {flightShort} t por passageiro, um médio de cerca de 2500 km cerca de {flightMed} t e um longo de cerca de 9000 km cerca de {flightLong} t. A classe e a ocupação mudam a parte atribuída a cada passageiro.", "Poucos voos por ano podem igualar um carro ou o aquecimento, por isso aparecem muitas vezes no topo de uma pegada pessoal."],
      ["Os voos ao lado do resto", "A tabela compara pegadas típicas por país para ver como um voo de cerca de {flightLong} t se compara com um ano de emissões médias noutros sítios."],
    ],
    faq: [
      ["Quanto CO₂ emite um voo?", "Cerca de {flightLong} t por passageiro num voo longo de cerca de 9000 km, {flightMed} t em 2500 km e {flightShort} t em 750 km, com fatores DESNZ."],
      ["Voar é pior do que conduzir?", "Depende da distância, da ocupação e do carro. O nosso guia compara-os em detalhe."],
      ["As condensações e outros efeitos contam?", "Os fatores indicam o que incluem; a página de metodologia detalha a fronteira exata."],
      ["A classe do lugar muda o resultado?", "Sim. As cabines premium ocupam mais espaço, por isso lhes é atribuída maior parte das emissões do voo."],
      ["Como reduzir as emissões de voar?", "Voar menos longe e menos vezes, escolher o comboio em trajetos curtos e juntar viagens. Aqui não se contam compensações."],
    ],
  },
  "how-clean-is-my-electricity": {
    t: "Quão limpa é a minha eletricidade?",
    s: "Quão limpa é a eletricidade do seu país? CO₂ por kWh por país",
    d: "Um quilowatt-hora na Noruega leva {gridNo} g de CO₂ e na Polónia {gridPl} g. Veja quão limpa é a rede do seu país e o que isso significa para a sua pegada.",
    a: "A mesma chaleira pode ter uma pegada muito diferente consoante o local onde a liga. Em {gridYear}, um quilowatt-hora de eletricidade levava cerca de {gridNo} g de CO₂ na Noruega, {gridFr} g em França e {gridPl} g na Polónia, contra cerca de {gridWorld} g de média mundial (Ember via Our World in Data). São cerca de {kettle} vezes entre a mais limpa e a mais suja destas. A calculadora abre no passo da casa.",
    sec: [
      ["O que é a intensidade da rede", "A intensidade carbónica é o CO₂ médio emitido por cada quilowatt-hora que a rede de um país fornece num ano. Hídrica, nuclear, eólica e solar são baixas; o carvão é o mais alto. Define a pegada de tudo o que liga, e das bombas de calor e dos carros elétricos.", "É algo que dificilmente muda sozinho: decidem-no o seu fornecedor e a política nacional."],
      ["País a país", "A tabela mostra a intensidade da rede em gramas de CO₂ por kWh de vários países em {gridYear}. Multiplique pelo seu consumo elétrico em kWh para estimar as emissões da sua eletricidade."],
    ],
    faq: [
      ["Como se mede a intensidade carbónica da eletricidade?", "A Ember reúne a produção por combustível de cada país e converte-a em gramas de CO₂ por kWh, como média anual."],
      ["Que países têm as redes mais limpas?", "Os que dependem sobretudo de hídrica, nuclear e renováveis, como a Noruega ({gridNo} g) e a França ({gridFr} g)."],
      ["Uma tarifa verde muda a minha pegada?", "Só se acrescentar nova produção limpa. Este site usa a média nacional."],
      ["Porque importa para bombas de calor e carros elétricos?", "Ambos funcionam a eletricidade, por isso as emissões seguem a rede. Veja as nossas páginas de bomba de calor e carro elétrico."],
      ["Com que frequência se atualizam os dados?", "Anualmente, com o ano em cada valor e um registo público de alterações."],
    ],
  },
  "which-country-emits-most-per-person": {
    t: "Que país emite mais CO₂ por pessoa?",
    s: "Que país emite mais CO₂ por pessoa? Classificação e contexto",
    d: "O Catar emite cerca de {qa} t de CO₂ por pessoa por ano, a Índia {in} t. Veja os maiores emissores per capita, a diferença para os totais e onde está.",
    a: "Por pessoa, lideram países pequenos, ricos e produtores de combustíveis fósseis. O Catar emite cerca de {qa} toneladas de CO₂ por pessoa por ano, muito acima dos Estados Unidos com {us} t e da China com {cn} t, enquanto a Índia emite {in} t. A média mundial é de cerca de {world} t ({co2Year}, Global Carbon Project). As classificações per capita e em total diferem muito por causa da população.",
    sec: [
      ["Por pessoa, não em total", "China e Estados Unidos emitem mais em total, mas a classificação per capita é liderada por economias pequenas com grandes setores fósseis e pouca gente. Nenhuma medida é completa; mostramos ambas.", "Os valores de produção contam o que é emitido dentro das fronteiras; os de consumo somam o que vem incorporado nas importações. Podem contar histórias diferentes."],
      ["Os cinco primeiros e onde se encaixa", "A tabela lista os cinco maiores emissores per capita do conjunto de dados. Abra a calculadora para ver como o seu total se compara com eles e com o seu país."],
    ],
    faq: [
      ["Que país emite mais por pessoa?", "Nos dados mais recentes, pequenos produtores fósseis como o Catar, com cerca de {qa} t, lideram."],
      ["Quem emite mais em total?", "China e Estados Unidos, por população e indústria. Os totais estão na página de cada país."],
      ["Porque diferem as classificações per capita e em total?", "Os valores per capita dividem pela população, por isso os países grandes descem e os pequenos sobem."],
      ["Incluem as importações?", "A classificação principal é de produção; as páginas de país mostram também valores de consumo quando existem."],
      ["Como se compara a minha pegada?", "Use a calculadora para o seu total e leia-o face à média mundial de {world} t."],
    ],
  },
};
