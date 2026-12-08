import type { LandingCopySet } from "./types";

export const COPY_ES: LandingCopySet = {
  "how-much-do-i-pollute": {
    t: "¿Cuánto contamino?",
    s: "¿Cuánto contamino? Tu CO₂ anual en cifras claras",
    d: "Responde cuatro preguntas sobre comida, viajes y hogar y descubre cuántas toneladas de CO₂ causas al año, junto a tu país y el mundo. Se calcula en tu navegador.",
    a: "Una persona media en el mundo es responsable de unas {world} toneladas de CO₂ al año. En Estados Unidos son {us} t, en Alemania {de} t, en el Reino Unido {gb} t y en India {in} t ({co2Year}, Global Carbon Project). Tu cifra depende de lo que comes, cómo viajas y cómo se alimenta tu casa. Responde cuatro preguntas breves para verla.",
    sec: [
      ["De qué se compone tu huella", "En la mayoría de los países ricos, lo más grande suele ser el transporte (coche y vuelos), la calefacción y la electricidad del hogar, y la comida. Lo que compras añade el resto. La calculadora ordena cada categoría en toneladas de CO₂e al año, de mayor a menor, para ver dónde compensa el esfuerzo.", "Una parte depende de ti, como lo que comes o cuánto conduces. Otra no: un kilovatio hora de la red de Noruega lleva {gridNo} g de CO₂; uno de la de Polonia, {gridPl} g ({gridYear}). Mostramos ambas cosas, para que el resultado no sea un veredicto sobre ti."],
      ["Producido en casa o comprado fuera", "Las emisiones territoriales se emiten dentro de las fronteras de un país. Las basadas en el consumo suman lo incorporado en las importaciones y restan lo exportado. Suiza emite {chT} t por persona en casa, pero {chC} t al contar las importaciones. Abajo ves ambas visiones, cada una con su año."],
    ],
    faq: [
      ["¿Cuánto CO₂ emite una persona media?", "Unas {world} toneladas al año en el mundo en {co2Year}, por combustibles fósiles y cemento. Las medias nacionales van de menos de 1 t a más de 30 t por persona."],
      ["¿Qué cuenta en mi huella?", "Alimentación, coche y transporte público, vuelos, calefacción y electricidad del hogar y lo que compras. La página indica si una cifra es solo CO₂ o CO₂ equivalente."],
      ["¿CO₂e es distinto de CO₂?", "Sí. El CO₂e convierte otros gases de efecto invernadero, como el metano, en la cantidad de CO₂ con el mismo efecto de calentamiento, para poder sumarlos."],
      ["¿Cuál es la mayor fuente para la mayoría?", "En muchos países, el transporte o la calefacción, con la comida muy cerca. El orden depende de la electricidad de tu país y de tus hábitos, por eso el resultado va ordenado."],
      ["¿Qué precisión tiene la estimación?", "Sirve para comparar estilos de vida y ver qué pesa más, no es una auditoría de tu hogar. La página de metodología lista cada factor y su fuente."],
    ],
  },
  "is-my-footprint-high": {
    t: "¿Es alta mi huella de carbono?",
    s: "¿Es alta mi huella de carbono? Compárala con tu país y con 1,5 °C",
    d: "Comprueba si tu CO₂ anual es alto o bajo frente a tu país, la media mundial de {world} t y un nivel ilustrativo compatible con 1,5 °C de {paris} t.",
    a: "Que una huella sea alta depende de con qué se compare. La media mundial es de unas {world} t de CO₂ por persona al año, Estados Unidos promedia {us} t y un reparto igualitario compatible con 1,5 °C para 2030 ronda las {paris} t (ilustrativo, derivado de las trayectorias del IPCC AR6). {below} de {total} países ya promedian menos que ese nivel. Calcula la tuya y léela frente a las tres referencias.",
    sec: [
      ["Tres varas de medir", "El promedio de tu país indica cuán típico eres. La media mundial muestra dónde estás entre todos los habitantes. El nivel compatible con 1,5 °C muestra cuánto se aleja un estilo de vida de una parte justa de un presupuesto limitado. Ninguna es un aprobado: cada una responde a otra pregunta.", "Una huella muy por encima de la media de tu país suele deberse a pocas partidas grandes: vuelos de larga distancia, una vivienda grande con calefacción fósil o mucho coche."],
      ["Quién emite más", "Las emisiones se reparten de forma muy desigual. El IPCC indica que el 10 % de hogares con más emisiones aporta entre el 34 y el 45 % de las emisiones del consumo de los hogares, y la mitad inferior entre el 13 y el 15 %. La tabla compara valores típicos."],
    ],
    faq: [
      ["¿Qué es una buena huella de carbono?", "No hay un aprobado único. Lo habitual es tomar como referencia el nivel de unas {paris} t al año compatible con 1,5 °C, con la media mundial de {world} t como punto intermedio."],
      ["¿Son altas 10 toneladas al año?", "Es más del doble de la media mundial de {world} t y más que Alemania ({de} t), pero menos que las {us} t de Estados Unidos."],
      ["¿Qué es el nivel de 1,5 °C en este sitio?", "Una cifra ilustrativa de reparto igualitario de {paris} t de CO₂ por persona en 2030, derivada de las trayectorias del IPCC AR6. Es una referencia, no un objetivo legal."],
      ["¿Soy un gran emisor?", "Si tu resultado supera la media de tu país, unas pocas categorías suelen explicarlo. El desglose muestra cuáles, de mayor a menor."],
      ["¿Por qué es alta la media de mi país?", "La electricidad fósil, la calefacción, los vehículos grandes y la industria pesada la elevan. Las cifras territoriales y de consumo pueden diferir mucho, por eso mostramos ambas."],
    ],
  },
  "lifestyle-check": {
    t: "¿Qué tan verde es mi estilo de vida? Prueba de 2 minutos",
    s: "¿Qué tan verde es mi estilo de vida? Prueba de huella en 2 minutos",
    d: "Una prueba rápida en cuatro pasos: comida, viajes, hogar y compras. Verás tu CO₂ anual y qué hábito pesa más. No se guarda ni se envía nada.",
    a: "Cuatro pasos, unos dos minutos: lo que comes, cómo viajas, cómo se alimenta tu hogar y cuánto compras. Los valores por defecto reflejan un estilo de vida típico del país que elijas, así que puedes saltar lo que no sepas. Obtienes una cifra en toneladas de CO₂e al año, frente a la media mundial de {world} t.",
    sec: [
      ["Qué mueve cada pregunta", "Solo la dieta va de {vegan} t al año en una persona vegana a {heavy} t en una que come mucha carne, según nuestros factores. El transporte puede sumar varias toneladas con coche y vuelos. La energía del hogar depende del combustible de calefacción y de la red. Las compras cubren todo lo demás.", "Como los valores por defecto cambian según el país, las mismas respuestas dan totales distintos en Alemania y en India."],
      ["¿Test o calculadora?", "Es una calculadora con forma de test breve. Cada respuesta se multiplica por un factor de emisión publicado y los factores están en la página de metodología. Tus respuestas se quedan en tu navegador: sin cuenta y sin nada que guardar."],
    ],
    faq: [
      ["¿Es un test o una calculadora?", "Una calculadora con formato de test. Cada respuesta corresponde a un factor de emisión documentado, así que el resultado es reproducible, no una nota."],
      ["¿Por qué estas cuatro preguntas?", "Comida, viajes, hogar y consumo cubren la mayor parte de la huella de un hogar típico y se responden sin facturas."],
      ["¿Cómo se comparan dieta y vuelos?", "Pasar de mucha carne a vegano ahorra unas {dietGap} t al año. Un vuelo de larga distancia de unos 9.000 km emite unas {flightLong} t."],
      ["¿Puedo guardar mis resultados?", "No. No se guarda ni se envía nada. Puedes copiar un enlace para compartir, que lleva tus respuestas en la propia dirección."],
      ["¿Incluye las emisiones de mi empleador?", "No. Cubre el consumo personal, no tu lugar de trabajo, salvo el gasto propio que cuenta en la categoría de compras."],
    ],
  },
  "how-to-reduce-my-carbon-footprint": {
    t: "Cómo reducir mi huella de carbono",
    s: "Cómo reducir mi huella de carbono: qué mueve de verdad la cifra",
    d: "Parte de tu propia estimación y mira qué cambios recortan más: comida, coche, vuelos, calefacción, electricidad. Factores con fuente, sin nota de culpa.",
    a: "Reducir una huella empieza por saber qué parte es grande. Esta calculadora se abre en el paso de transporte con una distancia anual de conducción menor ya aplicada, para que veas el efecto de un cambio al instante y luego ajustes dieta, vuelos y hogar. La mayoría de los hogares ve que dos o tres partidas explican casi todo el total.",
    sec: [
      ["Primero las palancas grandes", "En muchos países las partidas más grandes son los vuelos de larga distancia, un coche de gasolina (unas {car} t al año con 12.000 km) y la calefacción de gas ({gas} t al año con 12.000 kWh). La dieta también cuenta: {medium} t para una persona con dieta media en carne frente a {vegan} t vegana. Pequeños cambios en otros sitios rara vez igualan uno de estos.", "Algunas palancas quedan fuera del hogar. Una red limpia recorta cada kilovatio hora: {gridFr} g de CO₂ en Francia frente a {gridPl} g en Polonia ({gridYear})."],
      ["Cambia lo que puedas, conoce lo que no", "Electrificar calefacción y transporte ayuda más donde la red es limpia. Aislar y volar menos ayudan en todas partes. El IPCC señala que las decisiones de esta década tendrán efectos durante miles de años; por eso aquí se trata de esfuerzo que compensa, no de perfección."],
    ],
    faq: [
      ["¿Qué reduce más la huella de carbono?", "Normalmente volar menos en largas distancias, dejar el coche de gasolina, sustituir la calefacción fósil y comer menos carne. El orden de tu resultado muestra qué te toca a ti."],
      ["¿Ayuda mucho hacerse vegano?", "Baja la partida de dieta de {medium} t a {vegan} t al año en nuestros factores: un recorte real y una palanca entre varias."],
      ["¿Es siempre mejor un coche eléctrico?", "Casi siempre a lo largo de su vida, pero la ganancia depende de la red: unas {evNo} t al año en Noruega frente a {evPl} t en Polonia con 12.000 km."],
      ["¿Cuentan las compensaciones de carbono?", "Este sitio no resta compensaciones ni las recomienda. Mostramos las emisiones que causas."],
      ["¿Puede una persona marcar la diferencia?", "Los cambios individuales son reales pero están limitados por redes, transporte y vivienda. Conocer el tamaño de cada palanca ayuda a dirigir el esfuerzo."],
    ],
  },
  "does-going-vegan-reduce-carbon-footprint": {
    t: "¿Reduce tu huella de carbono hacerte vegano?",
    s: "¿Hacerse vegano reduce la huella de carbono? Lo que dicen los datos",
    d: "Una dieta vegana suma unas {vegan} t de CO₂e al año frente a {medium} t de una persona con dieta media en carne, según nuestros factores. Pruébalo en la calculadora.",
    a: "Sí, y de forma clara. En nuestros factores, la comida emite unas {vegan} toneladas de CO₂e al año con dieta vegana, {medium} t con dieta media en carne y {heavy} t con dieta rica en carne. La calculadora se abre en el paso de dieta con la opción vegana para que lo compares con tu total.",
    sec: [
      ["Qué dicen los números", "Las huellas de la dieta proceden de estudios de ciclo de vida de cómo se cultiva, procesa y transporta la comida. La carne de rumiantes y los lácteos emiten más por kilo; los guisantes o los frutos secos, muchas veces menos. Pasar de mucha carne a vegano ahorra unas {dietGap} toneladas al año.", "Para una persona típica el ahorro es importante, pero es una palanca entre varias. De dieta media en carne a vegana ahorra unas {dietGapMed} t, cerca de las {car} t que emite un coche de gasolina en 12.000 km."],
      ["Dónde está el mayor ahorro", "Gran parte del beneficio viene de reducir antes la carne de vacuno y cordero. Una dieta vegetariana o con menos carne capta buena parte de la ganancia. La tabla muestra cómo varían los totales por país, porque el resto de tu huella fija cuánto pesa un cambio de dieta."],
    ],
    faq: [
      ["¿Cuánto CO₂ ahorra una dieta vegana?", "Unas {dietGapMed} t de CO₂e al año frente a una dieta media en carne ({medium} t frente a {vegan} t) en nuestros factores, y unas {dietGap} t frente a una rica en carne."],
      ["¿Ser vegetariano es casi igual?", "Casi: gran parte del ahorro viene del vacuno, el cordero y otros alimentos de alto impacto, así que una dieta vegetariana capta buena parte de la mejora."],
      ["¿Qué alimentos pesan más?", "Primero vacuno y cordero, luego queso y otros lácteos, después cerdo y aves. Los vegetales emiten mucho menos por kilo."],
      ["¿Importa de dónde viene la comida?", "Menos que lo que es. El transporte suele ser una parte pequeña de la huella de un alimento, así que qué comes pesa más que si es local."],
      ["¿Son cifras exactas?", "Son promedios de investigación publicada de ciclo de vida. Las huellas reales varían por granja, región y temporada; mira las fuentes en la metodología."],
    ],
  },
  "heat-pump-vs-gas-boiler": {
    t: "Bomba de calor o caldera de gas: ¿cuál emite menos CO₂?",
    s: "Bomba de calor frente a caldera de gas: ¿cuánto CO₂ se ahorra?",
    d: "Una bomba de calor emite mucho menos CO₂ que una caldera de gas en la mayoría de las redes. Mira las cifras para 12.000 kWh de calor, por red nacional, y pruébalo.",
    a: "En redes limpias y mixtas, una bomba de calor emite mucho menos que una caldera de gas; en las más dependientes del carbón, quedan cerca. Con 12.000 kWh de calor al año, el gas emite unas {gas} t de CO₂. Una bomba de calor con coeficiente de rendimiento 3 emite unas {hpNo} t con la red de Noruega ({gridNo} g por kWh), pero unas {hpPl} t con la de Polonia ({gridPl} g). La calculadora se abre en el paso del hogar con bomba de calor eléctrica.",
    sec: [
      ["Por qué decide la red", "Una bomba de calor mueve calor en lugar de quemar combustible: entrega unas tres unidades de calor por cada unidad de electricidad. Sus emisiones son un tercio de la intensidad de la red por unidad de calor. Una caldera de gas emite lo mismo en todas partes.", "La ganancia es mayor en redes limpias y desaparece en las más dependientes del carbón. A medida que las redes se descarbonizan, cada bomba instalada mejora sin más acciones; una caldera de gas, nunca."],
      ["Intensidad de la red por país", "Las emisiones de la electricidad en {gridYear} varían mucho. La tabla muestra los gramos de CO₂ por kilovatio hora de varios países, que puedes multiplicar por tu necesidad de calor."],
    ],
    faq: [
      ["¿Una bomba de calor siempre supera a una caldera de gas?", "No. Con coeficiente 3, emite mucho menos en redes limpias y mixtas, pero en las más dependientes del carbón ambas quedan casi iguales."],
      ["¿Qué es el coeficiente de rendimiento?", "Las unidades de calor entregadas por unidad de electricidad. Suponemos 3, razonable en clima templado; en climas fríos o instalaciones deficientes es menor."],
      ["¿Sigue importando el aislamiento?", "Sí. Una bomba de calor en una casa bien aislada gasta menos electricidad, así que bajan la factura y las emisiones."],
      ["¿Cuánto se ahorra al año al cambiar?", "Con 12.000 kWh de calor: de unas {gas} t con gas a {hpNo} t con la red de Noruega, pero {hpPl} t con la de Polonia."],
      ["¿Y las calderas de gasóleo?", "El gasóleo emite más por kWh que el gas, así que el ahorro de cambiar es mayor. Mira la página de calefacción."],
    ],
  },
  "is-an-electric-car-greener": {
    t: "¿Es un coche eléctrico más verde que uno de gasolina?",
    s: "¿Es más verde un coche eléctrico que uno de gasolina? Depende de tu red",
    d: "Compara conducir 12.000 km en un coche eléctrico y en uno de gasolina según la red de cada país. Con una red limpia la diferencia es enorme; con una red de carbón se reduce.",
    a: "Con la electricidad que usa al conducir, un coche eléctrico es más limpio en la mayoría de las redes, pero la diferencia depende de la red. Conducir 12.000 km emite unas {car} t de CO₂ en un coche de gasolina. Uno eléctrico usa unas {evNo} t con la red de Noruega ({gridNo} g por kWh) y {evPl} t con la de Polonia ({gridPl} g). La calculadora se abre en el paso de transporte con un coche eléctrico.",
    sec: [
      ["Qué abarca la comparación", "Comparamos las emisiones del tubo de escape de un coche de gasolina con las de la red para la electricidad que usa uno eléctrico, a unos 0,18 kWh por kilómetro. La fabricación, batería incluida, emite más en un eléctrico y se amortiza antes en redes limpias.", "A lo largo de una vida típica el eléctrico sale ganando en la mayoría de los países, y la ventaja crece a medida que la red se limpia."],
      ["El mismo coche con redes distintas", "La tabla muestra la intensidad de la red en varios países. Multiplícala por 0,18 kWh por kilómetro para obtener gramos de CO₂ por kilómetro y compáralo con un coche de gasolina."],
    ],
    faq: [
      ["¿Es más limpio un coche eléctrico en todos los países?", "En la mayoría de las redes, y por mucho en las limpias. En las pocas más dependientes del carbón la ventaja al conducir desaparece; la tabla muestra el rango."],
      ["¿Y la fabricación de la batería?", "Añade emisiones al principio que el ahorro al conducir compensa con el tiempo. Esta página compara las emisiones al conducir; la metodología explica los límites."],
      ["¿Importa la hora de carga?", "Algo, en redes con grandes oscilaciones solares o eólicas, pero usamos la intensidad media anual."],
      ["¿Cuánto ahorro en mi país?", "Elige tu país en la calculadora. Tu resultado muestra la parte de transporte antes y después."],
      ["¿Son los híbridos un punto medio?", "Sí. Los híbridos y los híbridos enchufables quedan entre gasolina y eléctrico en nuestros factores."],
    ],
  },
  "how-much-co2-does-a-flight-emit": {
    t: "¿Cuánto CO₂ emite un vuelo?",
    s: "¿Cuánto CO₂ emite un vuelo por pasajero? Corto, medio y largo",
    d: "Un vuelo de larga distancia puede emitir más CO₂ que meses de calefacción o coche. Cifras por pasajero para vuelos cortos, medios y largos, y añade los tuyos a la calculadora.",
    a: "Por pasajero, un vuelo de larga distancia de unos 9.000 km emite unas {flightLong} toneladas de CO₂ en nuestros factores, basados en los del gobierno británico (DESNZ). Los vuelos cortos y medios emiten menos en total. La calculadora se abre en el paso de viajes con un vuelo corto, uno medio y uno largo añadidos, para ver su parte en tu total anual.",
    sec: [
      ["Por kilómetro y por viaje", "Los factores varían según la distancia. Un vuelo corto típico de unos 750 km suma unas {flightShort} t por pasajero, uno medio de unos 2.500 km unas {flightMed} t y uno largo de unos 9.000 km unas {flightLong} t. La clase y la ocupación cambian la parte asignada a cada pasajero.", "Unos pocos vuelos al año pueden igualar a un coche o a la calefacción, por eso suelen aparecer arriba en una huella personal."],
      ["Los vuelos junto al resto", "La tabla compara huellas típicas por país para ver cómo se compara un vuelo de unas {flightLong} t con un año de emisiones medias en otros lugares."],
    ],
    faq: [
      ["¿Cuánto CO₂ emite un vuelo?", "Unas {flightLong} t por pasajero en un vuelo largo de unos 9.000 km, {flightMed} t en 2.500 km y {flightShort} t en 750 km, con factores DESNZ."],
      ["¿Es peor volar que conducir?", "Depende de la distancia, la ocupación y el coche. Nuestra guía los compara con detalle."],
      ["¿Cuentan las estelas y otros efectos?", "Los factores indican qué incluyen; la página de metodología detalla los límites exactos."],
      ["¿Cambia la clase del asiento?", "Sí. Las cabinas premium ocupan más espacio, así que se les asigna mayor parte de las emisiones del vuelo."],
      ["¿Cómo recortar las emisiones por volar?", "Volar menos lejos y menos veces, elegir tren en trayectos cortos y agrupar viajes. Aquí no se cuentan las compensaciones."],
    ],
  },
  "how-clean-is-my-electricity": {
    t: "¿Qué tan limpia es mi electricidad?",
    s: "¿Qué tan limpia es la electricidad de tu país? CO₂ por kWh por país",
    d: "Un kilovatio hora en Noruega lleva {gridNo} g de CO₂ y en Polonia {gridPl} g. Mira cuán limpia es la red de tu país y qué significa para tu huella.",
    a: "El mismo hervidor puede tener una huella muy distinta según dónde lo enchufes. En {gridYear}, un kilovatio hora de electricidad llevaba unos {gridNo} g de CO₂ en Noruega, {gridFr} g en Francia y {gridPl} g en Polonia, frente a unos {gridWorld} g de media mundial (Ember vía Our World in Data). Son unas {kettle} veces entre la más limpia y la más sucia de esas. La calculadora se abre en el paso del hogar.",
    sec: [
      ["Qué es la intensidad de la red", "La intensidad de carbono es el CO₂ medio emitido por cada kilovatio hora que suministra la red de un país durante un año. Hidráulica, nuclear, eólica y solar son bajas; el carbón es lo más alto. Fija la huella de todo lo que enchufas, y de las bombas de calor y los coches eléctricos.", "Es algo que casi no puedes cambiar solo: lo deciden tu compañía y la política nacional."],
      ["País por país", "La tabla muestra la intensidad de la red en gramos de CO₂ por kWh de varios países en {gridYear}. Multiplícala por tu consumo eléctrico en kWh para estimar las emisiones de tu electricidad."],
    ],
    faq: [
      ["¿Cómo se mide la intensidad de carbono de la electricidad?", "Ember reúne la generación por combustible de cada país y la convierte en gramos de CO₂ por kWh, como media anual."],
      ["¿Qué países tienen las redes más limpias?", "Los que dependen sobre todo de hidráulica, nuclear y renovables, como Noruega ({gridNo} g) y Francia ({gridFr} g)."],
      ["¿Cambia mi huella una tarifa verde?", "Solo si añade nueva generación limpia. Este sitio usa la media nacional."],
      ["¿Por qué importa para bombas de calor y coches eléctricos?", "Ambos funcionan con electricidad, así que sus emisiones siguen a la red. Mira nuestras páginas de bomba de calor y coche eléctrico."],
      ["¿Cada cuánto se actualizan los datos?", "Cada año, con el año visible en cada cifra y un registro público de cambios."],
    ],
  },
  "which-country-emits-most-per-person": {
    t: "¿Qué país emite más CO₂ por persona?",
    s: "¿Qué país emite más CO₂ por persona? Clasificación y contexto",
    d: "Catar emite unas {qa} t de CO₂ por persona al año, India {in} t. Mira los mayores emisores por persona, en qué se diferencia de los totales y dónde estás tú.",
    a: "Por persona, lideran países pequeños, ricos y productores de combustibles fósiles. Catar emite unas {qa} toneladas de CO₂ por persona al año, muy por encima de Estados Unidos con {us} t y China con {cn} t, mientras que India emite {in} t. La media mundial es de unas {world} t ({co2Year}, Global Carbon Project). Las clasificaciones por persona y en total difieren mucho por la población.",
    sec: [
      ["Por persona, no en total", "China y Estados Unidos emiten más en total, pero la clasificación por persona la encabezan economías pequeñas con grandes sectores fósiles y poca gente. Ninguna medida es completa; en el sitio mostramos ambas.", "Las cifras de producción cuentan lo emitido dentro de las fronteras; las de consumo suman lo incorporado en las importaciones. Pueden contar historias distintas."],
      ["Los cinco primeros y dónde encajas", "La tabla lista los cinco mayores emisores por persona del conjunto de datos. Abre la calculadora para ver cómo se compara tu total con ellos y con tu país."],
    ],
    faq: [
      ["¿Qué país emite más por persona?", "En los últimos datos, productores fósiles pequeños como Catar, con unas {qa} t, lideran."],
      ["¿Quién emite más en total?", "China y Estados Unidos, por población e industria. Los totales están en la página de cada país."],
      ["¿Por qué difieren las clasificaciones por persona y en total?", "Las cifras por persona dividen por la población, así que los países grandes bajan y los pequeños suben."],
      ["¿Incluyen las importaciones?", "La clasificación principal es de producción; las páginas de país muestran también valores de consumo cuando existen."],
      ["¿Cómo se compara mi huella?", "Usa la calculadora para tu total y léelo frente a la media mundial de {world} t."],
    ],
  },
};
