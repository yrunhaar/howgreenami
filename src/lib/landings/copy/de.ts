import type { LandingCopySet } from "./types";

export const COPY_DE: LandingCopySet = {
  "how-much-do-i-pollute": {
    t: "Wie viel CO₂ verursache ich?",
    s: "Wie viel CO₂ verursache ich? Dein Jahresausstoß in klaren Zahlen",
    d: "Beantworte vier kurze Fragen zu Essen, Reisen und Wohnen und sieh, wie viele Tonnen CO₂ du pro Jahr verursachst, neben deinem Land und der Welt. Läuft im Browser.",
    a: "Ein durchschnittlicher Mensch auf der Erde verursacht etwa {world} Tonnen CO₂ im Jahr. In den USA sind es {us} t, in Deutschland {de} t, im Vereinigten Königreich {gb} t und in Indien {in} t ({co2Year}, Global Carbon Project). Deine Zahl hängt davon ab, was du isst, wie du reist und wie dein Zuhause mit Energie versorgt wird. Beantworte unten vier kurze Fragen, um sie zu sehen.",
    sec: [
      ["Woraus sich dein Fußabdruck zusammensetzt", "In reichen Ländern sind die größten Posten meist Verkehr (Auto und Flüge), Heizung und Strom im Haushalt sowie Ernährung. Gekaufte Waren und Dienstleistungen machen den Rest aus. Der Rechner listet jede Kategorie in Tonnen CO₂e pro Jahr, größte zuerst, damit du siehst, wo sich Aufwand lohnt.", "Einiges beeinflusst du selbst, etwa was du isst oder wie viel du fährst. Anderes nicht: Eine Kilowattstunde aus dem norwegischen Netz trägt {gridNo} g CO₂, eine aus dem polnischen {gridPl} g ({gridYear}). Wir zeigen beides, damit das Ergebnis kein Urteil über dich ist."],
      ["Im Inland erzeugt oder aus dem Ausland gekauft", "Territoriale Emissionen entstehen innerhalb der Landesgrenzen. Konsumbasierte Emissionen addieren, was in Importen steckt, und ziehen Exporte ab. Die Schweiz emittiert {chT} t pro Person im Inland, aber {chC} t, wenn Importe mitgezählt werden. Beide Sichtweisen stehen unten, jeweils mit Jahr."],
    ],
    faq: [
      ["Wie viel CO₂ verursacht ein Durchschnittsmensch?", "Weltweit etwa {world} Tonnen im Jahr {co2Year}, aus fossilen Brennstoffen und Zement. Nationale Durchschnitte reichen von unter 1 t bis über 30 t pro Person."],
      ["Was zählt zu meinem Fußabdruck?", "Ernährung, Auto und öffentlicher Verkehr, Flüge, Heizung und Strom im Haushalt und das, was du kaufst. Die Seite sagt, ob eine Zahl nur CO₂ oder CO₂-Äquivalent ist."],
      ["Ist CO₂e etwas anderes als CO₂?", "Ja. CO₂e rechnet andere Treibhausgase wie Methan in die CO₂-Menge mit gleicher Erwärmungswirkung um, damit sich verschiedene Quellen addieren lassen."],
      ["Was ist für die meisten die größte Quelle?", "In vielen Ländern Verkehr oder Heizung, dicht gefolgt von Ernährung. Die Reihenfolge hängt vom Strommix deines Landes und deinen Gewohnheiten ab, deshalb ist das Ergebnis sortiert."],
      ["Wie genau ist die Schätzung?", "Sie reicht, um Lebensstile zu vergleichen und zu sehen, was zählt, ist aber kein Audit deines Haushalts. Die Methodikseite nennt jeden Faktor und seine Quelle."],
    ],
  },
  "is-my-footprint-high": {
    t: "Ist mein CO₂-Fußabdruck hoch?",
    s: "Ist mein CO₂-Fußabdruck hoch? Vergleich mit deinem Land und 1,5 °C",
    d: "Sieh, ob dein jährlicher CO₂-Ausstoß hoch oder niedrig ist, im Vergleich zu deinem Land, dem Weltdurchschnitt von {world} t und einem illustrativen 1,5-°C-Niveau von {paris} t.",
    a: "Ob ein Fußabdruck hoch ist, hängt vom Vergleich ab. Der Weltdurchschnitt liegt bei etwa {world} t CO₂ pro Person und Jahr, die USA kommen auf {us} t, und ein gleich verteiltes 1,5-°C-Niveau für 2030 liegt bei rund {paris} t (illustrativ, aus den IPCC-AR6-Pfaden abgeleitet). {below} von {total} Ländern liegen bereits darunter. Berechne deinen Wert und lies ihn an allen drei Maßstäben ab.",
    sec: [
      ["Drei Maßstäbe", "Der Durchschnitt deines Landes zeigt, wie typisch du bist. Der Weltdurchschnitt zeigt, wo du unter allen Menschen stehst. Das 1,5-°C-Niveau zeigt, wie weit ein Lebensstil von einem fairen Anteil an einem begrenzten Budget entfernt ist. Keiner ist eine Bestehensgrenze; jeder beantwortet eine andere Frage.", "Ein Fußabdruck weit über dem Landesschnitt geht meist auf wenige große Posten zurück: Langstreckenflüge, ein großes Haus mit fossiler Heizung oder viel Autofahren."],
      ["Wer am meisten ausstößt", "Emissionen sind sehr ungleich verteilt. Der IPCC berichtet, dass die 10 % der Haushalte mit den höchsten Pro-Kopf-Emissionen 34–45 % der konsumbasierten Haushaltsemissionen verursachen, die untere Hälfte 13–15 %. Die Tabelle stellt typische Werte nebeneinander."],
    ],
    faq: [
      ["Was ist ein guter CO₂-Fußabdruck?", "Eine einzige Bestehensgrenze gibt es nicht. Üblicher Bezug ist das 1,5-°C-Niveau von etwa {paris} t im Jahr, mit dem Weltdurchschnitt von {world} t als Zwischenmarke."],
      ["Sind 10 Tonnen im Jahr viel?", "Es ist mehr als das Doppelte des Weltdurchschnitts von {world} t und mehr als in Deutschland ({de} t), aber weniger als die {us} t der USA."],
      ["Was ist das 1,5-°C-Niveau auf dieser Seite?", "Ein illustrativer Gleichverteilungswert von {paris} t CO₂ pro Person für 2030, abgeleitet aus IPCC-AR6-Pfaden. Er ist ein Bezugswert, kein rechtliches Ziel."],
      ["Bin ich ein hoher Emittent?", "Liegt dein Ergebnis über dem Landesschnitt, erklären meist wenige Kategorien den Unterschied. Die Aufschlüsselung zeigt sie, größte zuerst."],
      ["Warum ist der Durchschnitt meines Landes hoch?", "Fossiler Strom, Heizung, große Fahrzeuge und Schwerindustrie treiben ihn. Territoriale und konsumbasierte Zahlen können stark abweichen, deshalb zeigen wir beide."],
    ],
  },
  "lifestyle-check": {
    t: "Wie grün ist mein Lebensstil? Der 2-Minuten-Check",
    s: "Wie grün ist mein Lebensstil? CO₂-Test in 2 Minuten",
    d: "Ein kurzer Lebensstil-Check in vier Schritten: Ernährung, Reisen, Zuhause und Konsum. Sieh deinen CO₂-Jahresausstoß und welche Gewohnheit ihn am stärksten bewegt. Nichts wird gespeichert oder gesendet.",
    a: "Vier Schritte, etwa zwei Minuten: was du isst, wie du reist, wie dein Zuhause mit Energie versorgt wird und wie viel du kaufst. Die Vorgaben entsprechen einem typischen Lebensstil im gewählten Land, du kannst also überspringen, was du nicht weißt. Du erhältst eine Zahl in Tonnen CO₂e pro Jahr, gegenübergestellt dem Weltdurchschnitt von {world} t.",
    sec: [
      ["Was jede Frage bewegt", "Allein die Ernährung reicht in unseren Faktoren von {vegan} t im Jahr bei veganer Kost bis {heavy} t bei viel Fleisch. Verkehr kann mit Auto und Flügen mehrere Tonnen beitragen. Die Haushaltsenergie hängt von Heizstoff und Stromnetz ab. Konsum deckt alles übrige ab.", "Weil sich die Vorgaben je Land unterscheiden, ergeben dieselben Antworten in Deutschland und Indien verschiedene Summen."],
      ["Quiz oder Rechner?", "Ein Rechner im Gewand eines kurzen Quiz. Jede Antwort wird mit einem veröffentlichten Emissionsfaktor multipliziert, die Faktoren stehen auf der Methodikseite. Deine Antworten bleiben im Browser: kein Konto, nichts zu speichern."],
    ],
    faq: [
      ["Ist das ein Quiz oder ein Rechner?", "Ein Rechner mit Quiz-Ablauf. Jede Antwort entspricht einem dokumentierten Emissionsfaktor, das Ergebnis ist also nachvollziehbar und keine Note."],
      ["Warum diese vier Fragen?", "Ernährung, Reisen, Zuhause und Konsum decken den Großteil eines typischen Haushaltsfußabdrucks ab und lassen sich ohne Belege beantworten."],
      ["Wie verhalten sich Ernährung und Fliegen?", "Der Wechsel von viel Fleisch zu vegan spart etwa {dietGap} t im Jahr. Ein Langstreckenflug von rund 9.000 km verursacht etwa {flightLong} t."],
      ["Kann ich Ergebnisse speichern?", "Nein. Nichts wird gespeichert oder gesendet. Du kannst einen Teilen-Link kopieren, der deine Antworten in der Adresse selbst trägt."],
      ["Sind die Emissionen meines Arbeitgebers enthalten?", "Nein. Es geht um privaten Konsum, nicht um deinen Arbeitsplatz, außer eigene Ausgaben, die in der Konsumkategorie zählen."],
    ],
  },
  "how-to-reduce-my-carbon-footprint": {
    t: "Wie kann ich meinen CO₂-Fußabdruck senken?",
    s: "CO₂-Fußabdruck senken: Was wirklich etwas bewegt",
    d: "Starte mit deiner eigenen Schätzung und sieh, welche Änderungen am meisten bringen: Essen, Auto, Flüge, Heizung, Strom. Belegte Faktoren, keine Schuldnote.",
    a: "Einen Fußabdruck zu senken beginnt damit, zu wissen, welcher Teil groß ist. Dieser Rechner öffnet beim Schritt Verkehr mit bereits verringerter Jahresfahrleistung, damit du die Wirkung einer Änderung sofort siehst und dann Ernährung, Flüge und Zuhause anpasst. Die meisten Haushalte stellen fest, dass zwei oder drei Posten den Großteil ausmachen.",
    sec: [
      ["Erst die großen Hebel", "In vielen Ländern sind die größten Einzelposten Langstreckenflüge, ein Benzin-Auto (etwa {car} t im Jahr bei 12.000 km) und Gasheizung ({gas} t im Jahr bei 12.000 kWh). Auch die Ernährung zählt: {medium} t bei durchschnittlichem Fleischkonsum gegenüber {vegan} t vegan. Kleine Änderungen anderswo erreichen selten eine Änderung hier.", "Manche Hebel liegen außerhalb des Haushalts. Ein sauberes Netz senkt jede Kilowattstunde: {gridFr} g CO₂ in Frankreich gegenüber {gridPl} g in Polen ({gridYear})."],
      ["Ändere, was du kannst, wisse, was nicht", "Heizung und Verkehr zu elektrifizieren hilft am meisten, wo das Netz sauber ist. Dämmung und weniger Langstreckenflüge helfen überall. Der IPCC hält fest, dass die Entscheidungen dieses Jahrzehnts tausende Jahre wirken; deshalb geht es hier um Aufwand, der sich lohnt, nicht um Perfektion."],
    ],
    faq: [
      ["Was senkt den CO₂-Fußabdruck am meisten?", "Meist weniger Langstreckenflüge, der Abschied vom Benziner, der Ersatz fossiler Heizung und weniger Fleisch. Die Rangfolge im Ergebnis zeigt, was für dich zutrifft."],
      ["Hilft veganes Essen viel?", "Es senkt den Ernährungsposten in unseren Faktoren von {medium} t auf {vegan} t im Jahr: ein echter Beitrag, einer von mehreren Hebeln."],
      ["Ist ein Elektroauto immer besser?", "Über die Lebensdauer fast immer, doch der Gewinn hängt vom Netz ab: etwa {evNo} t im Jahr in Norwegen gegenüber {evPl} t in Polen bei 12.000 km."],
      ["Zählen CO₂-Kompensationen?", "Diese Seite zieht keine Kompensationen ab und empfiehlt sie nicht. Wir zeigen die Emissionen, die du verursachst."],
      ["Kann eine Person etwas bewirken?", "Individuelle Änderungen sind real, aber durch Netze, Verkehr und Wohnen begrenzt. Die Größe jedes Hebels zu kennen, lenkt den Aufwand an die richtige Stelle."],
    ],
  },
  "does-going-vegan-reduce-carbon-footprint": {
    t: "Senkt vegane Ernährung den CO₂-Fußabdruck?",
    s: "Senkt vegane Ernährung den CO₂-Fußabdruck? Was die Daten sagen",
    d: "Vegane Kost kommt in unseren Faktoren auf etwa {vegan} t CO₂e im Jahr, gegenüber {medium} t bei durchschnittlichem Fleischkonsum. Probiere es im Rechner aus.",
    a: "Ja, und zwar deutlich. In unseren Faktoren verursacht das Essen etwa {vegan} Tonnen CO₂e im Jahr bei veganer Kost, {medium} t bei mittlerem Fleischkonsum und {heavy} t bei viel Fleisch. Der Rechner öffnet beim Schritt Ernährung mit vegan voreingestellt, damit du ihn mit deiner Gesamtsumme vergleichst.",
    sec: [
      ["Was die Zahlen sagen", "Ernährungsfußabdrücke stammen aus Lebenszyklusstudien dazu, wie Lebensmittel angebaut, verarbeitet und transportiert werden. Fleisch von Wiederkäuern und Milchprodukte emittieren pro Kilogramm am meisten, Erbsen oder Nüsse oft ein Vielfaches weniger. Der Wechsel von viel Fleisch zu vegan spart etwa {dietGap} Tonnen im Jahr.", "Für einen typischen Menschen ist die Einsparung spürbar, aber nur ein Hebel unter mehreren. Von mittlerem Fleischkonsum zu vegan spart etwa {dietGapMed} t, nahe den {car} t, die ein Benziner auf 12.000 km ausstößt."],
      ["Wo die Einsparung am größten ist", "Der größte Teil des Nutzens kommt vom Verzicht auf Rind und Lamm. Eine vegetarische oder fleischärmere Ernährung holt einen großen Teil des Gewinns. Die Tabelle zeigt Länderunterschiede, denn der Rest deines Fußabdrucks bestimmt, wie stark eine Ernährungsänderung ins Gewicht fällt."],
    ],
    faq: [
      ["Wie viel CO₂ spart vegane Ernährung?", "In unseren Faktoren etwa {dietGapMed} t CO₂e im Jahr gegenüber mittlerem Fleischkonsum ({medium} t gegenüber {vegan} t) und etwa {dietGap} t gegenüber viel Fleisch."],
      ["Ist vegetarisch fast genauso gut?", "Fast: Ein Großteil der Einsparung kommt von Rind, Lamm und anderen Lebensmitteln mit hoher Wirkung, eine vegetarische Kost holt also viel vom veganen Gewinn."],
      ["Welche Lebensmittel zählen am meisten?", "Zuerst Rind und Lamm, dann Käse und andere Milchprodukte, dann Schwein und Geflügel. Pflanzliche Lebensmittel liegen pro Kilogramm weit darunter."],
      ["Spielt die Herkunft eine Rolle?", "Weniger als die Art des Lebensmittels. Transport ist meist ein kleiner Teil, deshalb zählt, was du isst, meist mehr als ob es regional ist."],
      ["Sind die Zahlen exakt?", "Es sind Durchschnittswerte aus veröffentlichter Lebenszyklusforschung. Reale Werte schwanken nach Hof, Region und Saison; Quellen stehen in der Methodik."],
    ],
  },
  "heat-pump-vs-gas-boiler": {
    t: "Wärmepumpe oder Gasheizung: Was emittiert weniger CO₂?",
    s: "Wärmepumpe vs. Gasheizung CO₂: Wie viel spart der Wechsel?",
    d: "Eine Wärmepumpe emittiert in den meisten Netzen deutlich weniger CO₂ als eine Gasheizung. Zahlen für 12.000 kWh Wärme nach Landesnetz, zum Ausprobieren im Rechner.",
    a: "In sauberen und gemischten Netzen emittiert eine Wärmepumpe weit weniger als eine Gasheizung; in den kohlelastigsten Netzen liegen beide nah beieinander. Bei 12.000 kWh Wärme im Jahr emittiert Gas etwa {gas} t CO₂. Eine Wärmepumpe mit Leistungszahl 3 kommt im norwegischen Netz ({gridNo} g pro kWh) auf etwa {hpNo} t, im polnischen ({gridPl} g) auf etwa {hpPl} t. Der Rechner öffnet beim Schritt Zuhause mit elektrischer Wärmepumpe.",
    sec: [
      ["Warum das Netz entscheidet", "Eine Wärmepumpe bewegt Wärme, statt Brennstoff zu verbrennen, und liefert etwa drei Einheiten Wärme je Einheit Strom. Ihre Emissionen betragen daher ein Drittel der Netzintensität je Wärmeeinheit. Eine Gasheizung emittiert überall gleich viel.", "Der Vorteil ist in sauberen Netzen am größten und verschwindet in den kohlelastigsten. Wenn Netze dekarbonisieren, wird jede installierte Wärmepumpe ohne weiteres Zutun sauberer, eine Gasheizung nie."],
      ["Netzintensität nach Land", "Die Stromemissionen {gridYear} schwanken stark. Die Tabelle zeigt Gramm CO₂ pro Kilowattstunde für mehrere Länder, die du mit deinem Wärmebedarf verrechnen kannst."],
    ],
    faq: [
      ["Schlägt eine Wärmepumpe immer die Gasheizung?", "Nein. Mit Leistungszahl 3 emittiert sie in sauberen und gemischten Netzen weit weniger, in den kohlelastigsten liegen beide etwa gleichauf."],
      ["Was ist die Leistungszahl?", "Die gelieferten Wärmeeinheiten je Einheit Strom. Wir nehmen 3 an, plausibel für mildes Klima; in kalten Regionen oder bei schlechter Installation ist sie niedriger."],
      ["Spielt Dämmung noch eine Rolle?", "Ja. Eine Wärmepumpe in einem gut gedämmten Haus braucht weniger Strom, sodass Kosten und Emissionen sinken."],
      ["Wie viel spart der Wechsel im Jahr?", "Bei 12.000 kWh Wärme: von etwa {gas} t mit Gas auf {hpNo} t im norwegischen Netz, aber {hpPl} t im polnischen."],
      ["Und Ölheizungen?", "Öl emittiert pro kWh mehr als Gas, die Einsparung beim Wechsel ist also größer. Siehe die Heizungsseite."],
    ],
  },
  "is-an-electric-car-greener": {
    t: "Ist ein Elektroauto grüner als ein Benziner?",
    s: "Ist ein Elektroauto grüner als ein Benziner? Es hängt vom Netz ab",
    d: "Vergleiche 12.000 km im Elektroauto und im Benziner nach Landesnetz. Bei sauberem Netz ist der Abstand riesig, bei kohlelastigem schrumpft er.",
    a: "Beim Strom, den es beim Fahren nutzt, ist ein Elektroauto in den meisten Netzen sauberer, doch der Abstand hängt vom Netz ab. 12.000 km im Benziner verursachen etwa {car} t CO₂. Ein Elektroauto kommt im norwegischen Netz ({gridNo} g pro kWh) auf etwa {evNo} t, im polnischen ({gridPl} g) auf {evPl} t. Der Rechner öffnet beim Schritt Verkehr mit Elektroauto.",
    sec: [
      ["Was der Vergleich umfasst", "Wir vergleichen die Auspuffemissionen eines Benziners mit den Netzemissionen des Stroms eines Elektroautos bei etwa 0,18 kWh pro Kilometer. Die Herstellung samt Batterie verursacht beim Elektroauto mehr, und der Ausgleich kommt in sauberen Netzen früher.", "Über ein typisches Autoleben liegt das Elektroauto in den meisten Ländern vorn, und der Vorsprung wächst, wenn das Netz sauberer wird."],
      ["Dasselbe Auto in verschiedenen Netzen", "Die Tabelle zeigt die Netzintensität mehrerer Länder. Multipliziere sie mit 0,18 kWh pro Kilometer für Gramm CO₂ pro Kilometer und vergleiche mit einem Benziner."],
    ],
    faq: [
      ["Ist ein Elektroauto in jedem Land sauberer?", "In den meisten Netzen, und in sauberen mit großem Abstand. In den wenigen kohlelastigsten verschwindet der Fahrvorteil; die Tabelle zeigt die Spanne."],
      ["Und die Batterieherstellung?", "Sie verursacht anfangs Emissionen, die die Fahrersparnis mit der Zeit ausgleicht. Diese Seite vergleicht Fahremissionen; die Methodik erklärt die Grenzen."],
      ["Spielt die Ladezeit eine Rolle?", "Etwas, in Netzen mit starken Solar- oder Windschwankungen, wir nutzen aber die jährliche Durchschnittsintensität."],
      ["Wie groß ist die Ersparnis in meinem Land?", "Wähle dein Land im Rechner. Dein Ergebnis zeigt den Verkehrsanteil davor und danach."],
      ["Sind Hybride ein Mittelweg?", "Ja. Hybride und Plug-in-Hybride liegen in unseren Faktoren zwischen Benziner und Elektro."],
    ],
  },
  "how-much-co2-does-a-flight-emit": {
    t: "Wie viel CO₂ verursacht ein Flug?",
    s: "Wie viel CO₂ verursacht ein Flug pro Passagier? Kurz-, Mittel-, Langstrecke",
    d: "Ein Langstreckenflug kann mehr CO₂ verursachen als Monate Heizen oder Fahren. Zahlen pro Passagier für Kurz-, Mittel- und Langstrecke, mit deinen Flügen im Rechner.",
    a: "Pro Passagier verursacht ein Langstreckenflug von etwa 9.000 km in unseren Faktoren rund {flightLong} Tonnen CO₂, nach den Umrechnungsfaktoren der britischen Regierung (DESNZ). Kurz- und Mittelstreckenflüge verursachen insgesamt weniger. Der Rechner öffnet beim Schritt Reisen mit je einem kurzen, mittleren und langen Flug, damit du ihren Anteil an deiner Jahressumme siehst.",
    sec: [
      ["Pro Kilometer und pro Reise", "Die Faktoren unterscheiden sich nach Distanz. Ein typischer Kurzstreckenflug von etwa 750 km kommt auf rund {flightShort} t pro Passagier, ein mittlerer von etwa 2.500 km auf {flightMed} t und ein langer von etwa 9.000 km auf {flightLong} t. Klasse und Auslastung verändern den zugerechneten Anteil.", "Wenige Flüge im Jahr können also ein Auto oder die Heizung aufwiegen und stehen deshalb im persönlichen Fußabdruck oft weit oben."],
      ["Flüge neben allem anderen", "Die Tabelle stellt typische Länderfußabdrücke nebeneinander, damit du siehst, wie ein Flug von etwa {flightLong} t zu einem Jahr durchschnittlicher Emissionen anderswo steht."],
    ],
    faq: [
      ["Wie viel CO₂ verursacht ein Flug?", "Etwa {flightLong} t pro Passagier bei einem Langstreckenflug von rund 9.000 km, {flightMed} t bei 2.500 km und {flightShort} t bei 750 km, nach DESNZ-Faktoren."],
      ["Ist Fliegen schlimmer als Autofahren?", "Das hängt von Distanz, Auslastung und Auto ab. Unser Ratgeber vergleicht beides im Detail."],
      ["Zählen Kondensstreifen und andere Effekte?", "Die Faktoren geben an, was sie enthalten; die Methodikseite nennt die genaue Abgrenzung."],
      ["Ändert die Sitzklasse etwas?", "Ja. Premiumkabinen brauchen mehr Platz, daher wird ihnen ein größerer Anteil der Flugemissionen zugerechnet."],
      ["Wie senke ich Flugemissionen?", "Weniger weit und seltener fliegen, auf kurzen Strecken die Bahn nehmen und Reisen bündeln. Kompensationen zählen hier nicht."],
    ],
  },
  "how-clean-is-my-electricity": {
    t: "Wie sauber ist mein Strom?",
    s: "Wie sauber ist der Strom in deinem Land? CO₂ pro kWh nach Land",
    d: "Eine Kilowattstunde trägt in Norwegen {gridNo} g CO₂, in Polen {gridPl} g. Sieh, wie sauber das Netz deines Landes ist und was das für deinen Fußabdruck bedeutet.",
    a: "Derselbe Wasserkocher kann je nach Steckdose einen ganz anderen Fußabdruck haben. {gridYear} trug eine Kilowattstunde Strom in Norwegen etwa {gridNo} g CO₂, in Frankreich {gridFr} g und in Polen {gridPl} g, bei einem Weltdurchschnitt von etwa {gridWorld} g (Ember über Our World in Data). Das ist etwa das {kettle}-Fache zwischen sauberstem und schmutzigstem davon. Der Rechner öffnet beim Schritt Zuhause.",
    sec: [
      ["Was Netzintensität bedeutet", "Die Kohlenstoffintensität ist das durchschnittlich ausgestoßene CO₂ je Kilowattstunde, die das Netz eines Landes in einem Jahr liefert. Wasser, Kernkraft, Wind und Sonne sind niedrig, Kohle am höchsten. Sie bestimmt den Fußabdruck von allem, was du anschließt, auch von Wärmepumpen und Elektroautos.", "Du kannst sie allein kaum ändern: Anbieter und nationale Politik entscheiden."],
      ["Land für Land", "Die Tabelle nennt die Netzintensität in Gramm CO₂ pro kWh mehrerer Länder für {gridYear}. Multipliziere sie mit deinem Stromverbrauch in kWh, um die Emissionen deines Stroms zu schätzen."],
    ],
    faq: [
      ["Wie wird die Kohlenstoffintensität von Strom gemessen?", "Ember sammelt die Erzeugung nach Brennstoff je Land und rechnet sie als Jahresdurchschnitt in Gramm CO₂ pro kWh um."],
      ["Welche Länder haben die saubersten Netze?", "Jene mit überwiegend Wasserkraft, Kernenergie und Erneuerbaren, etwa Norwegen ({gridNo} g) und Frankreich ({gridFr} g)."],
      ["Ändert ein Ökostromtarif meinen Fußabdruck?", "Nur, wenn er neue saubere Erzeugung schafft. Diese Seite nutzt den nationalen Durchschnitt."],
      ["Warum ist das für Wärmepumpen und E-Autos wichtig?", "Beide laufen mit Strom, ihre Emissionen folgen also dem Netz. Siehe unsere Seiten zu Wärmepumpe und Elektroauto."],
      ["Wie oft werden die Daten aktualisiert?", "Jährlich, mit dem Jahr an jeder Zahl und einem öffentlichen Änderungsprotokoll."],
    ],
  },
  "which-country-emits-most-per-person": {
    t: "Welches Land emittiert pro Kopf am meisten CO₂?",
    s: "Welches Land emittiert pro Kopf am meisten CO₂? Rangfolge und Kontext",
    d: "Katar emittiert etwa {qa} t CO₂ pro Person und Jahr, Indien {in} t. Die größten Pro-Kopf-Emittenten, der Unterschied zu Gesamtwerten und wo du stehst.",
    a: "Pro Kopf führen kleine, reiche Länder mit fossiler Förderung. Katar emittiert etwa {qa} Tonnen CO₂ pro Person und Jahr, weit mehr als die USA mit {us} t und China mit {cn} t, während Indien {in} t emittiert. Der Weltdurchschnitt liegt bei etwa {world} t ({co2Year}, Global Carbon Project). Pro-Kopf- und Gesamtranglisten unterscheiden sich stark wegen der Bevölkerung.",
    sec: [
      ["Pro Kopf, nicht insgesamt", "China und die USA emittieren insgesamt am meisten, doch die Pro-Kopf-Liste führen kleine Volkswirtschaften mit großem fossilem Sektor und wenigen Menschen an. Keine Messgröße ist vollständig; wir zeigen beide.", "Produktionsbasierte Zahlen zählen, was innerhalb der Grenzen ausgestoßen wird; konsumbasierte addieren, was in Importen steckt. Sie können verschiedene Geschichten erzählen."],
      ["Die fünf Ersten und wo du stehst", "Die Tabelle nennt die fünf größten Pro-Kopf-Emittenten im Datensatz. Öffne den Rechner, um deine Summe mit ihnen und mit deinem Land zu vergleichen."],
    ],
    faq: [
      ["Welches Land emittiert pro Kopf am meisten?", "In den neuesten Daten führen kleine fossile Produzenten wie Katar mit etwa {qa} t."],
      ["Wer emittiert insgesamt am meisten?", "China und die USA, wegen Bevölkerung und Industrie. Gesamtwerte stehen auf jeder Länderseite."],
      ["Warum unterscheiden sich Pro-Kopf- und Gesamtranglisten?", "Pro-Kopf-Zahlen teilen durch die Bevölkerung, große Länder sinken, kleine steigen."],
      ["Sind Importe enthalten?", "Die Hauptrangliste ist produktionsbasiert; Länderseiten zeigen, wo verfügbar, auch konsumbasierte Werte."],
      ["Wie schneidet mein Fußabdruck ab?", "Nutze den Rechner für deine Summe und lies sie am Weltdurchschnitt von {world} t ab."],
    ],
  },
};
