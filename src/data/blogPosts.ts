import agriCover from '../assets/images/blog_agri_tech_1794688880434.jpg';
import ingaCover from '../assets/images/blog_inga_energy_1794688881864.jpg';
import congoCover from '../assets/images/blog_congo_canopy_1794688880518.jpg';

export type BlogPost = {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: "L'innovation technologique au service de l'agriculture en RDC",
    summary: "Comment les jeunes entrepreneurs congolais utilisent les drones et l'IA pour optimiser les récoltes et lutter contre l'insécurité alimentaire.",
    content: `
# L'innovation au cœur des champs

En République Démocratique du Congo, l'agriculture représente le pilier de l'économie, mais elle fait face à des défis structurels immenses. Cependant, une nouvelle génération d'entrepreneurs technologiques est en train de changer la donne.

## Les Drones : Les nouveaux gardiens des récoltes

Dans les régions du Kwilu et du Kongo Central, des drones équipés de capteurs multispectraux survolent de vastes étendues de plantations. Ces appareils permettent de :
* Analyser la santé des sols.
* Détecter précocement les maladies des plantes.
* Optimiser l'irrigation en identifiant les zones de stress hydrique.

Grâce à ces données, les agriculteurs peuvent augmenter leur rendement de près de 30% tout en réduisant l'utilisation de pesticides.

## L'Intelligence Artificielle pour la prédiction

Des startups kinoises développent des applications mobiles utilisant l'IA pour prédire les variations climatiques et conseiller les petits exploitants sur les périodes de semis idéales. Dans un pays où le changement climatique perturbe les cycles traditionnels, cet outil devient indispensable.

L'innovation n'est plus seulement une option, c'est la clé de l'autosuffisance alimentaire pour la RDC.
    `,
    date: "12 Mai 2026",
    category: "Technologie",
    readTime: "5 min",
    image: agriCover,
  },
  {
    id: '2',
    title: "Le potentiel de l'énergie hydroélectrique : Grand Inga",
    summary: "Zoom sur le projet Inga III et son impact potentiel sur l'électrification de l'Afrique Centrale et le développement industriel.",
    content: `
# Grand Inga : Le Géant Endormi

Le fleuve Congo possède le débit le plus puissant d'Afrique, et son potentiel hydroélectrique est estimé à 100 000 MW. Au cœur de ce potentiel se trouve le site d'Inga.

## Pourquoi Inga est-il crucial ?

Le déficit énergétique est l'un des plus grands freins au développement industriel de la RDC. Actuellement, moins de 15% de la population a accès à l'électricité. Le projet Inga III pourrait :
1. Fournir une énergie propre et abordable aux foyers congolais.
2. Propulser l'industrialisation minière dans le Katanga.
3. Exporter l'énergie vers les pays voisins, faisant de la RDC le "hub" énergétique de l'Afrique.

## Les défis du développement durable

Cependant, un tel projet doit être mené avec une rigueur écologique exemplaire. La préservation de l'écosystème fluvial et le respect des populations locales sont au centre des discussions avec les partenaires internationaux.

L'énergie hydroélectrique représente l'avenir vert de notre pays.
    `,
    date: "10 Mai 2026",
    category: "Énergie",
    readTime: "8 min",
    image: ingaCover,
  },
  {
    id: '3',
    title: "Préserver le Bassin du Congo : Enjeux et Solutions",
    summary: "Pourquoi la protection de la deuxième plus grande forêt tropicale du monde est une priorité absolue pour le climat mondial.",
    content: `
# Le Poumon de l'Afrique en Danger

Souvent éclipsée par l'Amazonie, la forêt du Bassin du Congo est pourtant le premier puits de carbone net au monde. Elle absorbe plus de CO2 qu'elle n'en émet, jouant un rôle vital dans la régulation du climat mondial.

## Une biodiversité unique à protéger

La forêt abrite des espèces endémiques telles que l'okapi, le gorille des plaines et le paon du Congo. La disparition de leur habitat due à la déforestation illégale menace l'équilibre de toute la région.

## Solutions et espoirs locaux

Pour protéger ce trésor, plusieurs initiatives voient le jour :
* **Agroforesterie** : Intégrer les arbres dans les systèmes agricoles pour éviter la déforestation de nouvelles parcelles.
* **Foyers améliorés** : Réduire la consommation de bois de chauffe dans les zones urbaines.
* **Crédits Carbone** : Monétiser la préservation de la forêt pour financer le développement local.

La protection du Bassin du Congo n'est pas seulement une affaire nationale, c'est une responsabilité planétaire.
    `,
    date: "08 Mai 2026",
    category: "Écologie",
    readTime: "6 min",
    image: congoCover,
  }
];
