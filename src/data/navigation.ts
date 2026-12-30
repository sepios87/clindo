export const chemins = {
  accessibilite: '/accessibilite/',
  accueil: '/',
  confidentialite: '/confidentialite/',
  handicap: '/handicap-et-grand-age/',
  installation: '/installation/',
  mentions: '/mentions-legales/',
} as const;

interface Lien {
  readonly href: string;
  readonly texte: string;
}

export const navigation: readonly Lien[] = [
  { href: chemins.accueil, texte: 'Accueil' },
  { href: chemins.handicap, texte: 'Handicap et grand âge' },
  { href: chemins.installation, texte: "L'installation" },
];

export const liensLegaux: readonly Lien[] = [
  { href: chemins.mentions, texte: 'Mentions légales' },
  { href: chemins.confidentialite, texte: 'Vos données' },
  { href: chemins.accessibilite, texte: 'Accessibilité' },
];
