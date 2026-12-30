import type { Brique } from './conseils';

/** Pour qui la maison travaille : soi, un parent âgé, une personne à mobilité réduite, une personne sourde. */
export type Profil = 0 | 1 | 2 | 3;

interface Choix {
  readonly brique: Brique;
  readonly id: string;
  readonly texte: string;
}

interface MomentJournee {
  readonly alt: string;
  readonly choix: readonly [readonly Choix[], readonly Choix[], readonly Choix[], readonly Choix[]];
  readonly heure: string;
  readonly textes: readonly [string, string, string, string];
  readonly titre: string;
}

export const profils = ['Pour moi', 'Pour un parent âgé', 'Avec un handicap', 'Sourd ou malentendant'] as const;

export const journee: readonly MomentJournee[] = [
  {
    alt: 'La chambre au lever du jour',
    choix: [
      [
        { brique: 'lumiere', id: 'lever', texte: 'Me réveiller avec la lumière' },
        { brique: 'routines', id: 'cafe', texte: 'Trouver le café déjà chaud' },
        { brique: 'energie', id: 'sdb', texte: 'Entrer dans une salle de bain chaude' },
        { brique: 'routines', id: 'radio', texte: 'Lancer ma radio préférée' },
      ],
      [
        { brique: 'ouvertures', id: 'volet', texte: "Ouvrir les volets à l'heure habituelle" },
        { brique: 'routines', id: 'medic', texte: 'Rappeler les médicaments' },
        { brique: 'securite', id: 'nouvelles', texte: 'Me prévenir que tout va bien' },
        { brique: 'energie', id: 'sdb', texte: 'Chauffer la salle de bain à temps' },
      ],
      [
        { brique: 'commande', id: 'lever', texte: "Allumer la lumière d'un mot ou du regard" },
        { brique: 'commande', id: 'volet', texte: "Ouvrir les volets d'un appui léger" },
        { brique: 'commande', id: 'radio', texte: 'Mettre la radio à la voix' },
        { brique: 'energie', id: 'sdb', texte: 'Chauffer la salle de bain avant les soins' },
      ],
      [
        { brique: 'signal', id: 'vibreur', texte: "Faire vibrer l'oreiller à l'heure du réveil" },
        { brique: 'lumiere', id: 'lever', texte: 'Me réveiller avec la lumière' },
        { brique: 'ouvertures', id: 'volet', texte: 'Ouvrir les volets à mon heure' },
        { brique: 'routines', id: 'cafe', texte: 'Trouver le café déjà chaud' },
      ],
    ],
    heure: '7 h',
    textes: [
      'Vous dormez encore. Choisissez ce que la maison prépare pendant ce temps.',
      'Un réveil doux pour votre parent, et un signe rassurant pour vous.',
      "La chambre se réveille sans attendre que quelqu'un vienne aider.",
      "Se réveiller à l'heure, sans rien avoir à entendre.",
    ],
    titre: 'La maison se lève avant vous',
  },
  {
    alt: "L'entrée de la maison",
    choix: [
      [
        { brique: 'routines', id: 'jepars', texte: 'Tout éteindre quand je pars' },
        { brique: 'securite', id: 'verrou', texte: 'Verrouiller la porte derrière moi' },
        { brique: 'energie', id: 'chauffage', texte: 'Baisser le chauffage en mon absence' },
        { brique: 'securite', id: 'colis', texte: "M'avertir quand un colis arrive" },
      ],
      [
        { brique: 'securite', id: 'sonnette', texte: "Voir qui sonne avant d'ouvrir" },
        { brique: 'ouvertures', id: 'porte', texte: 'Déverrouiller la porte sans se lever' },
        { brique: 'ouvertures', id: 'aide', texte: "Déverrouiller pour l'aide à domicile" },
        { brique: 'signal', id: 'flash-e', texte: 'Faire clignoter la lumière quand on sonne' },
      ],
      [
        { brique: 'commande', id: 'porte', texte: 'Déverrouiller à la voix ou au regard' },
        { brique: 'lumiere', id: 'entree', texte: "Éclairer l'entrée à mon passage" },
        { brique: 'securite', id: 'sonnette', texte: 'Voir et parler à la personne qui sonne' },
        { brique: 'ouvertures', id: 'verrou', texte: 'Verrouiller sans toucher la clé' },
      ],
      [
        { brique: 'signal', id: 'flash-e', texte: 'Faire clignoter la lumière quand on sonne' },
        { brique: 'signal', id: 'sonnette', texte: 'Voir sur mon téléphone qui est à la porte' },
        { brique: 'signal', id: 'colis', texte: 'Recevoir un message quand un colis arrive' },
        { brique: 'ouvertures', id: 'verrou', texte: 'Verrouiller la porte derrière moi' },
      ],
    ],
    heure: '9 h 30',
    textes: [
      'Vous partez. La maison verrouille derrière vous et surveille le reste.',
      "On sonne à la porte. Votre parent sait qui c'est avant de se lever.",
      "La serrure s'ouvre d'un mot ou d'un appui léger. Plus de clé à tourner.",
      "On sonne ? La lumière clignote, et vous voyez qui c'est.",
    ],
    titre: 'On sort, on reçoit, sans y penser',
  },
  {
    alt: "Le salon dans l'après-midi",
    choix: [
      [
        { brique: 'ouvertures', id: 'chaleur', texte: 'Baisser les volets quand il fait chaud' },
        { brique: 'energie', id: 'solaire', texte: "Chauffer l'eau avec le soleil" },
        { brique: 'routines', id: 'linge', texte: 'Me dire quand la lessive est finie' },
        { brique: 'air', id: 'air', texte: 'Savoir quand ouvrir la fenêtre' },
      ],
      [
        { brique: 'ouvertures', id: 'chaleur', texte: 'Garder le salon au frais' },
        { brique: 'routines', id: 'boire', texte: "Rappeler de boire un verre d'eau" },
        { brique: 'commande', id: 'appel', texte: 'Appeler la famille en vidéo, sans menu' },
        { brique: 'air', id: 'air', texte: "Vérifier que l'air est sain" },
      ],
      [
        { brique: 'commande', id: 'vent', texte: "Lancer le ventilateur d'un appui léger" },
        { brique: 'ouvertures', id: 'chaleur', texte: 'Baisser les volets quand il fait chaud' },
        { brique: 'commande', id: 'livre', texte: 'Écouter un livre ou de la musique' },
        { brique: 'commande', id: 'appel', texte: 'Appeler un proche en vidéo' },
      ],
      [
        { brique: 'signal', id: 'linge', texte: 'Recevoir un message quand la lessive est finie' },
        { brique: 'commande', id: 'appel', texte: 'Appeler en vidéo pour signer' },
        { brique: 'signal', id: 'chien', texte: 'Me prévenir quand le chien aboie' },
        { brique: 'ouvertures', id: 'chaleur', texte: 'Baisser les volets quand il fait chaud' },
      ],
    ],
    heure: '14 h',
    textes: [
      'Chaleur, lessive, eau chaude : autant de choses à ne plus surveiller.',
      'Une maison fraîche, un air sain, et la famille à portée de main.',
      'Température, air, musique : vous réglez la pièce sans demander.',
      "Tout ce qui bipe d'habitude s'affiche ou s'allume.",
    ],
    titre: 'Elle travaille, vous faites autre chose',
  },
  {
    alt: 'Le salon le soir',
    choix: [
      [
        { brique: 'routines', id: 'cinema', texte: 'Lancer une ambiance cinéma' },
        { brique: 'lumiere', id: 'lampe-s', texte: 'Passer en lumière douce' },
        { brique: 'securite', id: 'plaque', texte: 'Prévenir si une plaque reste allumée' },
        { brique: 'signal', id: 'flash-s', texte: 'Une lampe qui clignote au lieu de la sonnette' },
      ],
      [
        { brique: 'lumiere', id: 'lampe-s', texte: 'Allumer une lumière douce' },
        { brique: 'commande', id: 'cinema', texte: 'Lancer la télé avec un seul bouton' },
        { brique: 'securite', id: 'plaque', texte: 'Prévenir si une plaque reste allumée' },
        { brique: 'commande', id: 'appel', texte: 'Dire bonsoir en vidéo' },
      ],
      [
        { brique: 'commande', id: 'cinema', texte: 'Lancer un film sans télécommande' },
        { brique: 'commande', id: 'lampe-s', texte: 'Régler la lumière du regard' },
        { brique: 'securite', id: 'plaque', texte: 'Prévenir si une plaque reste allumée' },
        { brique: 'commande', id: 'livre', texte: 'Choisir ma musique' },
      ],
      [
        { brique: 'signal', id: 'flash-s', texte: "Faire clignoter une lampe quand on m'appelle" },
        { brique: 'lumiere', id: 'lampe-s', texte: 'Bien éclairer le salon pour signer' },
        { brique: 'routines', id: 'cinema', texte: 'Lancer un film avec les sous-titres' },
        { brique: 'signal', id: 'plaque', texte: 'Recevoir un message si une plaque reste allumée' },
      ],
    ],
    heure: '19 h 30',
    textes: [
      "C'est le moment de se retrouver. La maison met l'ambiance et vous prévient si la cuisine chauffe encore.",
      'Une lumière reposante, et une alerte si une plaque reste allumée.',
      'Film, son, lumière : tout se lance depuis le fauteuil ou le lit.',
      'Une bonne lumière pour se parler, et une lampe qui vous fait signe.',
    ],
    titre: 'La lumière baisse, vous vous posez',
  },
  {
    alt: 'La chambre la nuit',
    choix: [
      [
        { brique: 'routines', id: 'bonnenuit', texte: 'Tout fermer en disant « bonne nuit »' },
        { brique: 'securite', id: 'fumee', texte: 'Surveiller fumée et monoxyde' },
        { brique: 'securite', id: 'fuite', texte: "Stopper une fuite d'eau" },
        { brique: 'lumiere', id: 'chemin', texte: 'Éclairer le chemin vers la salle de bain' },
      ],
      [
        { brique: 'lumiere', id: 'chemin', texte: 'Éclairer le sol quand on se lève' },
        { brique: 'commande', id: 'bouton', texte: "Appeler à l'aide d'une pression" },
        { brique: 'securite', id: 'fumee', texte: 'Surveiller fumée et monoxyde' },
        { brique: 'routines', id: 'bonnenuit', texte: 'Tout fermer avec un seul bouton' },
      ],
      [
        { brique: 'commande', id: 'bouton', texte: "Appeler quelqu'un d'une pression" },
        { brique: 'commande', id: 'bonnenuit', texte: 'Tout fermer en disant « bonne nuit »' },
        { brique: 'energie', id: 'chaud', texte: 'Garder la chambre à 19 °C' },
        { brique: 'securite', id: 'fumee', texte: 'Surveiller fumée et monoxyde' },
      ],
      [
        { brique: 'signal', id: 'bebe', texte: 'Me réveiller quand bébé pleure' },
        { brique: 'signal', id: 'fumee-v', texte: 'Fumée : lumière qui clignote, oreiller qui vibre' },
        { brique: 'lumiere', id: 'chemin', texte: 'Éclairer le chemin vers la salle de bain' },
        { brique: 'routines', id: 'bonnenuit', texte: 'Tout fermer avec un seul bouton' },
      ],
    ],
    heure: '23 h',
    textes: [
      'Un mot, et la maison fait le tour à votre place.',
      "Se lever la nuit sans chercher l'interrupteur, et ne jamais être seul.",
      'Un mot, un regard ou une pression suffit pour appeler ou tout éteindre.',
      'Même les yeux fermés, vous êtes prévenu en cas de danger.',
    ],
    titre: 'Elle veille, vous dormez',
  },
];

