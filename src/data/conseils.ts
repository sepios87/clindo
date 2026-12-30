/** Les grandes familles de solutions : chaque envie cochée dans la journée appartient à l'une d'elles. */
export type Brique = 'air' | 'commande' | 'energie' | 'lumiere' | 'ouvertures' | 'routines' | 'securite' | 'signal';

export interface Conseil {
  readonly texte: string;
  readonly titre: string;
}

export const briques: Readonly<Record<Brique, Conseil>> = {
  air: {
    texte: "Un petit appareil mesure l'air et vous dit quand ouvrir la fenêtre.",
    titre: 'Un air plus sain',
  },
  commande: {
    texte: 'Voix, regard, appui léger ou gros bouton : on part de ce que vous pouvez faire.',
    titre: 'Une commande qui vous convient',
  },
  energie: {
    texte:
      "Il baisse quand vous partez, s'arrête quand une fenêtre est ouverte et chauffe quand l'électricité coûte moins cher.",
    titre: 'Un chauffage qui se règle seul',
  },
  lumiere: {
    texte: 'Douce au réveil, vive à midi, chaude le soir : elle suit le soleil et aide à mieux dormir.',
    titre: 'Une lumière qui suit la journée',
  },
  ouvertures: {
    texte: "Des volets qui suivent l'heure ou la voix, et une serrure qui se déverrouille d'une pression.",
    titre: 'Volets et serrure sans effort',
  },
  routines: {
    texte: '« Je pars », « Bonne nuit », le café du matin : une phrase ou une heure, et tout suit.',
    titre: 'Une maison qui y pense pour vous',
  },
  securite: {
    texte:
      "Fumée, monoxyde de carbone, fuite d'eau, porte restée ouverte : la maison réagit et vous prévient, même loin.",
    titre: 'Une maison qui prévient',
  },
  signal: {
    texte: "Lumière qui clignote, message sur le téléphone, oreiller qui vibre : plus besoin d'entendre pour savoir.",
    titre: 'Des alertes qui se voient',
  },
};
