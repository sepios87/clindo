/** Page « Les prix » : ce qu'on paie, pourquoi, et comment on arrive au devis. */
/** L'exemple chiffré : trois envies, celles que montre l'image. */
export const exemple: ReadonlySet<string> = new Set(['chauffage', 'lumiere', 'serrure']);

export const chemin = [
  {
    texte: 'Par téléphone ou par SMS. Vous racontez votre journée, on vous dit ce qui est possible.',
    titre: 'On en parle',
  },
  { texte: 'Dans le mois, chez vous. On regarde ce que vous avez et ce qui peut resservir.', titre: 'On vient voir' },
  {
    texte: 'Gratuit, avec le prix de chaque élément. Vous pouvez retirer, ajouter ou étaler.',
    titre: 'Vous recevez le devis',
  },
  {
    texte: 'Rien ne commence sans votre accord. Ensuite, on intervient dans le mois, selon notre agenda.',
    titre: 'Vous décidez',
  },
] as const;

export const variations = [
  {
    points: [
      "Des objets déjà connectés, que l'on réutilise",
      'Une seule pièce pour commencer',
      'Une aide, selon votre âge ou votre situation',
    ],
    titre: 'Ce qui le fait baisser',
  },
  {
    points: [
      'Plus de pièces à équiper',
      'Un vieux tableau électrique à remettre à neuf',
      'Une commande au regard, au joystick ou par un appui léger',
    ],
    titre: 'Ce qui le fait monter',
  },
] as const;
