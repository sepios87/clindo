/** Les façons de commander la maison. `calque` désigne le médaillon affiché dans la scène. */
export const commandes = [
  {
    calque: 'o0',
    description:
      "Des phrases choisies avec vous, courtes et faciles à dire. Un micro par pièce utile, et d'autres mots prévus si votre voix change.",
    icone: 'M22 5a6 6 0 0 1 6 6v10a6 6 0 0 1-12 0V11a6 6 0 0 1 6-6ZM9 20a13 13 0 0 0 26 0M22 33v7M15 40h14',
    id: 'voix',
    nom: 'La voix',
    serrure: "Vous dites « déverrouille la porte ». La serrure s'ouvre, votre visiteur n'a plus qu'à entrer.",
    titre: 'Vous le dites, la maison le fait.',
  },
  {
    calque: 'o1',
    description:
      'Vous utilisez déjà une tablette qui suit vos yeux ? On y ajoute la maison, après avoir vérifié que les deux marchent ensemble.',
    icone: 'M3 22s7-13 19-13 19 13 19 13-7 13-19 13S3 22 3 22ZM22 16a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z',
    id: 'regard',
    nom: 'Le regard',
    serrure: "Vous fixez la case « Serrure » sur votre écran. Un son discret confirme, et la serrure s'ouvre.",
    titre: 'Vos yeux deviennent la télécommande.',
  },
  {
    calque: 'o2',
    description:
      'Vous utilisez déjà un bouton adapté (un contacteur) ou un joystick, à la main, au pied, à la tête ou au menton ? On le relie à la maison, si les deux marchent ensemble.',
    icone: 'M8 30h28v8H8ZM14 30a8 8 0 0 1 16 0M22 5v10M17 11l5 5 5-5',
    id: 'contacteur',
    nom: 'Un appui léger',
    serrure: 'Les actions défilent à votre rythme. À « Serrure », une pression suffit.',
    titre: 'Une seule pression, même très légère.',
  },
  {
    calque: 'o5',
    description:
      "Large, bien visible, sans fil, à garder près de vous : au lit, dans le fauteuil, dans l'entrée. Idéal aussi pour les personnes âgées.",
    icone: 'M22 5a17 17 0 1 1 0 34 17 17 0 0 1 0-34ZM22 13a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z',
    id: 'bouton',
    nom: 'Un gros bouton',
    serrure: "Vous appuyez sur le bouton. La serrure se déverrouille et l'entrée s'allume.",
    titre: 'Un bouton, une action, zéro hésitation.',
  },
] as const;

export const evolution = [
  {
    calque: 'o0',
    moment: "Aujourd'hui",
    texte: '« Ouvre les volets », « éteins tout », « appelle Marie ». Les interrupteurs restent utilisables par tous.',
    titre: 'La voix',
  },
  {
    calque: 'o2',
    moment: 'Si la voix fatigue',
    texte:
      'Un petit appui, de la main, du pied ou de la tête, suffit pour lancer une action. Les habitudes de la maison ne changent pas.',
    titre: 'Un appui léger',
  },
  {
    calque: 'o1',
    moment: 'Plus tard',
    texte: 'La maison se commande avec les yeux, sur la même tablette que celle qui sert à parler.',
    titre: 'Le regard',
  },
] as const;

export const gestesRetrouves = [
  {
    texte: 'La serrure se déverrouille depuis le lit ou le fauteuil. Vous voyez qui sonne.',
    titre: 'Sortir et recevoir',
  },
  { texte: "Allumer, tamiser, éteindre, sans attendre que quelqu'un passe.", titre: 'Choisir sa lumière' },
  { texte: 'Chauffage, ventilateur et volets au degré près, même la nuit.', titre: 'Avoir chaud ou frais' },
  { texte: 'Télévision, musique, livres audio : vous lancez, vous changez.', titre: "Regarder ce qu'on veut" },
  { texte: "Un mot ou une pression prévient la pièce d'à côté ou un proche.", titre: 'Appeler' },
  { texte: 'Une heure tranquille chez soi, et un aidant qui souffle.', titre: 'Être un moment seul' },
] as const;

export const situations = [
  {
    alt: 'La nuit, une ligne de lumière guide une dame âgée dans le couloir',
    nuit: true,
    texte: "Le chemin s'éclaire tout seul, du lit aux toilettes.",
    titre: 'On se lève la nuit',
  },
  {
    alt: "De la fumée monte d'une casserole oubliée, une grand-mère vient la retirer",
    nuit: false,
    texte: "La fumée est détectée, l'alarme sonne et la famille est prévenue.",
    titre: 'Une casserole est oubliée',
  },
  {
    alt: 'Un grand-père parle à sa fille depuis son fauteuil, les mains libres',
    nuit: false,
    texte: 'Aucun volet ouvert à 10 h : un proche reçoit un message pour prendre des nouvelles.',
    titre: 'Le matin est trop calme',
  },
  {
    alt: 'Un grand-père appuie sur un gros bouton jaune près de la porte, sa femme à son bras',
    nuit: true,
    texte: 'Un gros bouton ferme les volets, éteint tout et verrouille la porte.',
    titre: "C'est l'heure de dormir",
  },
] as const;

/** Les alertes montrées en image sur la page Surdité. */
export const signauxPhares = [
  {
    alt: 'Une lampe clignote, un jeune homme sourd lève les yeux de son livre et voit le livreur sur un petit écran',
    scene: 'sonnette',
    texte: 'La lumière clignote, et vous voyez sur votre téléphone qui est à la porte.',
    titre: 'On sonne',
  },
  {
    alt: 'La nuit, un bébé pleure dans son lit ; une lampe clignote et sa maman sourde vient le prendre',
    scene: 'bebe',
    texte: 'La lumière clignote et votre oreiller vibre. Vous vous levez tout de suite, même la nuit.',
    titre: 'Bébé pleure',
  },
  {
    alt: 'La nuit, un détecteur repère de la fumée ; une lampe clignote, un disque vibre sous l’oreiller et une femme sourde se lève',
    scene: 'fumee-nuit',
    texte: "La lumière clignote et l'oreiller vibre, pour vous réveiller même la nuit.",
    titre: 'De la fumée',
  },
  {
    alt: 'Un chien aboie devant la porte ; une lampe clignote et son maître reçoit un message',
    scene: 'chien',
    texte: "La lumière clignote et vous recevez un message. Vous savez qu'il se passe quelque chose.",
    titre: 'Le chien aboie',
  },
] as const;

/** Ce que la domotique change pour une personne sourde ou malentendante. */
export const signaux = [
  { texte: "L'oreiller vibre à l'heure dite, puis la chambre s'éclaire doucement.", titre: 'Le réveil' },
  { texte: 'Une lampe clignote quand un proche vous appelle depuis une autre pièce.', titre: 'On vous appelle' },
  { texte: 'Four, lessive, porte restée ouverte : un message remplace le bip.', titre: 'Tout ce qui bipe' },
  { texte: 'Une lumière franche sur les visages, pour signer ou lire sur les lèvres.', titre: 'Se parler' },
] as const;
