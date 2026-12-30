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
    bulle: 'On peut commencer par une seule pièce.',
    dessin: 1,
    question: 'Combien ça coûte ?',
    reponse:
      "On garde ce que vous avez déjà, en y ajoutant un petit capteur ou un petit module quand ça suffit. Vous payez les objets achetés au bon prix du marché, et la main-d'œuvre pour la pose et l'installation des logiciels. On peut commencer par une pièce, et vous recevez un devis détaillé avant toute décision.",
  },
  {
    bulle: 'Vous payez une fois, et voilà.',
    dessin: 1,
    question: 'Y a-t-il un abonnement ?',
    reponse:
      "Non, pas d'abonnement. Vous payez l'installation, et c'est tout. Si vous en avez envie, vous pouvez ajouter le dépannage, avec une mensualité.",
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
    bulle: 'Si vous savez appuyer, ça suffit.',
    dessin: 4,
    question: "Je n'y connais rien. C'est pour moi ?",
    reponse:
      "Surtout pour vous. Pas d'application obligatoire, pas de menu à apprendre, et vos interrupteurs restent à leur place.",
  },
  {
    bulle: 'Un petit appartement compte autant.',
    dessin: 0,
    question: 'Je suis locataire. Ça marche aussi ?',
    reponse:
      "Oui. On choisit des objets sans fil, qui se posent sans percer et que vous emportez en partant : une lampe qui s'allume quand vous rentrez, un capteur qui dit si la porte est bien fermée.",
  },
  {
    bulle: 'Faites ce qui vous plaît, on fait le reste.',
    dessin: 2,
    question: 'Est-ce que je peux le faire moi-même ?',
    reponse:
      "Une partie, oui : une ampoule ou une prise connectée se pose facilement. On peut s'occuper seulement du reste, comme les volets, les interrupteurs, et tout ce qui fait marcher vos objets ensemble.",
  },
  {
    bulle: 'Deux gaz, donc deux capteurs différents.',
    dessin: 5,
    question: "CO2 et monoxyde de carbone, c'est pareil ?",
    reponse:
      "Non. Le CO2 vient surtout de notre respiration : quand il monte, il faut ouvrir la fenêtre. Le monoxyde de carbone vient d'une chaudière ou d'un poêle qui brûle mal : on ne le voit pas, on ne le sent pas, et il peut tuer. Il faut deux capteurs différents.",
  },
];
