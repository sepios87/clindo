/** Le petit calcul derrière « Combien ça coûte ? » : une fourchette de prix d'après les idées choisies. */
import { base, depannage, ensemble, type Fourchette, idees, VOIX } from '~/data/prix';

const euros = new Intl.NumberFormat('fr-FR');

/** Une espace qui ne passe pas à la ligne, assez large pour bien séparer les chiffres. */
const INSECABLE = '\u{A0}';

/** Un montant sans centimes : « 1 200 € ». */
export function enEuros(montant: number): string {
  return `${euros.format(montant).replaceAll(/\s/gu, () => INSECABLE)}${INSECABLE}€`;
}

/** « 950 à 1 600 € » */
export function enFourchette({ max, min }: Fourchette): string {
  return `${enEuros(min).replace(/\s€$/u, '')} à ${enEuros(max)}`;
}

function additionner(parts: readonly Fourchette[]): Fourchette {
  return {
    max: parts.reduce((total, { max }) => total + max, 0),
    min: parts.reduce((total, { min }) => total + min, 0),
  };
}

/** Le prix des objets et de leur pose, sans le reste. */
export function estimerObjets(choix: ReadonlySet<string>): Fourchette {
  return additionner(idees.filter(({ id }) => choix.has(id)));
}

/** La fourchette pour ces idées, objets et pose compris. Rien si aucune idée n'est choisie. */
export function estimer(choix: ReadonlySet<string>): Fourchette | null {
  const choisies = idees.filter(({ id }) => choix.has(id));
  if (choisies.length === 0) {
    return null;
  }
  return additionner([base, ...(choisies.length > 1 ? [ensemble] : []), ...choisies]);
}

/** Le prix de la plus petite installation : une seule idée. */
export const premierPrix = Math.min(...idees.map(({ id }) => estimer(new Set([id]))?.min ?? Infinity));

const enListe = new Intl.ListFormat('fr-FR', { type: 'conjunction' });

/** Une envie : ce qu'elle change. Plusieurs : le soir où tout se fait ensemble. */
export function raconter(choix: ReadonlySet<string>): string {
  const choisies = idees.filter(({ id }) => choix.has(id));
  const [seule] = choisies;
  if (seule !== undefined && choisies.length === 1) {
    return seule.effet;
  }
  const gestes = enListe.format(choisies.flatMap(({ soir }) => soir ?? []));
  return choix.has(VOIX) ? `Vous dites « bonne nuit » : ${gestes}.` : `Le soir, sans rien faire : ${gestes}.`;
}

/** Les objets comptés dans la fourchette. */
export function compter(choix: ReadonlySet<string>): string {
  const objets = idees.filter(({ id }) => choix.has(id)).map(({ compte }) => compte);
  return `Pour ${enListe.format(objets)}.`;
}

/** « 10 à 15 € par mois » */
export const depannageParMois = `${enFourchette(depannage.mensualite)} par mois`;
