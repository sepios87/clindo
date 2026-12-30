/** Les points à toucher sur la maison de l'accueil. */
export const reperes = [
  {
    jour: 'Trop de soleil ? Il se baisse tout seul et garde la fraîcheur.',
    nom: 'Le volet',
    nuit: 'Il est descendu tout seul au coucher du soleil.',
    x: 26,
    y: 27,
  },
  {
    jour: 'Préparé la veille, il coule quand vous vous levez.',
    nom: 'Le café',
    nuit: 'Rempli ce soir, il sera chaud demain matin.',
    x: 77,
    y: 25,
  },
  {
    jour: "Elle se déverrouille à la voix, au regard ou d'une pression.",
    nom: 'La serrure',
    nuit: 'Un oubli ? Elle vous le dit avant que vous dormiez.',
    x: 40,
    y: 75,
  },
  {
    jour: "Elle suit la lumière du jour et s'éteint quand vous sortez.",
    nom: 'La lumière',
    nuit: 'Chaude et douce le soir, pour préparer le sommeil.',
    x: 65,
    y: 42,
  },
  {
    jour: 'Quand les panneaux produisent trop, le chauffe-eau en profite.',
    nom: 'Le soleil',
    nuit: "L'eau chauffée au soleil sert encore ce soir.",
    x: 88,
    y: 34,
  },
  {
    jour: 'Déjà chaude au réveil, sans chauffer toute la nuit.',
    nom: 'La salle de bain',
    nuit: 'Un chemin lumineux guide vos pas sans éblouir.',
    x: 43,
    y: 30,
  },
] as const;

export const lumieres = [
  {
    alt: 'Le matin : le volet se lève, un homme boit son café',
    nom: 'Matin',
    texte: 'Elle monte doucement, comme un lever de soleil. Le corps se réveille sans sursaut.',
  },
  {
    alt: 'En journée : chambre baignée de soleil, une fillette fait coucou',
    nom: 'Jour',
    texte: 'Vive et claire, comme dehors. On voit bien, on reste en forme.',
  },
  {
    alt: 'Le soir : lampe chaude, une grand-mère lit au bord du lit',
    nom: 'Soir',
    texte: 'Chaude et basse. Elle dit au corps que la journée se termine.',
  },
  {
    alt: 'La nuit : volet fermé, une grand-mère dort',
    nom: 'Nuit',
    texte: 'Presque éteinte. Juste de quoi se repérer sans se réveiller.',
  },
] as const;

export const alertes = [
  {
    alt: 'De la fumée monte de la cuisine, un homme arrive avec un torchon',
    image: 'alerte-fumee',
    nom: 'Fumée',
    texte: "L'alarme sonne, les lumières clignotent, les volets s'ouvrent et vos proches sont prévenus.",
  },
  {
    alt: "Le détecteur posé près de la chaudière s'est allumé, une grand-mère ouvre la fenêtre",
    image: 'alerte-monoxyde',
    nom: 'Monoxyde',
    texte: "Ce gaz ne se voit pas et ne sent rien. Le détecteur sonne et vous dit d'aérer et de sortir.",
  },
  {
    alt: "De l'eau coule sous l'évier, un petit capteur posé au sol la détecte",
    image: 'alerte-fuite',
    nom: "Fuite d'eau",
    texte: "Dès les premières gouttes, l'arrivée d'eau se coupe et vous êtes prévenu.",
  },
] as const;

/** Trois cartes à bascule : l'état de départ, puis l'état après avoir appuyé. */
export const bascules = {
  air: {
    alt: "Une grand-mère dans son salon, un capteur mesure la qualité de l'air",
    apres: { bouton: 'Refermer la fenêtre', etat: 'Fenêtre ouverte : on respire !' },
    avant: { bouton: 'Ouvrir la fenêtre', etat: 'Fenêtre fermée : aérez un peu' },
    texte: 'Elle mesure le CO2 et vous dit quand aérer.',
    titre: "Un air plus sain, toute l'année",
  },
  bouton: {
    alt: 'Une chambre avec un gros bouton posé sur la commode',
    apres: { bouton: 'Bonjour', etat: "Volets, lumières, serrure : c'est fait" },
    avant: { bouton: 'Bonne nuit', etat: 'La lampe est encore allumée' },
    texte: 'Avant de dormir, une seule pression suffit.',
    titre: 'Un bouton, toute la maison',
  },
  camera: {
    alt: "L'entrée de la maison, avec une petite caméra sur la console",
    apres: { bouton: 'Je repars', etat: 'Vous êtes là : caméra coupée' },
    avant: { bouton: 'Je rentre', etat: 'Maison vide : elle veille' },
    texte: 'Elle veille en votre absence, puis se coupe.',
    titre: 'Une caméra qui sait se taire',
  },
} as const;
