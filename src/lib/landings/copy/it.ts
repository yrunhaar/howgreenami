import type { LandingCopySet } from "./types";

export const COPY_IT: LandingCopySet = {
  "how-much-do-i-pollute": {
    t: "Quanto inquino?",
    s: "Quanto inquino? La tua CO₂ annua in numeri chiari",
    d: "Rispondi a quattro domande su cibo, viaggi e casa e scopri quante tonnellate di CO₂ causi in un anno, accanto al tuo paese e al mondo. Funziona nel browser.",
    a: "Una persona media nel mondo è responsabile di circa {world} tonnellate di CO₂ all'anno. Negli Stati Uniti sono {us} t, in Germania {de} t, nel Regno Unito {gb} t e in India {in} t ({co2Year}, Global Carbon Project). Il tuo numero dipende da cosa mangi, come ti sposti e come è alimentata la tua casa. Rispondi a quattro brevi domande qui sotto per vederlo.",
    sec: [
      ["Di cosa si compone la tua impronta", "Nella maggior parte dei paesi ricchi le voci più grandi sono i trasporti (auto e voli), il riscaldamento e l'elettricità di casa e l'alimentazione. Gli acquisti di beni e servizi fanno il resto. Il calcolatore elenca ogni categoria in tonnellate di CO₂e all'anno, dalla più grande, per vedere dove lo sforzo conta.", "Una parte dipende da te, come cosa mangi o quanto guidi. Un'altra no: un chilowattora dalla rete norvegese porta {gridNo} g di CO₂, uno da quella polacca {gridPl} g ({gridYear}). Mostriamo entrambe, così il risultato non è un verdetto su di te."],
      ["Prodotto in casa o comprato dall'estero", "Le emissioni territoriali sono rilasciate entro i confini di un paese. Quelle basate sui consumi sommano ciò che è incorporato nelle importazioni e tolgono le esportazioni. La Svizzera emette {chT} t a persona in casa, ma {chC} t contando le importazioni. Qui sotto trovi entrambe le viste, ciascuna con il suo anno."],
    ],
    faq: [
      ["Quanta CO₂ emette una persona media?", "Circa {world} tonnellate all'anno nel mondo nel {co2Year}, da combustibili fossili e cemento. Le medie nazionali vanno da meno di 1 t a oltre 30 t a persona."],
      ["Cosa conta nella mia impronta?", "Alimentazione, auto e trasporto pubblico, voli, riscaldamento ed elettricità di casa e ciò che compri. La pagina indica se un dato è solo CO₂ o CO₂ equivalente."],
      ["CO₂e è diversa da CO₂?", "Sì. La CO₂e converte altri gas serra, come il metano, nella quantità di CO₂ con lo stesso effetto di riscaldamento, così da poterli sommare."],
      ["Qual è la fonte più grande per la maggior parte delle persone?", "In molti paesi il trasporto o il riscaldamento, con il cibo subito dopo. L'ordine dipende dall'elettricità del tuo paese e dalle tue abitudini, per questo il risultato è ordinato."],
      ["Quanto è accurata la stima?", "Basta per confrontare stili di vita e vedere cosa pesa di più, non è un audit della tua famiglia. La pagina metodologia elenca ogni fattore e la sua fonte."],
    ],
  },
  "is-my-footprint-high": {
    t: "La mia impronta di carbonio è alta?",
    s: "La mia impronta di carbonio è alta? Confrontala con il tuo paese e 1,5 °C",
    d: "Scopri se la tua CO₂ annua è alta o bassa rispetto al tuo paese, alla media mondiale di {world} t e a un livello illustrativo compatibile con 1,5 °C di {paris} t.",
    a: "Se un'impronta sia alta dipende da cosa la si confronta. La media mondiale è di circa {world} t di CO₂ a persona all'anno, gli Stati Uniti sono a {us} t e un livello di quote uguali compatibile con 1,5 °C per il 2030 è circa {paris} t (illustrativo, derivato dai percorsi IPCC AR6). {below} paesi su {total} sono già sotto. Calcola la tua e leggila rispetto a questi tre riferimenti.",
    sec: [
      ["Tre metri di paragone", "La media del tuo paese dice quanto sei tipico. La media mondiale mostra dove ti trovi tra tutti. Il livello compatibile con 1,5 °C mostra quanto uno stile di vita dista da una quota equa di un budget limitato. Nessuno è una soglia di sufficienza; ognuno risponde a una domanda diversa.", "Un'impronta molto sopra la media del tuo paese di solito deriva da poche voci grandi: voli a lungo raggio, una casa grande riscaldata con combustibili fossili o molta guida."],
      ["Chi emette di più", "Le emissioni sono distribuite in modo molto diseguale. L'IPCC riferisce che il 10% delle famiglie con le emissioni pro capite più alte contribuisce al 34–45% delle emissioni da consumo delle famiglie, mentre la metà inferiore al 13–15%. La tabella affianca valori tipici."],
    ],
    faq: [
      ["Cos'è una buona impronta di carbonio?", "Non esiste una soglia unica. Il riferimento abituale è il livello compatibile con 1,5 °C di circa {paris} t all'anno, con la media mondiale di {world} t come tappa intermedia."],
      ["10 tonnellate all'anno sono tante?", "È più del doppio della media mondiale di {world} t e più della Germania ({de} t), ma meno delle {us} t degli Stati Uniti."],
      ["Cos'è il livello 1,5 °C su questo sito?", "Un valore illustrativo di quote uguali di {paris} t di CO₂ a persona per il 2030, derivato dai percorsi IPCC AR6. È un riferimento, non un obiettivo legale."],
      ["Sono un grande emettitore?", "Se il tuo risultato supera la media del tuo paese, di solito poche categorie lo spiegano. Il dettaglio mostra quali, dalla più grande."],
      ["Perché la media del mio paese è alta?", "L'elettricità fossile, il riscaldamento, i veicoli grandi e l'industria pesante la alzano. I dati territoriali e da consumo possono differire molto, per questo mostriamo entrambi."],
    ],
  },
  "lifestyle-check": {
    t: "Quanto è verde il mio stile di vita? Test di 2 minuti",
    s: "Quanto è verde il mio stile di vita? Test dell'impronta in 2 minuti",
    d: "Un test rapido in quattro passi: cibo, viaggi, casa e acquisti. Vedi la tua CO₂ annua e quale abitudine pesa di più. Nulla viene salvato o inviato.",
    a: "Quattro passi, circa due minuti: cosa mangi, come viaggi, come è alimentata la casa e quanto compri. I valori predefiniti riflettono uno stile di vita tipico del paese scelto, quindi puoi saltare ciò che non sai. Ottieni un valore in tonnellate di CO₂e all'anno, accanto alla media mondiale di {world} t.",
    sec: [
      ["Cosa muove ogni domanda", "La sola dieta va da {vegan} t all'anno per chi è vegano a {heavy} t per chi mangia molta carne, secondo i nostri fattori. I trasporti possono aggiungere diverse tonnellate con auto e voli. L'energia di casa dipende dal combustibile di riscaldamento e dalla rete. Gli acquisti coprono tutto il resto.", "Poiché i valori predefiniti cambiano con il paese, le stesse risposte danno totali diversi in Germania e in India."],
      ["Quiz o calcolatore?", "È un calcolatore con la forma di un breve quiz. Ogni risposta è moltiplicata per un fattore di emissione pubblicato e i fattori sono nella pagina metodologia. Le tue risposte restano nel browser: nessun account, nulla da salvare."],
    ],
    faq: [
      ["È un quiz o un calcolatore?", "Un calcolatore con andamento da quiz. Ogni risposta corrisponde a un fattore di emissione documentato, quindi il risultato è riproducibile, non un voto."],
      ["Perché queste quattro domande?", "Cibo, viaggi, casa e consumi coprono gran parte dell'impronta di una famiglia tipo e si rispondono senza scontrini."],
      ["Come si confrontano dieta e voli?", "Passare da molta carne a vegano fa risparmiare circa {dietGap} t all'anno. Un volo a lungo raggio di circa 9.000 km emette circa {flightLong} t."],
      ["Posso salvare i risultati?", "No. Nulla viene salvato o inviato. Puoi copiare un link di condivisione, che contiene le tue risposte nell'indirizzo stesso."],
      ["Include le emissioni del mio datore di lavoro?", "No. Copre il consumo personale, non il luogo di lavoro, tranne la tua spesa che conta nella categoria acquisti."],
    ],
  },
  "how-to-reduce-my-carbon-footprint": {
    t: "Come ridurre la mia impronta di carbonio",
    s: "Come ridurre l'impronta di carbonio: cosa muove davvero il numero",
    d: "Parti dalla tua stima e vedi quali cambiamenti tagliano di più: cibo, auto, voli, riscaldamento, elettricità. Fattori con fonte, senza voto di colpa.",
    a: "Ridurre un'impronta comincia sapendo quale parte è grande. Questo calcolatore si apre sul passo trasporti con una distanza annua di guida già ridotta, così vedi subito l'effetto di un cambiamento e poi regoli dieta, voli e casa. La maggior parte delle famiglie scopre che due o tre voci spiegano gran parte del totale.",
    sec: [
      ["Prima le leve grandi", "In molti paesi le voci singole più grandi sono i voli a lungo raggio, un'auto a benzina (circa {car} t all'anno con 12.000 km) e il riscaldamento a gas ({gas} t all'anno con 12.000 kWh). Conta anche la dieta: {medium} t per chi mangia carne in media contro {vegan} t vegana. Piccoli cambiamenti altrove raramente eguagliano uno di questi.", "Alcune leve sono fuori casa. Una rete pulita taglia ogni chilowattora: {gridFr} g di CO₂ in Francia contro {gridPl} g in Polonia ({gridYear})."],
      ["Cambia ciò che puoi, conosci ciò che non puoi", "Elettrificare riscaldamento e trasporti aiuta di più dove la rete è pulita. Isolamento e meno voli a lungo raggio aiutano ovunque. L'IPCC osserva che le scelte di questo decennio avranno effetti per migliaia di anni; per questo qui si parla di sforzo che rende, non di perfezione."],
    ],
    faq: [
      ["Cosa riduce di più l'impronta di carbonio?", "Di solito meno voli a lungo raggio, lasciare l'auto a benzina, sostituire il riscaldamento fossile e mangiare meno carne. L'ordine del tuo risultato mostra cosa vale per te."],
      ["Diventare vegani aiuta molto?", "Porta la voce dieta da {medium} t a {vegan} t all'anno nei nostri fattori: un taglio reale e una leva tra le altre."],
      ["Un'auto elettrica è sempre meglio?", "Quasi sempre sull'intera vita, ma il guadagno dipende dalla rete: circa {evNo} t all'anno in Norvegia contro {evPl} t in Polonia con 12.000 km."],
      ["Le compensazioni di carbonio contano?", "Questo sito non sottrae le compensazioni e non le raccomanda. Mostriamo le emissioni che causi."],
      ["Una persona può fare la differenza?", "I cambiamenti individuali sono reali ma limitati da reti, trasporti e abitazioni. Conoscere la dimensione di ogni leva aiuta a dirigere lo sforzo."],
    ],
  },
  "does-going-vegan-reduce-carbon-footprint": {
    t: "Diventare vegani riduce l'impronta di carbonio?",
    s: "Essere vegani riduce l'impronta di carbonio? Cosa dicono i dati",
    d: "Una dieta vegana vale circa {vegan} t di CO₂e all'anno contro {medium} t di chi mangia carne in media, secondo i nostri fattori. Provalo nel calcolatore.",
    a: "Sì, in modo chiaro. Nei nostri fattori il cibo emette circa {vegan} tonnellate di CO₂e all'anno con dieta vegana, {medium} t con dieta a carne media e {heavy} t con dieta ricca di carne. Il calcolatore si apre sul passo dieta con la scelta vegana, per confrontarla con il tuo totale.",
    sec: [
      ["Cosa dicono i numeri", "Le impronte della dieta derivano da studi sul ciclo di vita di come il cibo è coltivato, trasformato e trasportato. La carne di ruminanti e i latticini emettono di più per chilo; piselli e frutta secca molto meno. Passare da molta carne a vegano fa risparmiare circa {dietGap} tonnellate all'anno.", "Per una persona tipo il risparmio è importante, ma è una leva tra le altre. Da dieta a carne media a vegana risparmia circa {dietGapMed} t, vicino alle {car} t che un'auto a benzina emette in 12.000 km."],
      ["Dove il risparmio è maggiore", "Gran parte del beneficio viene dal ridurre prima manzo e agnello. Una dieta vegetariana o con meno carne coglie una buona parte del guadagno. La tabella mostra come variano i totali per paese, perché il resto della tua impronta decide quanto pesa un cambio di dieta."],
    ],
    faq: [
      ["Quanta CO₂ fa risparmiare una dieta vegana?", "Circa {dietGapMed} t di CO₂e all'anno rispetto a una dieta a carne media ({medium} t contro {vegan} t) nei nostri fattori, e circa {dietGap} t rispetto a una ricca di carne."],
      ["Essere vegetariani è quasi lo stesso?", "Quasi: gran parte del risparmio viene da manzo, agnello e altri alimenti ad alto impatto, quindi una dieta vegetariana coglie buona parte del guadagno."],
      ["Quali alimenti pesano di più?", "Prima manzo e agnello, poi formaggio e altri latticini, poi maiale e pollame. Gli alimenti vegetali emettono molto meno per chilo."],
      ["Conta da dove viene il cibo?", "Meno di cosa è. Il trasporto è di solito una piccola parte dell'impronta di un alimento, quindi cosa mangi conta in genere più che sia locale."],
      ["Questi numeri sono esatti?", "Sono medie di ricerche pubblicate sul ciclo di vita. Le impronte reali variano per azienda, regione e stagione; vedi le fonti nella metodologia."],
    ],
  },
  "heat-pump-vs-gas-boiler": {
    t: "Pompa di calore o caldaia a gas: quale emette meno CO₂?",
    s: "Pompa di calore vs caldaia a gas: quanta CO₂ si risparmia?",
    d: "Una pompa di calore emette molta meno CO₂ di una caldaia a gas sulla maggior parte delle reti. Guarda i numeri per 12.000 kWh di calore, per rete nazionale, e provali.",
    a: "Sulle reti pulite e miste una pompa di calore emette molto meno di una caldaia a gas; sulle più dipendenti dal carbone le due sono vicine. Con 12.000 kWh di calore all'anno il gas emette circa {gas} t di CO₂. Una pompa di calore con coefficiente di prestazione 3 emette circa {hpNo} t sulla rete norvegese ({gridNo} g per kWh), ma circa {hpPl} t su quella polacca ({gridPl} g). Il calcolatore si apre sul passo casa con pompa di calore elettrica.",
    sec: [
      ["Perché decide la rete", "Una pompa di calore sposta calore invece di bruciare combustibile: fornisce circa tre unità di calore per ogni unità di elettricità. Le sue emissioni sono un terzo dell'intensità della rete per unità di calore. Una caldaia a gas emette lo stesso ovunque.", "Il vantaggio è massimo sulle reti pulite e sparisce sulle più dipendenti dal carbone. Man mano che le reti si decarbonizzano, ogni pompa installata migliora senza altre azioni; una caldaia a gas mai."],
      ["Intensità della rete per paese", "Le emissioni dell'elettricità nel {gridYear} variano molto. La tabella mostra i grammi di CO₂ per chilowattora di vari paesi, da moltiplicare per il tuo fabbisogno di calore."],
    ],
    faq: [
      ["Una pompa di calore batte sempre una caldaia a gas?", "No. Con coefficiente 3 emette molto meno sulle reti pulite e miste, ma sulle più dipendenti dal carbone le due sono quasi pari."],
      ["Cos'è il coefficiente di prestazione?", "Le unità di calore fornite per unità di elettricità. Assumiamo 3, ragionevole in clima mite; in climi freddi o con installazioni scadenti è più basso."],
      ["L'isolamento conta ancora?", "Sì. Una pompa di calore in una casa ben isolata usa meno elettricità, quindi scendono bolletta ed emissioni."],
      ["Quanto si risparmia all'anno cambiando?", "Con 12.000 kWh di calore: da circa {gas} t con il gas a {hpNo} t sulla rete norvegese, ma {hpPl} t su quella polacca."],
      ["E le caldaie a gasolio?", "Il gasolio emette più del gas per kWh, quindi il risparmio cambiando è maggiore. Vedi la pagina riscaldamento."],
    ],
  },
  "is-an-electric-car-greener": {
    t: "Un'auto elettrica è più verde di una a benzina?",
    s: "Un'auto elettrica è più verde di una a benzina? Dipende dalla rete",
    d: "Confronta 12.000 km con un'auto elettrica e una a benzina secondo la rete di ogni paese. Con una rete pulita il divario è enorme; con una rete a carbone si riduce.",
    a: "Per l'elettricità usata guidando, un'auto elettrica è più pulita sulla maggior parte delle reti, ma il divario dipende dalla rete. 12.000 km a benzina emettono circa {car} t di CO₂. Un'elettrica ne emette circa {evNo} t sulla rete norvegese ({gridNo} g per kWh) e {evPl} t su quella polacca ({gridPl} g). Il calcolatore si apre sul passo trasporti con un'auto elettrica.",
    sec: [
      ["Cosa copre il confronto", "Confrontiamo le emissioni allo scarico di un'auto a benzina con quelle della rete per l'elettricità di un'elettrica, a circa 0,18 kWh per chilometro. La produzione, batteria inclusa, emette di più per un'elettrica, e il pareggio arriva prima sulle reti pulite.", "Su una vita tipica l'elettrica vince nella maggior parte dei paesi, e il vantaggio cresce man mano che la rete si pulisce."],
      ["La stessa auto su reti diverse", "La tabella mostra l'intensità della rete di vari paesi. Moltiplicala per 0,18 kWh al chilometro per ottenere grammi di CO₂ al chilometro e confrontala con un'auto a benzina."],
    ],
    faq: [
      ["Un'auto elettrica è più pulita in ogni paese?", "Sulla maggior parte delle reti, e di molto su quelle pulite. Sulle poche più dipendenti dal carbone il vantaggio alla guida sparisce; la tabella mostra l'intervallo."],
      ["E la produzione della batteria?", "Aggiunge emissioni all'inizio, che il risparmio alla guida ripaga col tempo. Questa pagina confronta le emissioni di guida; la metodologia spiega i confini."],
      ["L'orario di ricarica conta?", "Un poco, su reti con forti oscillazioni solari o eoliche, ma usiamo l'intensità media annua."],
      ["Quanto risparmio nel mio paese?", "Scegli il tuo paese nel calcolatore. Il risultato mostra la parte trasporti prima e dopo."],
      ["Gli ibridi sono una via di mezzo?", "Sì. Ibride e ibride plug-in stanno tra benzina ed elettrica nei nostri fattori."],
    ],
  },
  "how-much-co2-does-a-flight-emit": {
    t: "Quanta CO₂ emette un volo?",
    s: "Quanta CO₂ emette un volo a passeggero? Breve, medio e lungo raggio",
    d: "Un volo a lungo raggio può emettere più CO₂ di mesi di riscaldamento o di auto. Valori a passeggero per voli brevi, medi e lunghi, e aggiungi i tuoi al calcolatore.",
    a: "A passeggero, un volo a lungo raggio di circa 9.000 km emette circa {flightLong} tonnellate di CO₂ nei nostri fattori, basati su quelli del governo britannico (DESNZ). I voli brevi e medi emettono meno in totale. Il calcolatore si apre sul passo viaggi con un volo breve, uno medio e uno lungo aggiunti, per vedere la loro parte nel totale annuo.",
    sec: [
      ["Per chilometro e per viaggio", "I fattori variano con la distanza. Un volo breve tipico di circa 750 km vale circa {flightShort} t a passeggero, uno medio di circa 2.500 km circa {flightMed} t e uno lungo di circa 9.000 km circa {flightLong} t. Classe e riempimento cambiano la quota assegnata a ogni passeggero.", "Pochi voli all'anno possono eguagliare un'auto o il riscaldamento, per questo spesso stanno in alto in un'impronta personale."],
      ["I voli accanto al resto", "La tabella affianca impronte tipiche per paese per vedere come un volo di circa {flightLong} t si confronta con un anno di emissioni medie altrove."],
    ],
    faq: [
      ["Quanta CO₂ emette un volo?", "Circa {flightLong} t a passeggero per un lungo raggio di circa 9.000 km, {flightMed} t per 2.500 km e {flightShort} t per 750 km, con fattori DESNZ."],
      ["Volare è peggio che guidare?", "Dipende da distanza, occupazione e auto. La nostra guida li confronta nel dettaglio."],
      ["Contano le scie di condensazione e altri effetti?", "I fattori indicano cosa includono; la pagina metodologia dettaglia il confine esatto."],
      ["La classe del posto cambia il risultato?", "Sì. Le cabine premium occupano più spazio, quindi a esse è assegnata una quota maggiore delle emissioni del volo."],
      ["Come ridurre le emissioni dei voli?", "Volare meno lontano e meno spesso, scegliere il treno sulle tratte brevi e unire i viaggi. Le compensazioni qui non contano."],
    ],
  },
  "how-clean-is-my-electricity": {
    t: "Quanto è pulita la mia elettricità?",
    s: "Quanto è pulita l'elettricità del tuo paese? CO₂ per kWh per paese",
    d: "Un chilowattora in Norvegia porta {gridNo} g di CO₂, in Polonia {gridPl} g. Scopri quanto è pulita la rete del tuo paese e cosa significa per la tua impronta.",
    a: "Lo stesso bollitore può avere un'impronta molto diversa a seconda di dove lo colleghi. Nel {gridYear} un chilowattora di elettricità portava circa {gridNo} g di CO₂ in Norvegia, {gridFr} g in Francia e {gridPl} g in Polonia, contro circa {gridWorld} g di media mondiale (Ember via Our World in Data). Sono circa {kettle} volte tra la più pulita e la più sporca di queste. Il calcolatore si apre sul passo casa.",
    sec: [
      ["Cos'è l'intensità della rete", "L'intensità di carbonio è la CO₂ media emessa per ogni chilowattora che la rete di un paese fornisce in un anno. Idroelettrico, nucleare, eolico e solare sono bassi; il carbone è il più alto. Fissa l'impronta di tutto ciò che colleghi, di pompe di calore e auto elettriche.", "È qualcosa che da solo non puoi quasi cambiare: lo decidono il tuo fornitore e la politica nazionale."],
      ["Paese per paese", "La tabella mostra l'intensità della rete in grammi di CO₂ per kWh di vari paesi nel {gridYear}. Moltiplicala per il tuo consumo elettrico in kWh per stimare le emissioni della tua elettricità."],
    ],
    faq: [
      ["Come si misura l'intensità di carbonio dell'elettricità?", "Ember raccoglie la generazione per combustibile di ogni paese e la converte in grammi di CO₂ per kWh, come media annua."],
      ["Quali paesi hanno le reti più pulite?", "Quelli che si basano soprattutto su idroelettrico, nucleare e rinnovabili, come la Norvegia ({gridNo} g) e la Francia ({gridFr} g)."],
      ["Una tariffa verde cambia la mia impronta?", "Solo se aggiunge nuova generazione pulita. Questo sito usa la media nazionale."],
      ["Perché conta per pompe di calore e auto elettriche?", "Entrambe funzionano a elettricità, quindi le emissioni seguono la rete. Vedi le nostre pagine su pompa di calore e auto elettrica."],
      ["Ogni quanto si aggiornano i dati?", "Ogni anno, con l'anno su ogni valore e un registro pubblico delle modifiche."],
    ],
  },
  "which-country-emits-most-per-person": {
    t: "Quale paese emette più CO₂ a persona?",
    s: "Quale paese emette più CO₂ a persona? Classifica e contesto",
    d: "Il Qatar emette circa {qa} t di CO₂ a persona all'anno, l'India {in} t. Vedi i maggiori emettitori pro capite, la differenza con i totali e dove ti trovi.",
    a: "A persona guidano paesi piccoli, ricchi e produttori di combustibili fossili. Il Qatar emette circa {qa} tonnellate di CO₂ a persona all'anno, ben sopra gli Stati Uniti con {us} t e la Cina con {cn} t, mentre l'India emette {in} t. La media mondiale è circa {world} t ({co2Year}, Global Carbon Project). Le classifiche pro capite e totali differiscono molto per via della popolazione.",
    sec: [
      ["A persona, non in totale", "Cina e Stati Uniti emettono di più in totale, ma la classifica pro capite è guidata da piccole economie con grandi settori fossili e poca gente. Nessuna misura è completa; le mostriamo entrambe.", "I dati di produzione contano ciò che è emesso entro i confini; quelli da consumo sommano ciò che è incorporato nelle importazioni. Possono raccontare storie diverse."],
      ["I primi cinque e dove ti collochi", "La tabella elenca i cinque maggiori emettitori pro capite del set di dati. Apri il calcolatore per vedere come il tuo totale si confronta con loro e con il tuo paese."],
    ],
    faq: [
      ["Quale paese emette di più a persona?", "Negli ultimi dati, piccoli produttori fossili come il Qatar, con circa {qa} t, sono in testa."],
      ["Chi emette di più in totale?", "Cina e Stati Uniti, per popolazione e industria. I totali sono nella pagina di ogni paese."],
      ["Perché le classifiche pro capite e totali differiscono?", "I dati pro capite dividono per la popolazione, quindi i paesi grandi scendono e i piccoli salgono."],
      ["Includono le importazioni?", "La classifica principale è basata sulla produzione; le pagine paese mostrano anche valori da consumo quando disponibili."],
      ["Come si confronta la mia impronta?", "Usa il calcolatore per il tuo totale e leggilo rispetto alla media mondiale di {world} t."],
    ],
  },
};
