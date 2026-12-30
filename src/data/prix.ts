/** Le petit test « Combien ça coûte ? », et le dépannage. Ce sont les seuls montants du site : tout le reste se met à jour. */

/** Une fourchette en euros, objets et pose compris. */
export interface Fourchette {
  readonly max: number;
  readonly min: number;
}

/** Une envie de tous les jours, jamais un objet : on montre ce qu'on y gagne. */
export interface Idee extends Fourchette {
  /** Les objets comptés dans le prix, écrits sous le montant. */
  readonly compte: string;
  /** Ce qui se passe à la maison quand cette envie est choisie seule. */
  readonly effet: string;
  readonly id: string;
  readonly nom: string;
  /** Ce qu'elle ajoute au soir, avec les autres. La voix n'a rien à ajouter : c'est elle qui lance tout. */
  readonly soir?: string;
}

/**
 * Repères : 50 € de l'heure, déplacement proche compris, et le prix courant des objets.
 */

/** Compté une fois par installation : la route, la préparation et les explications. */
export const base: Fourchette = { max: 150, min: 100 };

/** Compté dès la deuxième idée : le petit boîtier qui fait marcher les objets ensemble, et ses réglages. */
export const ensemble: Fourchette = { max: 250, min: 150 };

export const VOIX = 'voix';

export const idees: readonly Idee[] = [
  {
    compte: '3 pièces éclairées',
    effet: "La lumière s'allume sur votre passage, toute douce la nuit, puis s'éteint derrière vous.",
    id: 'lumiere',
    max: 350,
    min: 200,
    nom: 'Ne plus marcher dans le noir',
    soir: "les lumières s'éteignent",
  },
  {
    compte: "la serrure d'entrée",
    effet: 'La porte se verrouille derrière vous, et votre téléphone vous le confirme.',
    id: 'serrure',
    max: 450,
    min: 250,
    nom: "Partir l'esprit tranquille",
    soir: 'la porte se verrouille',
  },
  {
    compte: '3 radiateurs',
    effet: 'Le chauffage baisse quand vous partez, et remonte juste avant votre retour.',
    id: 'chauffage',
    max: 400,
    min: 250,
    nom: "Chauffer juste ce qu'il faut",
    soir: 'le chauffage baisse',
  },
  {
    compte: '3 ou 4 petits capteurs',
    effet: "Une fuite d'eau, de la fumée, une fenêtre restée ouverte : votre téléphone vous prévient.",
    id: 'capteurs',
    max: 250,
    min: 150,
    nom: 'Être prévenu à temps',
    soir: 'les capteurs veillent',
  },
  {
    compte: 'une lampe et la cafetière',
    effet: 'La lumière monte doucement, et le café coule quand vous arrivez dans la cuisine.',
    id: 'reveil',
    max: 200,
    min: 150,
    nom: 'Me réveiller en douceur',
    soir: 'le café est prêt pour demain',
  },
  {
    compte: 'une enceinte',
    effet: 'Vous le dites, et la maison le fait.',
    id: VOIX,
    max: 200,
    min: 150,
    nom: "Tout faire d'un mot",
  },
];

/** Le dépannage, en option : jamais obligatoire. Les visites sur place se paient en plus. */
export const depannage = {
  mensualite: { max: 15, min: 10 },
} as const;
