export const chemins = {
  accessibilite: '/accessibilite/',
  accueil: '/',
  confidentialite: '/confidentialite/',
  handicap: '/handicap/',
  installation: '/installation/',
  mentions: '/mentions-legales/',
  prix: '/prix/',
  seniors: '/seniors/',
} as const;

interface Lien {
  readonly href: string;
  readonly texte: string;
}

export const navigation: readonly Lien[] = [
  { href: chemins.accueil, texte: 'Accueil' },
  { href: chemins.handicap, texte: 'Handicap' },
  { href: chemins.seniors, texte: 'Seniors' },
  { href: chemins.installation, texte: "L'installation" },
  { href: chemins.prix, texte: 'Les prix' },
];

export const liensLegaux: readonly Lien[] = [
  { href: chemins.mentions, texte: 'Mentions légales' },
  { href: chemins.confidentialite, texte: 'Vos données' },
  { href: chemins.accessibilite, texte: 'Accessibilité' },
];
