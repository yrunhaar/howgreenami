import type { LandingCopySet } from "./types";

export const COPY_FR: LandingCopySet = {
  "how-much-do-i-pollute": {
    t: "Combien est-ce que je pollue ?",
    s: "Combien je pollue ? Votre CO₂ annuel en chiffres clairs",
    d: "Répondez à quatre questions sur l'alimentation, les trajets et le logement et voyez combien de tonnes de CO₂ vous causez par an, face à votre pays et au monde. Calcul dans le navigateur.",
    a: "Une personne moyenne sur Terre est responsable d'environ {world} tonnes de CO₂ par an. Aux États-Unis, c'est {us} t, en Allemagne {de} t, au Royaume-Uni {gb} t et en Inde {in} t ({co2Year}, Global Carbon Project). Votre chiffre dépend de ce que vous mangez, de la façon dont vous voyagez et de l'énergie de votre logement. Répondez à quatre questions courtes ci-dessous pour le voir.",
    sec: [
      ["De quoi se compose votre empreinte", "Dans la plupart des pays riches, les plus gros postes sont les transports (voiture et avion), le chauffage et l'électricité du logement, et l'alimentation. Les achats de biens et de services font le reste. Le calculateur liste chaque catégorie en tonnes de CO₂e par an, de la plus grande à la plus petite, pour voir où l'effort compte.", "Une partie dépend de vous, comme ce que vous mangez ou la distance parcourue en voiture. Une autre non : un kilowattheure du réseau norvégien porte {gridNo} g de CO₂, un du réseau polonais {gridPl} g ({gridYear}). Nous montrons les deux, pour que le résultat ne soit pas un verdict sur vous."],
      ["Produit sur place ou acheté à l'étranger", "Les émissions territoriales sont émises à l'intérieur des frontières d'un pays. Les émissions fondées sur la consommation ajoutent ce qui est incorporé dans les importations et retirent les exportations. La Suisse émet {chT} t par personne sur son sol, mais {chC} t une fois les importations comptées. Les deux vues figurent ci-dessous, chacune avec son année."],
    ],
    faq: [
      ["Combien de CO₂ émet une personne moyenne ?", "Environ {world} tonnes par an dans le monde en {co2Year}, via les énergies fossiles et le ciment. Les moyennes nationales vont de moins de 1 t à plus de 30 t par personne."],
      ["Que compte-t-on dans mon empreinte ?", "L'alimentation, la voiture et les transports en commun, les vols, le chauffage et l'électricité du logement et vos achats. La page précise si un chiffre est du CO₂ seul ou du CO₂ équivalent."],
      ["Le CO₂e est-il différent du CO₂ ?", "Oui. Le CO₂e convertit les autres gaz à effet de serre, comme le méthane, en la quantité de CO₂ de même effet de réchauffement, pour pouvoir les additionner."],
      ["Quelle est la plus grosse source pour la plupart des gens ?", "Dans beaucoup de pays, le transport ou le chauffage, suivis de près par l'alimentation. L'ordre dépend du réseau électrique de votre pays et de vos habitudes, d'où le classement."],
      ["Quelle est la précision de l'estimation ?", "Elle suffit pour comparer des modes de vie et voir ce qui compte, mais n'est pas un audit de votre foyer. La page méthodologie liste chaque facteur et sa source."],
    ],
  },
  "is-my-footprint-high": {
    t: "Mon empreinte carbone est-elle élevée ?",
    s: "Mon empreinte carbone est-elle élevée ? Comparez avec votre pays et 1,5 °C",
    d: "Voyez si votre CO₂ annuel est élevé ou faible face à votre pays, à la moyenne mondiale de {world} t et à un niveau illustratif compatible avec 1,5 °C de {paris} t.",
    a: "Qu'une empreinte soit élevée dépend de ce à quoi on la compare. La moyenne mondiale est d'environ {world} t de CO₂ par personne et par an, les États-Unis sont à {us} t, et un niveau égalitaire compatible avec 1,5 °C pour 2030 est d'environ {paris} t (illustratif, dérivé des trajectoires du GIEC AR6). {below} pays sur {total} sont déjà en dessous. Calculez la vôtre et lisez-la face à ces trois repères.",
    sec: [
      ["Trois repères", "La moyenne de votre pays dit à quel point vous êtes typique. La moyenne mondiale montre où vous êtes parmi tous les humains. Le niveau compatible avec 1,5 °C montre l'écart entre un mode de vie et une part équitable d'un budget limité. Aucun n'est une note de passage ; chacun répond à une question différente.", "Une empreinte très au-dessus de la moyenne de votre pays vient généralement de quelques gros postes : vols long-courriers, grand logement chauffé aux énergies fossiles ou beaucoup de voiture."],
      ["Qui émet le plus", "Les émissions sont très inégalement réparties. Le GIEC indique que les 10 % de ménages aux émissions par habitant les plus élevées contribuent à 34–45 % des émissions de consommation des ménages, la moitié inférieure à 13–15 %. Le tableau compare des valeurs typiques."],
    ],
    faq: [
      ["Qu'est-ce qu'une bonne empreinte carbone ?", "Il n'y a pas de note de passage unique. La référence habituelle est le niveau compatible avec 1,5 °C d'environ {paris} t par an, avec la moyenne mondiale de {world} t comme repère intermédiaire."],
      ["10 tonnes par an, est-ce beaucoup ?", "C'est plus du double de la moyenne mondiale de {world} t et plus que l'Allemagne ({de} t), mais moins que les {us} t des États-Unis."],
      ["Qu'est-ce que le niveau 1,5 °C sur ce site ?", "Une valeur illustrative de partage égal de {paris} t de CO₂ par personne en 2030, dérivée des trajectoires du GIEC AR6. C'est une référence, pas un objectif légal."],
      ["Suis-je un gros émetteur ?", "Si votre résultat dépasse la moyenne de votre pays, quelques catégories l'expliquent en général. Le détail les montre, de la plus grande à la plus petite."],
      ["Pourquoi la moyenne de mon pays est-elle élevée ?", "L'électricité fossile, le chauffage, les gros véhicules et l'industrie lourde la tirent vers le haut. Les chiffres territoriaux et de consommation peuvent beaucoup différer ; nous montrons les deux."],
    ],
  },
  "lifestyle-check": {
    t: "Mon mode de vie est-il vert ? Le test en 2 minutes",
    s: "Mon mode de vie est-il vert ? Test d'empreinte carbone en 2 minutes",
    d: "Un test rapide en quatre étapes : alimentation, trajets, logement et achats. Voyez votre CO₂ annuel et l'habitude qui pèse le plus. Rien n'est enregistré ni envoyé.",
    a: "Quatre étapes, environ deux minutes : ce que vous mangez, comment vous voyagez, l'énergie de votre logement et ce que vous achetez. Les valeurs par défaut reflètent un mode de vie typique du pays choisi, vous pouvez donc passer ce que vous ignorez. Vous obtenez un chiffre en tonnes de CO₂e par an, à comparer à la moyenne mondiale de {world} t.",
    sec: [
      ["Ce que chaque question fait bouger", "L'alimentation seule va de {vegan} t par an pour un régime végétalien à {heavy} t pour un fort mangeur de viande, selon nos facteurs. Les transports peuvent ajouter plusieurs tonnes avec voiture et avion. L'énergie du logement dépend du combustible de chauffage et du réseau. Les achats couvrent tout le reste.", "Comme les valeurs par défaut changent selon le pays, les mêmes réponses donnent des totaux différents en Allemagne et en Inde."],
      ["Quiz ou calculateur ?", "Un calculateur sous forme de court quiz. Chaque réponse est multipliée par un facteur d'émission publié, et les facteurs figurent sur la page méthodologie. Vos réponses restent dans votre navigateur : pas de compte, rien à enregistrer."],
    ],
    faq: [
      ["Est-ce un quiz ou un calculateur ?", "Un calculateur au déroulé de quiz. Chaque réponse correspond à un facteur d'émission documenté : le résultat est reproductible, pas une note."],
      ["Pourquoi ces quatre questions ?", "Alimentation, trajets, logement et consommation couvrent l'essentiel de l'empreinte d'un foyer type et se renseignent sans justificatifs."],
      ["Comment se comparent alimentation et avion ?", "Passer de beaucoup de viande au végétalien économise environ {dietGap} t par an. Un vol long-courrier d'environ 9 000 km émet environ {flightLong} t."],
      ["Puis-je enregistrer mes résultats ?", "Non. Rien n'est enregistré ni envoyé. Vous pouvez copier un lien de partage, qui contient vos réponses dans l'adresse elle-même."],
      ["Les émissions de mon employeur sont-elles incluses ?", "Non. Il s'agit de la consommation personnelle, pas de votre lieu de travail, sauf vos propres dépenses comptées dans la catégorie achats."],
    ],
  },
  "how-to-reduce-my-carbon-footprint": {
    t: "Comment réduire mon empreinte carbone",
    s: "Réduire son empreinte carbone : ce qui change vraiment le chiffre",
    d: "Partez de votre propre estimation et voyez quels changements réduisent le plus : alimentation, voiture, vols, chauffage, électricité. Facteurs sourcés, sans note de culpabilité.",
    a: "Réduire une empreinte commence par savoir quelle part est grande. Ce calculateur s'ouvre sur l'étape transport avec une distance annuelle en voiture déjà réduite, pour voir l'effet d'un changement tout de suite, puis ajuster alimentation, vols et logement. La plupart des foyers constatent que deux ou trois postes font l'essentiel du total.",
    sec: [
      ["Les plus gros leviers d'abord", "Dans beaucoup de pays, les plus gros postes sont les vols long-courriers, une voiture à essence (environ {car} t par an pour 12 000 km) et le chauffage au gaz ({gas} t par an pour 12 000 kWh). L'alimentation compte aussi : {medium} t pour un mangeur de viande moyen contre {vegan} t végétalien. De petits changements ailleurs égalent rarement l'un de ceux-ci.", "Certains leviers sont hors du foyer. Un réseau propre réduit chaque kilowattheure : {gridFr} g de CO₂ en France contre {gridPl} g en Pologne ({gridYear})."],
      ["Changez ce que vous pouvez, sachez ce que vous ne pouvez pas", "Électrifier chauffage et transport aide le plus là où le réseau est propre. L'isolation et moins de vols long-courriers aident partout. Le GIEC souligne que les choix de cette décennie auront des effets pendant des milliers d'années ; il s'agit donc ici d'un effort qui paie, pas de perfection."],
    ],
    faq: [
      ["Qu'est-ce qui réduit le plus l'empreinte carbone ?", "En général moins de vols long-courriers, quitter la voiture à essence, remplacer un chauffage fossile et manger moins de viande. Le classement de votre résultat montre ce qui vous concerne."],
      ["Devenir végétalien aide-t-il beaucoup ?", "Cela fait passer le poste alimentation de {medium} t à {vegan} t par an selon nos facteurs : une vraie baisse, un levier parmi d'autres."],
      ["Une voiture électrique est-elle toujours meilleure ?", "Presque toujours sur sa durée de vie, mais le gain dépend du réseau : environ {evNo} t par an en Norvège contre {evPl} t en Pologne pour 12 000 km."],
      ["La compensation carbone compte-t-elle ?", "Ce site ne déduit pas les compensations et ne les recommande pas. Nous montrons les émissions que vous causez."],
      ["Une personne peut-elle faire une différence ?", "Les changements individuels sont réels mais limités par les réseaux, les transports et le logement. Connaître la taille de chaque levier oriente l'effort au bon endroit."],
    ],
  },
  "does-going-vegan-reduce-carbon-footprint": {
    t: "Devenir végétalien réduit-il votre empreinte carbone ?",
    s: "Le véganisme réduit-il l'empreinte carbone ? Ce que disent les données",
    d: "Un régime végétalien représente environ {vegan} t de CO₂e par an contre {medium} t pour un mangeur de viande moyen selon nos facteurs. Essayez dans le calculateur.",
    a: "Oui, et de façon nette. Selon nos facteurs, l'alimentation émet environ {vegan} tonnes de CO₂e par an en régime végétalien, {medium} t en régime moyennement carné et {heavy} t en régime très carné. Le calculateur s'ouvre sur l'étape alimentation réglée sur végétalien, pour comparer avec votre total.",
    sec: [
      ["Ce que disent les chiffres", "Les empreintes alimentaires viennent d'études de cycle de vie de la culture, de la transformation et du transport des aliments. La viande de ruminants et les produits laitiers émettent le plus par kilo, les pois ou les noix bien moins. Passer d'un régime très carné au végétalien économise environ {dietGap} tonnes par an.", "Pour une personne type, l'économie est réelle mais c'est un levier parmi d'autres. D'un régime moyennement carné au végétalien, on économise environ {dietGapMed} t, proche des {car} t qu'émet une voiture à essence sur 12 000 km."],
      ["Où l'économie est la plus grande", "L'essentiel du bénéfice vient d'abord de la réduction du bœuf et de l'agneau. Un régime végétarien ou moins carné capte une grande part du gain. Le tableau montre l'écart entre pays, car le reste de votre empreinte détermine le poids d'un changement alimentaire."],
    ],
    faq: [
      ["Combien de CO₂ un régime végétalien économise-t-il ?", "Environ {dietGapMed} t de CO₂e par an face à un régime moyennement carné ({medium} t contre {vegan} t) selon nos facteurs, et environ {dietGap} t face à un régime très carné."],
      ["Le végétarisme est-il presque aussi bon ?", "Presque : l'essentiel de l'économie vient du bœuf, de l'agneau et d'autres aliments à fort impact, donc un régime végétarien capte une grande part du gain."],
      ["Quels aliments comptent le plus ?", "D'abord bœuf et agneau, puis fromage et autres produits laitiers, puis porc et volaille. Les aliments végétaux émettent bien moins par kilo."],
      ["La provenance des aliments compte-t-elle ?", "Moins que la nature de l'aliment. Le transport est souvent une petite part de l'empreinte, donc ce que vous mangez pèse en général plus que le caractère local."],
      ["Ces chiffres sont-ils exacts ?", "Ce sont des moyennes issues de recherches publiées sur le cycle de vie. Les empreintes réelles varient selon la ferme, la région et la saison ; voir les sources dans la méthodologie."],
    ],
  },
  "heat-pump-vs-gas-boiler": {
    t: "Pompe à chaleur ou chaudière à gaz : laquelle émet le moins de CO₂ ?",
    s: "Pompe à chaleur ou chaudière à gaz : combien de CO₂ économise-t-on ?",
    d: "Une pompe à chaleur émet bien moins de CO₂ qu'une chaudière à gaz sur la plupart des réseaux. Chiffres pour 12 000 kWh de chaleur, par réseau national, à tester dans le calculateur.",
    a: "Sur les réseaux propres et mixtes, une pompe à chaleur émet bien moins qu'une chaudière à gaz ; sur les plus charbonnés, les deux sont proches. Pour 12 000 kWh de chaleur par an, le gaz émet environ {gas} t de CO₂. Une pompe à chaleur de coefficient de performance 3 émet environ {hpNo} t sur le réseau norvégien ({gridNo} g par kWh) mais environ {hpPl} t sur le polonais ({gridPl} g). Le calculateur s'ouvre sur l'étape logement avec pompe à chaleur électrique.",
    sec: [
      ["Pourquoi le réseau décide", "Une pompe à chaleur déplace de la chaleur au lieu de brûler un combustible : elle fournit environ trois unités de chaleur pour une d'électricité. Ses émissions valent donc un tiers de l'intensité du réseau par unité de chaleur. Une chaudière à gaz émet autant partout.", "Le gain est maximal sur les réseaux propres et disparaît sur les plus charbonnés. À mesure que les réseaux se décarbonent, chaque pompe installée devient plus propre sans autre action, ce qui n'arrive jamais à une chaudière à gaz."],
      ["Intensité du réseau par pays", "Les émissions de l'électricité en {gridYear} varient beaucoup. Le tableau donne les grammes de CO₂ par kilowattheure de plusieurs pays, à multiplier par vos besoins de chaleur."],
    ],
    faq: [
      ["Une pompe à chaleur bat-elle toujours une chaudière à gaz ?", "Non. Avec un coefficient de 3, elle émet bien moins sur les réseaux propres et mixtes, mais sur les plus charbonnés les deux sont à peu près à égalité."],
      ["Qu'est-ce que le coefficient de performance ?", "Les unités de chaleur fournies par unité d'électricité. Nous supposons 3, raisonnable en climat doux ; il est plus bas en climat froid ou avec une mauvaise installation."],
      ["L'isolation compte-t-elle encore ?", "Oui. Une pompe à chaleur dans un logement bien isolé consomme moins d'électricité : la facture et les émissions baissent."],
      ["Combien économise-t-on par an en changeant ?", "Pour 12 000 kWh de chaleur : d'environ {gas} t au gaz à {hpNo} t sur le réseau norvégien, mais {hpPl} t sur le polonais."],
      ["Et les chaudières au fioul ?", "Le fioul émet plus par kWh que le gaz, l'économie du changement est donc plus grande. Voir la page chauffage."],
    ],
  },
  "is-an-electric-car-greener": {
    t: "Une voiture électrique est-elle plus verte qu'une essence ?",
    s: "Une voiture électrique est-elle plus verte qu'une essence ? Cela dépend du réseau",
    d: "Comparez 12 000 km en voiture électrique et en essence selon le réseau de chaque pays. Sur un réseau propre l'écart est énorme ; sur un réseau charbonné, il se réduit.",
    a: "Pour l'électricité utilisée en roulant, une voiture électrique est plus propre sur la plupart des réseaux, mais l'écart dépend du réseau. 12 000 km en essence émettent environ {car} t de CO₂. Une électrique émet environ {evNo} t sur le réseau norvégien ({gridNo} g par kWh) et {evPl} t sur le polonais ({gridPl} g). Le calculateur s'ouvre sur l'étape transport avec une voiture électrique.",
    sec: [
      ["Ce que couvre la comparaison", "Nous comparons les émissions à l'échappement d'une essence avec celles du réseau pour l'électricité d'une électrique, à environ 0,18 kWh par kilomètre. La fabrication, batterie comprise, émet plus pour une électrique, et le point d'équilibre arrive plus tôt sur les réseaux propres.", "Sur une vie typique, l'électrique l'emporte dans la plupart des pays, et son avance grandit à mesure que le réseau s'assainit."],
      ["La même voiture sur des réseaux différents", "Le tableau donne l'intensité du réseau de plusieurs pays. Multipliez par 0,18 kWh par kilomètre pour obtenir des grammes de CO₂ par kilomètre, puis comparez à une essence."],
    ],
    faq: [
      ["Une voiture électrique est-elle plus propre dans tous les pays ?", "Sur la plupart des réseaux, et largement sur les propres. Sur les quelques plus charbonnés, l'avantage à la conduite disparaît ; le tableau montre l'éventail."],
      ["Et la fabrication de la batterie ?", "Elle ajoute des émissions au départ que l'économie à la conduite rembourse avec le temps. Cette page compare les émissions de conduite ; la méthodologie précise les limites."],
      ["L'heure de recharge compte-t-elle ?", "Un peu, sur les réseaux à forte variation solaire ou éolienne, mais nous utilisons l'intensité moyenne annuelle."],
      ["Quelle économie dans mon pays ?", "Choisissez votre pays dans le calculateur. Votre résultat montre la part transport avant et après."],
      ["Les hybrides sont-elles une voie médiane ?", "Oui. Hybrides et hybrides rechargeables se situent entre essence et électrique dans nos facteurs."],
    ],
  },
  "how-much-co2-does-a-flight-emit": {
    t: "Combien de CO₂ émet un vol ?",
    s: "Combien de CO₂ émet un vol par passager ? Court, moyen et long-courrier",
    d: "Un vol long-courrier peut émettre plus de CO₂ que des mois de chauffage ou de voiture. Chiffres par passager pour vols courts, moyens et longs, à ajouter au calculateur.",
    a: "Par passager, un vol long-courrier d'environ 9 000 km émet environ {flightLong} tonnes de CO₂ selon nos facteurs, fondés sur ceux du gouvernement britannique (DESNZ). Les vols courts et moyens émettent moins au total. Le calculateur s'ouvre sur l'étape trajets avec un vol court, un moyen et un long ajoutés, pour voir leur part de votre total annuel.",
    sec: [
      ["Par kilomètre et par voyage", "Les facteurs varient selon la distance. Un vol court typique d'environ 750 km représente environ {flightShort} t par passager, un moyen d'environ 2 500 km environ {flightMed} t, et un long d'environ 9 000 km environ {flightLong} t. La classe et le remplissage changent la part attribuée à chaque passager.", "Quelques vols par an peuvent donc rivaliser avec une voiture ou le chauffage, d'où leur place souvent haute dans une empreinte personnelle."],
      ["Les vols face au reste", "Le tableau met côte à côte des empreintes typiques par pays pour voir comment un vol d'environ {flightLong} t se compare à une année d'émissions moyennes ailleurs."],
    ],
    faq: [
      ["Combien de CO₂ émet un vol ?", "Environ {flightLong} t par passager pour un long-courrier d'environ 9 000 km, {flightMed} t pour 2 500 km et {flightShort} t pour 750 km, avec les facteurs DESNZ."],
      ["Voler est-il pire que conduire ?", "Cela dépend de la distance, du remplissage et de la voiture. Notre guide les compare en détail."],
      ["Les traînées de condensation et autres effets comptent-ils ?", "Les facteurs précisent ce qu'ils incluent ; la page méthodologie donne la limite exacte."],
      ["La classe du siège change-t-elle le résultat ?", "Oui. Les cabines premium occupent plus d'espace, donc une plus grande part des émissions du vol leur est attribuée."],
      ["Comment réduire les émissions de vol ?", "Voler moins loin et moins souvent, prendre le train sur les trajets courts et regrouper les voyages. Les compensations ne sont pas comptées ici."],
    ],
  },
  "how-clean-is-my-electricity": {
    t: "Mon électricité est-elle propre ?",
    s: "L'électricité de votre pays est-elle propre ? CO₂ par kWh par pays",
    d: "Un kilowattheure porte {gridNo} g de CO₂ en Norvège et {gridPl} g en Pologne. Voyez la propreté du réseau de votre pays et ce que cela change pour votre empreinte.",
    a: "La même bouilloire peut avoir une empreinte très différente selon l'endroit où on la branche. En {gridYear}, un kilowattheure d'électricité portait environ {gridNo} g de CO₂ en Norvège, {gridFr} g en France et {gridPl} g en Pologne, contre environ {gridWorld} g en moyenne mondiale (Ember via Our World in Data). Soit environ {kettle} fois entre la plus propre et la plus sale de ces trois. Le calculateur s'ouvre sur l'étape logement.",
    sec: [
      ["Ce que signifie l'intensité du réseau", "L'intensité carbone est le CO₂ moyen émis par kilowattheure fourni par le réseau d'un pays sur une année. L'hydraulique, le nucléaire, l'éolien et le solaire sont bas ; le charbon est le plus haut. Elle fixe l'empreinte de tout ce que vous branchez, des pompes à chaleur et des voitures électriques.", "Vous ne pouvez guère la changer seul : fournisseur et politique nationale en décident."],
      ["Pays par pays", "Le tableau donne l'intensité du réseau en grammes de CO₂ par kWh de plusieurs pays en {gridYear}. Multipliez par votre consommation en kWh pour estimer les émissions de votre électricité."],
    ],
    faq: [
      ["Comment mesure-t-on l'intensité carbone de l'électricité ?", "Ember rassemble la production par combustible de chaque pays et la convertit en grammes de CO₂ par kWh, en moyenne annuelle."],
      ["Quels pays ont les réseaux les plus propres ?", "Ceux qui reposent surtout sur l'hydraulique, le nucléaire et les renouvelables, comme la Norvège ({gridNo} g) et la France ({gridFr} g)."],
      ["Un tarif vert change-t-il mon empreinte ?", "Seulement s'il ajoute une production propre nouvelle. Ce site utilise la moyenne nationale."],
      ["Pourquoi est-ce important pour les pompes à chaleur et les voitures électriques ?", "Les deux fonctionnent à l'électricité : leurs émissions suivent le réseau. Voir nos pages pompe à chaleur et voiture électrique."],
      ["À quelle fréquence les données sont-elles mises à jour ?", "Chaque année, avec l'année affichée sur chaque chiffre et un journal public des changements."],
    ],
  },
  "which-country-emits-most-per-person": {
    t: "Quel pays émet le plus de CO₂ par habitant ?",
    s: "Quel pays émet le plus de CO₂ par habitant ? Classement et contexte",
    d: "Le Qatar émet environ {qa} t de CO₂ par personne et par an, l'Inde {in} t. Les plus gros émetteurs par habitant, la différence avec les totaux et votre place.",
    a: "Par habitant, ce sont de petits pays riches producteurs d'énergies fossiles qui dominent. Le Qatar émet environ {qa} tonnes de CO₂ par personne et par an, bien au-dessus des États-Unis avec {us} t et de la Chine avec {cn} t, tandis que l'Inde émet {in} t. La moyenne mondiale est d'environ {world} t ({co2Year}, Global Carbon Project). Les classements par habitant et en total diffèrent fortement à cause de la population.",
    sec: [
      ["Par habitant, pas en total", "La Chine et les États-Unis émettent le plus en total, mais le classement par habitant est mené par de petites économies à gros secteur fossile et peu d'habitants. Aucune mesure n'est complète ; nous montrons les deux.", "Les chiffres de production comptent ce qui est émis dans les frontières ; ceux de consommation ajoutent ce qui est incorporé dans les importations. Ils peuvent raconter des histoires différentes."],
      ["Les cinq premiers et votre place", "Le tableau liste les cinq plus gros émetteurs par habitant du jeu de données. Ouvrez le calculateur pour comparer votre total à eux et à votre pays."],
    ],
    faq: [
      ["Quel pays émet le plus par habitant ?", "Dans les dernières données, de petits producteurs fossiles comme le Qatar, avec environ {qa} t, arrivent en tête."],
      ["Qui émet le plus en total ?", "La Chine et les États-Unis, en raison de la population et de l'industrie. Les totaux figurent sur chaque page pays."],
      ["Pourquoi les classements par habitant et en total diffèrent-ils ?", "Les chiffres par habitant divisent par la population : les grands pays reculent, les petits montent."],
      ["Les importations sont-elles incluses ?", "Le classement principal est fondé sur la production ; les pages pays montrent aussi les valeurs de consommation quand elles existent."],
      ["Comment se situe mon empreinte ?", "Utilisez le calculateur pour votre total et lisez-le face à la moyenne mondiale de {world} t."],
    ],
  },
};
