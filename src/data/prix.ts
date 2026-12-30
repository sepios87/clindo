/** Comment le prix se calcule : les objets, plus notre travail, et tout est écrit dans le devis. */
export const prix = {
  devis: {
    alt: "L'installatrice présente le devis à un couple, autour de la table",
    texte: 'Le prix de chaque objet et de notre travail, écrit noir sur blanc avant toute décision.',
    titre: 'Votre devis',
  },
  objets: {
    texte:
      "On garde ce que vous avez déjà : souvent, un petit capteur suffit. Ce qu'il faut acheter vous est facturé au bon prix du marché.",
    titre: 'Les objets',
  },
  travail: {
    alt: "L'installatrice pose un détecteur, un grand-père essaie l'interrupteur",
    texte:
      "En plus des objets, vous payez seulement la main-d'œuvre : la pose chez vous et l'installation des logiciels.",
    titre: 'Notre travail',
  },
} as const;
