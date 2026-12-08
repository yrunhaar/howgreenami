import type { LandingCopySet } from "./types";

/** English landing copy (canonical). Figures are {placeholders} bound to the generated data. */
export const COPY_EN: LandingCopySet = {
  "how-much-do-i-pollute": {
    t: "How much do I pollute?",
    s: "How much do I pollute? Your yearly CO₂ in plain numbers",
    d: "Answer four short questions about food, travel and home and see how many tonnes of CO₂ you cause a year, next to your country and the world. Runs in your browser.",
    a: "The average person on Earth is responsible for about {world} tonnes of CO₂ a year. In the United States it is {us} t, in Germany {de} t, in the United Kingdom {gb} t and in India {in} t ({co2Year}, Global Carbon Project). Your own number depends on what you eat, how you travel and how your home is powered. Answer four short questions below to see it.",
    sec: [
      ["What makes up your footprint", "For most people in rich countries the biggest pieces are transport (cars and flights), home heating and electricity, and food. Buying goods and services adds the rest. The calculator lists each category in tonnes of CO₂e a year, largest first, so you can see where effort matters.", "Some of it you control, like what you eat or how far you drive. Some you do not: a kilowatt-hour from Norway's grid carries {gridNo} g of CO₂, one from Poland's {gridPl} g ({gridYear}). We show both, so the result is not a verdict on you."],
      ["Produced at home or bought from abroad", "Territorial emissions are released inside a country's borders. Consumption-based emissions add what is embodied in imports and remove what is exported. Switzerland emits {chT} t per person at home but {chC} t once imports are counted. Both views are shown below, each with its year."],
    ],
    faq: [
      ["How much CO₂ does an average person emit?", "About {world} tonnes a year worldwide in {co2Year}, from fossil fuels and cement. National averages range from under 1 t to over 30 t per person."],
      ["What counts towards my footprint?", "Diet, driving and public transport, flights, home heating and electricity, and the things you buy. The page states whether a figure is CO₂ only or CO₂-equivalent."],
      ["Is CO₂e different from CO₂?", "Yes. CO₂e converts other greenhouse gases, such as methane, into the CO₂ amount with the same warming effect, so different sources can be added together."],
      ["What is the biggest source for most people?", "In many countries it is transport or home heating, with food close behind. The order depends on your country's electricity and your habits, which is why the result is ranked."],
      ["How accurate is the estimate?", "It is good enough to compare lifestyles and see what matters most, not an audit of your household. The methodology page lists every factor and its source."],
    ],
  },
  "is-my-footprint-high": {
    t: "Is my carbon footprint high?",
    s: "Is my carbon footprint high? Compare with your country and 1.5 °C",
    d: "See whether your yearly CO₂ is high or low next to your country, the world average of {world} t and an illustrative 1.5 °C-aligned level of {paris} t.",
    a: "Whether a footprint is high depends on what you compare it with. The world average is about {world} t of CO₂ per person a year, the United States averages {us} t, and a 1.5 °C-aligned equal-share level for 2030 is roughly {paris} t (illustrative, derived from IPCC AR6 pathways). {below} of {total} countries already average less than that level. Calculate yours, then read it against all three.",
    sec: [
      ["Three yardsticks", "Your country's average tells you how typical you are. The world average shows where you sit among everyone alive. The 1.5 °C-aligned level shows how far a lifestyle is from what a fair share of a limited budget looks like. None of them is a pass mark; each answers a different question.", "A footprint far above your country's average usually comes from a few large items, most often long-haul flights, a large home heated with fossil fuel, or a lot of driving."],
      ["Who emits most", "Emissions are very unevenly shared. The IPCC reports that the highest-emitting 10% of households contribute 34–45% of consumption-based household emissions, while the bottom 50% contribute 13–15%. The table puts typical values side by side."],
    ],
    faq: [
      ["What is a good carbon footprint?", "There is no single pass mark. Staying near or below the 1.5 °C-aligned level of about {paris} t a year is the usual reference, with the world average of {world} t as a halfway marker."],
      ["Is 10 tonnes a year high?", "It is more than double the world average of {world} t and above Germany's {de} t, but below the {us} t of the United States."],
      ["What is the 1.5 °C level on this site?", "An illustrative equal-share figure of {paris} t of CO₂ per person for 2030, derived from IPCC AR6 pathways. It is a reference, not a legal target."],
      ["Am I a high emitter?", "If your result is above your country's average, a few categories usually explain it. The breakdown shows which ones, largest first."],
      ["Why is my country's average high?", "Fossil-fuel electricity, heating, large vehicles and heavy industry raise it. Territorial and consumption-based figures can differ a lot, so the page shows both."],
    ],
  },
  "lifestyle-check": {
    t: "How green is my lifestyle? A 2-minute check",
    s: "How green is my lifestyle? A 2-minute carbon footprint check",
    d: "A short lifestyle check in four steps: diet, travel, home and stuff. See your yearly CO₂ and which habit moves it most. Nothing is stored or sent.",
    a: "Four steps, about two minutes: what you eat, how you travel, how your home is powered and how much you buy. Defaults reflect a typical lifestyle in the country you pick, so you can skip what you do not know. You get a figure in tonnes of CO₂e a year, set against the world average of {world} t.",
    sec: [
      ["What each question moves", "Diet alone ranges from {vegan} t a year for a vegan to {heavy} t for a heavy meat eater in our factors. Transport can add several tonnes with a car and flights. Home energy depends on heating fuel and the grid. Stuff covers everything else you buy.", "Because defaults change by country, the same answers give different totals in Germany and in India."],
      ["A quiz or a calculator?", "It is a calculator dressed as a short quiz. Every answer is multiplied by a published emission factor, and the factors are listed on the methodology page. Your answers stay in your browser, and there is no account and nothing to save."],
    ],
    faq: [
      ["Is this a quiz or a calculator?", "A calculator with a quiz-like flow. Each answer maps to a documented emission factor, so the result is reproducible, not a score."],
      ["Why these four questions?", "Food, travel, home and consumption cover most of a typical household footprint, and they are things people can answer without receipts."],
      ["How do diet and flying compare?", "Going from heavy meat eating to vegan saves about {dietGap} t a year. One long-haul flight of about 9,000 km emits about {flightLong} t."],
      ["Can I save my results?", "No. Nothing is stored or sent. You can copy a share link, which holds your answers in the address itself."],
      ["Does it include my employer's emissions?", "No. It covers personal consumption, not your workplace, except where your own spending is counted in the consumption category."],
    ],
  },
  "how-to-reduce-my-carbon-footprint": {
    t: "How to reduce my carbon footprint",
    s: "How to reduce my carbon footprint: what actually moves the number",
    d: "Start from your own estimate, then see which changes cut the most: food, car, flights, heating, electricity. Sourced factors, no guilt score.",
    a: "Reducing a footprint starts with knowing which part is large. This calculator opens on the transport step with a lower yearly driving distance already applied, so you can see the effect of one change straight away, then adjust diet, flights and home. Most households find two or three items account for most of the total.",
    sec: [
      ["Biggest levers first", "In many countries the largest single items are long-haul flights, a petrol car (about {car} t a year at 12,000 km) and home heating with gas ({gas} t a year for 12,000 kWh). Diet matters too: {medium} t for an average meat eater against {vegan} t vegan. Small changes elsewhere rarely match one change in these areas.", "Some levers sit outside the household. A clean grid cuts the footprint of every kilowatt-hour: {gridFr} g of CO₂ in France against {gridPl} g in Poland ({gridYear})."],
      ["Change what you can, know what you cannot", "Electrifying heat and transport helps most where the grid is clean. Insulation and fewer long flights help everywhere. The IPCC notes that choices made this decade will have effects for thousands of years, which is why this page is about effort that pays off, not perfection."],
    ],
    faq: [
      ["What reduces a carbon footprint the most?", "Usually fewer long-haul flights, switching from a petrol car, replacing fossil-fuel heating and a lower-meat diet. The ranking in your result shows which applies to you."],
      ["Does going vegan help a lot?", "It moves the diet line from {medium} t to {vegan} t a year in our factors, a real cut and one of several levers."],
      ["Is an electric car always better?", "Almost always over its life, but the gain depends on the grid: about {evNo} t a year in Norway against {evPl} t in Poland for 12,000 km."],
      ["Do carbon offsets count?", "This site does not subtract offsets and does not recommend them. We show the emissions you cause."],
      ["Can one person make a difference?", "Individual changes are real but limited by grids, transport and housing. Knowing the size of each lever is how effort gets pointed at the right place."],
    ],
  },
  "does-going-vegan-reduce-carbon-footprint": {
    t: "Does going vegan reduce your carbon footprint?",
    s: "Does going vegan reduce carbon footprint? What the data says",
    d: "A vegan diet comes to about {vegan} t of CO₂e a year against {medium} t for an average meat eater in our factors. Try it in the calculator and see the share of your total.",
    a: "Yes, by a clear amount. In our factors, food emissions come to about {vegan} tonnes of CO₂e a year on a vegan diet, {medium} t on a medium-meat diet and {heavy} t on a heavy-meat diet. The calculator below opens on the diet step set to vegan, so you can compare it with your own total.",
    sec: [
      ["What the numbers say", "Diet footprints come from life-cycle studies of how food is grown, processed and transported. Ruminant meat and dairy carry the largest emissions per kilogram, while plant foods such as peas and nuts are many times lower. Switching from heavy meat eating to vegan saves about {dietGap} tonnes a year.", "For a typical person the saving is meaningful but is one lever among several. Going from a medium-meat diet to vegan saves about {dietGapMed} t, close to the {car} t a petrol car emits over 12,000 km."],
      ["Where the saving is largest", "Most of the benefit comes from cutting beef and lamb first. A vegetarian or lower-meat diet captures a large share of the gain. The table shows how country totals vary, since the rest of your footprint sets how much a dietary change matters in proportion."],
    ],
    faq: [
      ["How much CO₂ does a vegan diet save?", "About {dietGapMed} tonnes of CO₂e a year against a medium-meat diet ({medium} t versus {vegan} t) in our factors, and about {dietGap} t against a heavy-meat diet."],
      ["Is vegetarian nearly as good?", "Close: much of the saving comes from beef, lamb and other high-impact items, so a vegetarian diet captures a large part of the vegan gain."],
      ["Which foods matter most?", "Beef and lamb first, then cheese and other dairy, then pork and poultry. Plant foods are far lower per kilogram."],
      ["Does where food comes from matter?", "Less than what it is. Transport is usually a small share of a food's footprint, so what you eat typically matters more than whether it is local."],
      ["Are these figures exact?", "They are averages from published life-cycle research. Real footprints vary by farm, region and season; see the methodology for sources."],
    ],
  },
  "heat-pump-vs-gas-boiler": {
    t: "Heat pump vs gas boiler: which emits less CO₂?",
    s: "Heat pump vs gas boiler CO₂: how much does switching save?",
    d: "A heat pump emits far less CO₂ than a gas boiler on most grids. See the numbers for 12,000 kWh of heat, by country grid, and try it in the calculator.",
    a: "On clean and mixed grids a heat pump emits far less than a gas boiler; on the most coal-heavy grids the two come close. For 12,000 kWh of heat a year, gas emits about {gas} t of CO₂. A heat pump with a coefficient of performance of 3 emits about {hpNo} t on Norway's grid ({gridNo} g per kWh) but about {hpPl} t on Poland's ({gridPl} g). The calculator below opens on the home step with an electric heat pump selected.",
    sec: [
      ["Why the grid decides", "A heat pump moves heat rather than burning fuel, delivering roughly three units of heat for one unit of electricity. Its emissions are therefore a third of your grid's carbon intensity per unit of heat. Gas boilers emit the same everywhere.", "The gain is largest on clean grids and vanishes on the most coal-heavy ones. As grids decarbonise, every installed heat pump gets cleaner without further action, while a gas boiler never does."],
      ["Grid intensity by country", "Electricity emissions in {gridYear} range widely. The table shows the grams of CO₂ per kilowatt-hour for a set of countries, which you can multiply by your own heating needs."],
    ],
    faq: [
      ["Does a heat pump always beat a gas boiler?", "No. With a coefficient of performance of 3 it emits far less on clean and mixed grids, but on the most coal-heavy ones the two are about level."],
      ["What is the coefficient of performance?", "The units of heat delivered per unit of electricity. We assume 3, a reasonable value for a mild climate; colder climates and poor installations are lower."],
      ["Does insulation still matter?", "Yes. A heat pump in a well-insulated home uses less electricity, so both the bill and the emissions fall."],
      ["How much does switching save a year?", "For 12,000 kWh of heat: from about {gas} t on gas to {hpNo} t on Norway's grid, but {hpPl} t on Poland's."],
      ["What about oil boilers?", "Oil emits more per kWh than gas, so the saving from switching is larger than from gas. See the heating page."],
    ],
  },
  "is-an-electric-car-greener": {
    t: "Is an electric car greener than a petrol car?",
    s: "Is an electric car greener than petrol? It depends on your grid",
    d: "Compare driving 12,000 km in an electric car and a petrol car by country grid. A clean grid makes the gap huge; a coal-heavy one narrows it, but rarely erases it.",
    a: "On the electricity used while driving, an electric car is cleaner on most grids, but the gap depends on the grid. Driving 12,000 km emits about {car} t of CO₂ in a petrol car. An electric car uses about {evNo} t on Norway's grid ({gridNo} g per kWh) and {evPl} t on Poland's ({gridPl} g). The calculator below opens on the transport step with an electric car selected.",
    sec: [
      ["What the comparison covers", "We compare tailpipe emissions for a petrol car with the grid emissions of the electricity an electric car uses, at about 0.18 kWh per kilometre. Manufacturing emissions, including the battery, are higher for electric cars, and break even happens sooner on clean grids.", "Over a typical life the electric car comes out ahead in most countries, and the lead grows as the grid gets cleaner."],
      ["The same car on different grids", "The table lists grid intensity for a set of countries. Multiply it by 0.18 kWh per kilometre to get grams of CO₂ per kilometre, then compare with a petrol car."],
    ],
    faq: [
      ["Is an electric car cleaner in every country?", "On most grids, and by a wide margin on clean ones. On the few most coal-heavy grids the driving advantage disappears; the table shows the range."],
      ["What about battery manufacturing?", "It adds emissions up front, which the driving savings repay over time. This page compares driving emissions; the methodology covers the boundaries."],
      ["Does charging time of day matter?", "Slightly, on grids with big solar or wind swings, but we use annual average intensity."],
      ["How big is the saving in my country?", "Pick your country in the calculator. Your result shows the transport share before and after."],
      ["Are hybrids a middle path?", "Yes. Hybrids and plug-in hybrids sit between petrol and electric in our factors."],
    ],
  },
  "how-much-co2-does-a-flight-emit": {
    t: "How much CO₂ does a flight emit?",
    s: "How much CO₂ does a flight emit per passenger? Short, medium and long haul",
    d: "A long-haul flight can emit more CO₂ than months of heating or driving. See per-passenger figures for short, medium and long flights and add yours to the calculator.",
    a: "Per passenger, a long-haul flight of about 9,000 km emits roughly {flightLong} tonnes of CO₂ in our factors, based on UK government (DESNZ) conversion factors. Short and medium flights emit less in total but more per kilometre. The calculator below opens on the travel step with one short, one medium and one long flight added, so you can see their share of your yearly total.",
    sec: [
      ["Per kilometre and per trip", "The factors differ by distance band. A typical short flight of about 750 km comes to about {flightShort} t per passenger, a medium one of about 2,500 km to about {flightMed} t, and a long one of about 9,000 km to about {flightLong} t. Seat class and load factor change the share allocated to each passenger.", "A few flights a year can therefore rival a car or home heating, which is why they often rank high in a personal footprint."],
      ["Flights next to everything else", "The table puts typical country footprints side by side, so you can see how a flight of about {flightLong} t compares with a year of average emissions elsewhere."],
    ],
    faq: [
      ["How much CO₂ does one flight emit?", "Roughly {flightLong} t per passenger for a long-haul flight of about 9,000 km, {flightMed} t for 2,500 km and {flightShort} t for 750 km, using DESNZ factors."],
      ["Is flying worse than driving?", "It depends on distance, occupancy and the car. Our guide compares them in detail."],
      ["Do contrails and other effects count?", "The factors we use state what they include; see the methodology page for the exact boundary."],
      ["Does seat class change it?", "Yes. Premium cabins take more space, so a larger share of the flight's emissions is allocated to them."],
      ["How can I cut flying emissions?", "Fly less far and less often, choose rail for short trips, and combine trips. Offsets are not counted here."],
    ],
  },
  "how-clean-is-my-electricity": {
    t: "How clean is my electricity?",
    s: "How clean is my country's electricity? CO₂ per kWh by country",
    d: "A kilowatt-hour in Norway carries {gridNo} g of CO₂, in Poland {gridPl} g. See how clean your country's grid is and what it means for your footprint.",
    a: "The same kettle can have a very different footprint depending on where you plug it in. In {gridYear} a kilowatt-hour of electricity carried about {gridNo} g of CO₂ in Norway, {gridFr} g in France and {gridPl} g in Poland, against a world average of about {gridWorld} g (Ember via Our World in Data). That is roughly {kettle} times between the cleanest and dirtiest of those. The calculator below opens on the home step.",
    sec: [
      ["What grid intensity means", "Carbon intensity is the average CO₂ emitted per kilowatt-hour a country's grid supplies over a year. Hydro, nuclear, wind and solar are low; coal is highest. It sets the footprint of everything you plug in, and of heat pumps and electric cars.", "It is also something you largely cannot change alone: your supplier and your national policy decide it."],
      ["Country by country", "The table lists grid intensity in grams of CO₂ per kWh for a set of countries in {gridYear}. Multiply by your electricity use in kWh to estimate your emissions from power."],
    ],
    faq: [
      ["How is electricity's carbon intensity measured?", "Ember compiles generation by fuel for each country and converts it to grams of CO₂ per kWh, as an annual average."],
      ["Which countries have the cleanest grids?", "Those running mostly on hydro, nuclear and renewables, such as Norway ({gridNo} g) and France ({gridFr} g)."],
      ["Does green tariff change my footprint?", "Only if it adds new clean generation. This site uses the national average."],
      ["Why does it matter for heat pumps and EVs?", "Both run on electricity, so their emissions scale with the grid. See our heat pump and electric car pages."],
      ["How often does the data update?", "Annually, with the year shown on every figure and a public changelog."],
    ],
  },
  "which-country-emits-most-per-person": {
    t: "Which country emits the most CO₂ per person?",
    s: "Which country emits the most CO₂ per person? Ranking and context",
    d: "Qatar emits about {qa} t of CO₂ per person a year, India {in} t. See the top emitters per person, how it differs from totals and where you sit.",
    a: "Per person, small, rich, fossil-fuel producing countries lead. Qatar emits about {qa} tonnes of CO₂ per person a year, far above the United States at {us} t and China at {cn} t, while India emits {in} t. The world average is about {world} t ({co2Year}, Global Carbon Project). Per-person and total rankings differ greatly because of population.",
    sec: [
      ["Per person, not in total", "China and the United States emit the most in total, but a per-person ranking is topped by small economies with large fossil-fuel sectors and few people. Neither measure is complete; both are shown across the site.", "Production-based figures count what is emitted inside borders; consumption-based figures add what is embodied in imports. They can tell different stories."],
      ["The top five and where you fit", "The table lists the five highest per-person emitters in the dataset. Open the calculator to see how your own total compares with them and with your country."],
    ],
    faq: [
      ["Which country emits the most per person?", "In the latest data, small fossil-fuel producers such as Qatar, at about {qa} t, lead."],
      ["Who emits the most in total?", "China and the United States, because of population and industry. Totals are on each country page."],
      ["Why do per-person and total rankings differ?", "Per-person figures divide by population, so large countries fall and small ones rise."],
      ["Do these figures include imports?", "The headline ranking is production-based; country pages also show consumption-based values where available."],
      ["How does my footprint compare?", "Use the calculator for your own total, then read it against the world average of {world} t."],
    ],
  },
};
