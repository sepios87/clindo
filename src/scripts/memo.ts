/**
 * Mémoire partagée entre la journée composée et le formulaire.
 * Tout reste dans la page : rien n'est enregistré ni envoyé.
 */
import type { Profil } from '~/data/journee';
import type { Envie } from '~/lib/monde';

interface Memo {
  envies: readonly Envie[];
  profil: Profil;
}

export const memo: Memo = { envies: [], profil: 0 };

const annonces = new EventTarget();
const CHANGEMENT = 'changement';

export function noter(changement: Partial<Memo>): void {
  Object.assign(memo, changement);
  annonces.dispatchEvent(new Event(CHANGEMENT));
}

export function suivreMemo(suite: () => void): void {
  annonces.addEventListener(CHANGEMENT, suite);
}
