import { depannageParMois } from '~/lib/prix';

/** Ce que dit le personnage avant qu'une question soit ouverte. */
export const bulleAccueil = 'Demandez-nous tout, même les petites choses.';

interface Question {
  readonly bulle: string;
  /** Le numéro du dessin (`SceneQuestions.astro`) : deux questions peuvent le partager. */
  readonly dessin: number;
  readonly question: string;
  readonly reponse: string;
}

export const questions: readonly Question[] = [
  {
    bulle: 'Vous payez une fois, et voilà.',
    dessin: 1,
    question: 'Y a-t-il un abonnement ?',
    reponse: `Non, pas d'abonnement obligatoire. Vous payez l'installation, et c'est tout. Si vous en avez envie, vous pouvez ajouter le dépannage, pour ${depannageParMois} : une aide à distance et une réponse sous 48 heures. Les visites chez vous se paient en plus.`,
  },
  {
    bulle: 'On vient vous voir dans le mois.',
    dessin: 0,
    question: 'Quand pouvez-vous venir ?',
    reponse:
      'La première visite se fait dans le mois. Une fois le devis accepté, on intervient aussi dans le mois, selon notre agenda.',
  },
  {
    bulle: 'Vos murs restent tranquilles, le plus souvent.',
    dessin: 2,
    question: 'Faut-il casser les murs ?',
    reponse:
      "Le plus souvent, non. Beaucoup d'appareils marchent sans fil, et les autres se cachent derrière vos interrupteurs. Si votre tableau électrique doit être remis à neuf, on vous le dit avant le devis.",
  },
  {
    bulle: "Sans Internet, l'essentiel continue.",
    dessin: 3,
    question: 'Et si Internet tombe en panne ?',
    reponse:
      "Vos interrupteurs et les boutons de vos volets marchent toujours à la main, comme avant. Les habitudes de la maison continuent aussi. Seules les commandes de loin, les messages envoyés aux proches, et parfois la voix, attendent le retour d'Internet.",
  },
  {
    bulle: 'Un petit appartement compte autant.',
    dessin: 4,
    question: 'Je suis locataire. Ça marche aussi ?',
    reponse:
      "Oui. On choisit des objets sans fil, qui se posent sans percer et que vous emportez en partant : une lampe qui s'allume quand vous rentrez, un capteur qui dit si la porte est bien fermée.",
  },
];
