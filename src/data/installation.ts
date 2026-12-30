import { depannageParMois } from '~/lib/prix';

/** Le métier en trois points, sur l'accueil. */
export const metier = [
  { texte: 'On regarde avec vous ce qui vous aiderait, et ce que vous avez déjà.', titre: 'On vient chez vous' },
  { texte: 'On pose, on règle, et on essaie tout avec vous.', titre: 'On installe' },
  { texte: 'Une question, une habitude qui change ? On ajuste.', titre: 'On reste là' },
] as const;

export const etapes = [
  {
    alt: 'Une maman au téléphone, son petit garçon joue à côté',
    texte:
      'Par téléphone ou par SMS, comme vous préférez. Vous racontez vos journées, on pose des questions simples. À la fin, vous savez ce qui est faisable.',
    titre: 'Le premier échange, gratuit',
  },
  {
    alt: 'La maison vue en coupe',
    texte: 'On vient voir les volets, le tableau électrique, les interrupteurs et le réseau. On note ce qui se garde.',
    titre: 'La visite chez vous',
  },
  {
    alt: "L'installatrice présente le projet à un couple, autour de la table",
    texte:
      'Un document lisible, pièce par pièce, avec le prix de chaque élément. Vous pouvez retirer, ajouter ou étaler.',
    titre: 'Le projet et le devis',
  },
  {
    alt: "L'installatrice pose un détecteur, un grand-père essaie l'interrupteur",
    texte: 'On installe proprement et on teste chaque commande avec vous. Pas de départ tant que tout ne répond pas.',
    titre: 'La pose',
  },
  {
    alt: 'La famille devant un film, lumière tamisée',
    texte:
      "Après quelques semaines, on fait le point. Volet trop tôt le dimanche ? C'est là que la maison devient vraiment la vôtre.",
    titre: 'Les réglages de la vraie vie',
  },
] as const;

/** Les engagements de l'entreprise : délais, pas d'abonnement, dépannage en option. */
export const engagements = [
  { texte: 'Vous nous contactez, et on vient chez vous dans le mois.', titre: 'Première visite dans le mois' },
  {
    texte: 'Une fois le devis accepté, on intervient dans le mois, selon notre agenda.',
    titre: 'Installation dans le mois',
  },
  {
    texte: `Vous payez l'installation, et c'est tout. Si vous en avez envie, vous pouvez ajouter le dépannage, pour ${depannageParMois}.`,
    titre: "Pas d'abonnement obligatoire",
  },
] as const;

type Besoin = 'confort' | 'economies' | 'proche' | 'securite';

export const filtresCapteurs = [
  { id: 'tout', nom: 'Tout voir' },
  { id: 'securite', nom: 'La sécurité' },
  { id: 'confort', nom: 'Le confort' },
  { id: 'economies', nom: 'Les économies' },
  { id: 'proche', nom: 'Un proche fragile' },
] as const;

interface Capteur {
  readonly besoins: readonly Besoin[];
  readonly nom: string;
  readonly texte: string;
}

export const capteurs = {
  chute: {
    besoins: ['proche', 'securite'],
    nom: 'Chute',
    texte: "Certains modèles repèrent une chute et alertent un proche, en plus du bouton d'appel d'urgence.",
  },
  co2: {
    besoins: ['confort'],
    nom: 'CO2',
    texte: 'Il vous dit quand aérer la chambre, le bureau ou la salle de jeux.',
  },
  consommation: {
    besoins: ['economies', 'securite'],
    nom: 'Électricité',
    texte: 'Lessive finie ? Fer resté branché ? La prise le sait et vous le dit.',
  },
  fuite: {
    besoins: ['securite'],
    nom: "Fuite d'eau",
    texte: "Sous l'évier ou le lave-linge. Il peut aussi faire couper l'eau.",
  },
  fumee: {
    besoins: ['securite', 'proche'],
    nom: 'Fumée',
    texte:
      "L'alarme sonne, les lumières clignotent, et l'oreiller peut vibrer si on entend mal. Vos proches sont prévenus.",
  },
  lit: {
    besoins: ['proche', 'confort'],
    nom: 'Lit ou fauteuil',
    texte: "Quelqu'un se lève la nuit : le chemin s'éclaire jusqu'aux toilettes.",
  },
  luminosite: {
    besoins: ['confort', 'economies'],
    nom: 'Lumière du jour',
    texte: "Les volets suivent le soleil, et les lampes s'adaptent au jour.",
  },
  monoxyde: {
    besoins: ['securite', 'proche'],
    nom: 'Monoxyde de carbone',
    texte: "À poser près d'une chaudière, d'un poêle ou d'une cheminée.",
  },
  mouvement: {
    besoins: ['confort', 'economies', 'proche'],
    nom: 'Mouvement',
    texte: "La lumière s'allume quand vous passez, et s'éteint derrière vous.",
  },
  ouverture: {
    besoins: ['securite', 'economies', 'proche'],
    nom: 'Porte et fenêtre',
    texte: 'Fenêtre ouverte ? Le chauffage se coupe. Porte ouverte la nuit ? Vous êtes prévenu.',
  },
  presence: {
    besoins: ['confort', 'proche'],
    nom: 'Présence',
    texte: 'Même assis sans bouger, vous êtes détecté. La lumière reste allumée.',
  },
  temperature: {
    besoins: ['confort', 'economies'],
    nom: 'Température, humidité',
    texte: 'Chaque pièce à la bonne chaleur. Après la douche, la ventilation accélère.',
  },
} as const satisfies Readonly<Record<string, Capteur>>;

export const gardes = [
  { texte: 'Ils marchent toujours à la main, même sans Internet.', titre: 'Vos interrupteurs' },
  { texte: "C'est la maison qui s'adapte, pas vous.", titre: 'Vos habitudes' },
  {
    texte: 'Pas de caméra sans votre accord, et vos données restent autant que possible chez vous.',
    titre: 'Votre intimité',
  },
  { texte: 'Des appareils de plusieurs marques, faciles à changer ou à compléter.', titre: 'Votre liberté' },
] as const;

export const franchises = [
  { texte: "S'il se lève à la main, il faut d'abord lui ajouter un moteur.", titre: 'Volet' },
  { texte: 'Il faut parfois le remettre à neuf.', titre: 'Vieux tableau électrique' },
  {
    texte: 'Certains ne redémarrent pas tout seuls. On les teste avec vous avant de décider.',
    titre: 'Appareils à écran tactile',
  },
  { texte: "Mieux vaut des solutions qu'on peut démonter en partant.", titre: 'Logement en location' },
] as const;
