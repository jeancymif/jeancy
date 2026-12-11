
export type Question = {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
};

export const CONTEST_QUESTIONS: Question[] = [
  // --- CULTURE GÉNÉRALE RDC ---
  { id: 1, text: "Quelle est la capitale politique de la RDC ?", options: ["Kinshasa", "Lubumbashi", "Goma", "Matadi"], correctAnswer: 0 },
  { id: 2, text: "Quel fleuve traverse la RDC d'est en ouest ?", options: ["Le Nil", "Le Fleuve Congo", "Le Zambèze", "Le Niger"], correctAnswer: 1 },
  { id: 3, text: "Quelle est la monnaie officielle en circulation en RDC ?", options: ["Le Shilling", "Le Franc Congolais", "Le Kwacha", "Le CFA"], correctAnswer: 1 },
  { id: 4, text: "Dans quelle province se trouve la ville de Lubumbashi ?", options: ["Kasaï", "Haut-Katanga", "Nord-Kivu", "Equateur"], correctAnswer: 1 },
  { id: 5, text: "Quel célèbre volcan se trouve près de la ville de Goma ?", options: ["Mont Kilimandjaro", "Nyiragongo", "Mont Cameroun", "Mont Stanley"], correctAnswer: 1 },
  { id: 6, text: "L'hymne national de la RDC s'appelle...", options: ["La Congolaise", "Debout Congolais", "Le Chant du Peuple", "L'Unité"], correctAnswer: 1 },
  { id: 7, text: "Quelle est la forêt tropicale la plus vaste de RDC ?", options: ["Forêt d'Ituri", "Forêt du Bassin du Congo", "Forêt de Mayombe", "Forêt Équatoriale"], correctAnswer: 1 },
  { id: 8, text: "Quel lac sépare la RDC de la Zambie ?", options: ["Lac Kivu", "Lac Tanganyika", "Lac Édouard", "Lac Moero"], correctAnswer: 3 },
  { id: 9, text: "Quel barrage hydroélectrique majeur est situé sur le fleuve Congo ?", options: ["Barrage d'Assouan", "Barrages d'Inga", "Barrage de la Renaissance", "Barrage de Kariba"], correctAnswer: 1 },
  { id: 10, text: "Quelle ville est le principal port maritime de la RDC ?", options: ["Kalemie", "Boma", "Matadi", "Muanda"], correctAnswer: 2 },
  { id: 11, text: "Quel parc national est célèbre pour ses gorilles de montagne ?", options: ["Virunga", "Garamba", "Salonga", "Upemba"], correctAnswer: 0 },
  { id: 12, text: "Quel est le point culminant de la RDC ?", options: ["Mont Kilimandjaro", "Pic Marguerite (Mont Stanley)", "Mont Karisimbi", "Mont Elgon"], correctAnswer: 1 },

  // --- DÉVELOPPEMENT DURABLE ---
  { id: 21, text: "Pourquoi le bassin du Congo est-il appelé le 'deuxième poumon' de la Terre ?", options: ["Pour son industrie minière", "Pour sa capacité d'absorption du CO2", "Pour sa production de pétrole", "Pour ses vents"], correctAnswer: 1 },
  { id: 22, text: "Qu'est-ce que l'énergie propre ?", options: ["Énergie sans poussière", "Énergie qui n'émet pas de polluants ou de gaz à effet de serre", "Énergie gratuite", "Énergie produite manuellement"], correctAnswer: 1 },
  { id: 23, text: "Comment appelle-t-on le recyclage des déchets organiques ?", options: ["Incinération", "Compostage", "Filtration", "Distillation"], correctAnswer: 1 },
  { id: 24, text: "Quel minerais de la RDC est crucial pour les batteries des voitures électriques ?", options: ["Or", "Cobalt", "Diamant", "Fer"], correctAnswer: 1 },
  { id: 25, text: "Quel est le principal avantage de l'énergie solaire en RDC ?", options: ["Elle fonctionne la nuit", "L'ensoleillement est abondant toute l'année", "Elle ne coûte rien à installer", "Elle produit de l'eau"], correctAnswer: 1 },
  { id: 26, text: "La lutte contre la déforestation aide à ...", options: ["Augmenter la température", "Réduire le réchauffement climatique", "Vendre plus de bois", "Créer des déserts"], correctAnswer: 1 },
  { id: 27, text: "Qu'est-ce que l'économie circulaire ?", options: ["Une économie qui tourne en rond", "Un système de gaspillage", "Un modèle de production et de consommation qui limite le gaspillage", "La vente de disques"], correctAnswer: 2 },
  { id: 28, text: "Quel est l'objectif du développement durable ?", options: ["S'enrichir rapidement", "Satisfaire les besoins actuels sans compromettre le futur", "Construire uniquement des gratte-ciels", "Exporter toutes les ressources"], correctAnswer: 1 },

  // --- VIE QUOTIDIENNE ET SOLUTIONS LOCALES ---
  { id: 41, text: "Quel service est utilisé pour envoyer de l'argent par téléphone en RDC ?", options: ["Virement bancaire", "Mobile Money", "Mandat postal", "Lettre recommandée"], correctAnswer: 1 },
  { id: 42, text: "Comment appelle-t-on souvent les taxi-motos à Kinshasa ?", options: ["Boda-boda", "Wewa", "Okada", "Pousse-pousse"], correctAnswer: 1 },
  { id: 43, text: "Quelle solution locale aide à éclairer les zones sans électricité ?", options: ["Bougies uniquement", "Kits solaires domestiques", "Générateurs à charbon", "Lampadaires à huile"], correctAnswer: 1 },
  { id: 44, text: "Quel plat à base de feuilles de manioc est emblématique en RDC ?", options: ["Le Pondu", "Le Fufu", "La Chikwangue", "Le Ndole"], correctAnswer: 0 },
  { id: 45, text: "Quel matériau recyclé est parfois utilisé localement pour faire des pavés ?", options: ["Le papier", "Le plastique", "Le coton", "L'herbe"], correctAnswer: 1 },
  { id: 46, text: "Pour économiser l'eau, que devrait-on installer chez soi ?", options: ["Un robinet qui fuit", "Un récupérateur d'eau de pluie", "Une piscine", "Une cascade"], correctAnswer: 1 },
  { id: 47, text: "Quelle langue nationale est la plus parlée à Kinshasa ?", options: ["Tshiluba", "Swahili", "Lingala", "Kikongo"], correctAnswer: 2 },
  { id: 48, text: "Qu'est-ce qu'une coopérative agricole ?", options: ["Un champ abandonné", "Un regroupement d'agriculteurs pour partager les ressources", "Une usine de plastique", "Une banque"], correctAnswer: 1 },
  { id: 49, text: "Comment appelle-t-on le transport fluvial informel sur le fleuve Congo ?", options: ["Bateaux de croisière", "Baleinières", "Yachts", "Gondoles"], correctAnswer: 1 },
  { id: 50, text: "Quelle invention kinoise célèbre régule le trafic routier ?", options: ["Le drone policier", "Le robot-roulage", "Le tunnel sous-terrain", "Le téléphérique"], correctAnswer: 1 },

  // --- AJOUTS SUPPLÉMENTAIRES POUR DIVERSITÉ ---
  { id: 60, text: "Quel pays partage la plus longue frontière avec la RDC ?", options: ["Congo-Brazzaville", "Angola", "Zambie", "Soudan du Sud"], correctAnswer: 1 },
  { id: 61, text: "Quelle ville est surnommée 'Ville Fraternelle' ?", options: ["Goma", "Likasi", "Bukavu", "Tshikapa"], correctAnswer: 1 },
  { id: 62, text: "Dans quelle ville se trouve l'Académie des Beaux-Arts ?", options: ["Lubumbashi", "Kinshasa", "Kisangani", "Mbandaka"], correctAnswer: 1 },
  { id: 63, text: "Quel instrument de musique est central dans la rumba congolaise ?", options: ["Le piano", "La guitare électrique", "Le saxophone", "La flûte"], correctAnswer: 1 },
  { id: 64, text: "Qui était Papa Wemba ?", options: ["Un homme politique", "Un musicien et roi de la sape", "Un footballeur", "Un architecte"], correctAnswer: 1 },
  { id: 65, text: "Quel minerai sert à fabriquer des processeurs ?", options: ["Quartz", "Coltan", "Sel", "Charbon"], correctAnswer: 1 },
  { id: 66, text: "Le fleuve Congo est le ___ le plus profond au monde.", options: ["Premier", "Deuxième", "Troisième", "Dixième"], correctAnswer: 0 },
  { id: 67, text: "Quelle province est célèbre pour son bois d'œuvre ?", options: ["Tshuapa", "Equateur", "Bas-Uele", "Toutes ces réponses"], correctAnswer: 3 },
  { id: 68, text: "Quelle organisation gère le parc des Virunga ?", options: ["ICCN", "UNESCO", "SNHU", "MINUSCO"], correctAnswer: 0 },
  { id: 69, text: "Quel est le rôle du barrage d'Inga ?", options: ["Irrigation", "Production d'électricité", "Pont pour voitures", "Élevage de poissons"], correctAnswer: 1 },
  { id: 70, text: "Quel est le nom du port en eau profonde en projet ?", options: ["Port de Matadi", "Port de Banana", "Port de Boma", "Port de Kinshasa"], correctAnswer: 1 },
  { id: 71, text: "La monnaie 'Maka' circulait autrefois dans quelle région ?", options: ["Lualaba", "Kasaï", "Congo-Central", "Grand Kivu"], correctAnswer: 1 },
  { id: 72, text: "En quelle année la RDC a-t-elle obtenu son indépendance ?", options: ["1950", "1960", "1970", "1980"], correctAnswer: 1 },
  { id: 73, text: "Qui a écrit les paroles de 'Debout Congolais' ?", options: ["Patrice Lumumba", "Simon Kimbangu", "Simon-Pierre Boka", "Joseph Kasa-Vubu"], correctAnswer: 2 },
  { id: 74, text: "Quel animal est le symbole national présent sur les armoiries ?", options: ["Le Lion", "Le Léopard", "L'Éléphant", "Le Gorille"], correctAnswer: 1 },
  { id: 75, text: "Quelle est la superficie approximative de la RDC ?", options: ["2,3 millions de km²", "1,5 million de km²", "3,2 millions de km²", "5,4 millions de km²"], correctAnswer: 0 },
];
