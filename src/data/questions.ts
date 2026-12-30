import { site } from './site';

const depart = site.prixDepart === '' ? '' : `, à partir de ${site.prixDepart}`;

/** Ce que dit le personnage avant qu'une question soit ouverte. */
export const bulleAccueil = 'Demandez-nous tout, même les petites choses.';

export const questions = [
  {
    bulle: 'On peut commencer par une seule pièce.',
    question: 'Combien ça coûte ?',
    reponse: `Ça dépend de vos envies et de ce que vous avez déjà. On peut commencer par une pièce${depart}, puis compléter. Vous recevez un devis détaillé avant toute décision.`,
  },
  {
    bulle: 'Vos murs restent tranquilles, le plus souvent.',
    question: 'Faut-il casser les murs ?',
    reponse:
      "Le plus souvent, non. Beaucoup d'appareils marchent sans fil, et les autres se cachent derrière vos interrupteurs. Si votre tableau électrique doit être remis à neuf, on vous le dit avant le devis.",
  },
  {
    bulle: "Sans Internet, l'essentiel continue.",
    question: 'Et si Internet tombe en panne ?',
    reponse:
      "L'essentiel continue de marcher : interrupteurs, volets, habitudes de la maison. Seules les commandes de loin, et parfois la voix, attendent le retour d'Internet.",
  },
  {
    bulle: 'Si vous savez appuyer, ça suffit.',
    question: "Je n'y connais rien. C'est pour moi ?",
    reponse:
      "Surtout pour vous. Pas d'application obligatoire, pas de menu à apprendre, et vos interrupteurs restent à leur place.",
  },
  {
    bulle: 'Deux gaz, donc deux capteurs différents.',
    question: "CO2 et monoxyde de carbone, c'est pareil ?",
    reponse:
      "Non. Le CO2 vient surtout de notre respiration : quand il monte, il faut ouvrir la fenêtre. Le monoxyde de carbone vient d'une chaudière ou d'un poêle qui brûle mal : on ne le voit pas, on ne le sent pas, et il peut tuer. Il faut deux capteurs différents.",
  },
] as const;
