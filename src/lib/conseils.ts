import { type Brique, briques, type Conseil } from '~/data/conseils';
import { journee, type Profil } from '~/data/journee';

import type { Envie } from './monde';

const NOMBRE_CONSEILS = 3;
const POIDS_ENVIE = 1.5;
const POIDS_PROFIL = 2;

/** Conseils proposés quand le visiteur n'a rien coché. */
const PAR_DEFAUT: readonly Brique[] = ['securite', 'air', 'lumiere'];

interface Profilage {
  readonly envies: readonly Envie[];
  readonly profil: Profil;
}

/** Choisit les trois premières choses à installer, selon la journée composée. */
export function choisirConseils({ envies, profil }: Profilage): readonly Conseil[] {
  const scores = new Map<Brique, number>();
  const ajouter = (brique: Brique, points: number): void => {
    scores.set(brique, (scores.get(brique) ?? 0) + points);
  };
  for (const { heure, id } of envies) {
    const brique = journee[heure]?.choix[profil].find((choix) => choix.id === id)?.brique;
    if (brique !== undefined) {
      ajouter(brique, POIDS_ENVIE);
    }
  }
  if (profil === 2) {
    ajouter('commande', POIDS_PROFIL);
  } else if (profil === 3) {
    ajouter('signal', POIDS_PROFIL);
  }
  const classees = [...scores].toSorted(([, a], [, b]) => b - a).map(([brique]) => brique);
  return [...new Set([...classees, ...PAR_DEFAUT])].slice(0, NOMBRE_CONSEILS).map((brique) => briques[brique]);
}