interface Effet {
  /** Ce que la maison raconte quand l'effet se produit. */
  readonly legende: string;
  /** Centre du cadrage, dans le repère de la scène. */
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
}

export const effets: Readonly<Record<string, Effet>> = {
  aide: { legende: "Serrure déverrouillée : l'aide à domicile peut entrer.", x: 560, y: 480, zoom: 0.98 },
  air: { legende: "Le CO2 est bas, l'air est bon.", x: 2440, y: 580, zoom: 1.3 },
  appel: { legende: 'La famille apparaît en vidéo.', x: 2140, y: 480, zoom: 1.02 },
  bebe: { legende: "Bébé pleure : la lumière clignote et l'oreiller vibre.", x: 5780, y: 480, zoom: 1.06 },
  boire: { legende: "C'est l'heure d'un verre d'eau.", x: 2380, y: 600, zoom: 1.35 },
  bonnenuit: { legende: 'Volets fermés, porte verrouillée, lumières éteintes.', x: 5820, y: 480, zoom: 0.98 },
  bouton: { legende: "Une pression, et quelqu'un arrive.", x: 5640, y: 560, zoom: 1.02 },
  cafe: { legende: 'Le café coule avant que vous arriviez.', x: 3060, y: 440, zoom: 1.5 },
  chaleur: { legende: 'Les volets descendent, le salon reste frais.', x: 1900, y: 480, zoom: 0.98 },
  chaud: { legende: 'La chambre reste à 19 °C.', x: 5640, y: 500, zoom: 1.2 },
  chauffage: { legende: 'Le chauffage descend à 16 °C.', x: 660, y: 520, zoom: 1.3 },
  chemin: { legende: "Le sol s'éclaire, sans éblouir.", x: 5250, y: 500, zoom: 0.95 },
  chien: { legende: 'Le chien aboie : la lampe clignote, vous recevez un message.', x: 1900, y: 480, zoom: 1.06 },
  cinema: { legende: 'Lumière tamisée, le film commence.', x: 2060, y: 480, zoom: 0.95 },
  colis: { legende: "Un colis vient d'arriver.", x: -440, y: 640, zoom: 1.05 },
  entree: { legende: "L'entrée s'éclaire à votre passage.", x: 820, y: 480, zoom: 0.98 },
  'flash-e': { legende: "On sonne : la lumière de l'entrée clignote.", x: 760, y: 440, zoom: 1 },
  'flash-s': { legende: 'La lampe clignote : on sonne ou on vous appelle.', x: 1880, y: 480, zoom: 1 },
  fuite: { legende: "Fuite repérée : l'eau est coupée.", x: 3020, y: 640, zoom: 1.3 },
  fumee: { legende: 'Fumée et monoxyde : rien à signaler.', x: 5720, y: 330, zoom: 1.3 },
  'fumee-v': { legende: "Fumée : la lumière clignote et l'oreiller vibre.", x: 5560, y: 480, zoom: 1.06 },
  jepars: { legende: 'Lumières et appareils éteints.', x: 660, y: 480, zoom: 0.95 },
  'lampe-s': { legende: 'La lumière devient chaude et reposante.', x: 1880, y: 480, zoom: 1 },
  lever: { legende: 'La lumière monte doucement, comme un lever de soleil.', x: 5560, y: 590, zoom: 1.12 },
  linge: { legende: 'La lessive est terminée.', x: 3010, y: 600, zoom: 1.35 },
  livre: { legende: 'La lecture reprend où vous étiez.', x: 2300, y: 600, zoom: 1.2 },
  medic: { legende: 'Le pilulier rappelle la prise du matin.', x: 6160, y: 580, zoom: 1.4 },
  nouvelles: { legende: 'Vous recevez un message : « Tout va bien. »', x: 6060, y: 460, zoom: 1.05 },
  plaque: { legende: 'Une plaque est restée allumée : vous recevez une alerte.', x: 3700, y: 380, zoom: 1.25 },
  porte: { legende: 'Serrure déverrouillée, sans toucher la clé.', x: 560, y: 480, zoom: 0.98 },
  radio: { legende: 'La radio démarre, au volume que vous aimez.', x: 6260, y: 580, zoom: 1.4 },
  sdb: { legende: 'La salle de bain est déjà chaude.', x: 4560, y: 500, zoom: 1.2 },
  solaire: { legende: "Le surplus de soleil chauffe l'eau.", x: 4300, y: -40, zoom: 0.62 },
  sonnette: { legende: 'Votre petite-fille est à la porte.', x: 680, y: 440, zoom: 1.15 },
  vent: { legende: "Le ventilateur démarre, l'air circule.", x: 1840, y: 440, zoom: 1.1 },
  verrou: { legende: 'La porte est verrouillée.', x: 520, y: 480, zoom: 1.05 },
  vibreur: { legende: "L'oreiller vibre doucement : c'est l'heure.", x: 5560, y: 640, zoom: 1.2 },
  volet: { legende: 'Les volets se lèvent tout seuls.', x: 5900, y: 480, zoom: 1.1 },
};
