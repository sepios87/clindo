/** Petits outils partagés par les éléments interactifs. */

type Dessin = HTMLElement | SVGElement;

type Balise<T extends Element> = new () => T;

/** Tous les éléments qui correspondent au sélecteur, avec le bon type. */
export function tous<T extends Element>(racine: ParentNode, selecteur: string, balise: Balise<T>): readonly T[] {
  return [...racine.querySelectorAll(selecteur)].filter((element): element is T => element instanceof balise);
}

export function premier<T extends Element>(racine: ParentNode, selecteur: string, balise: Balise<T>): null | T {
  const element = racine.querySelector(selecteur);
  return element instanceof balise ? element : null;
}

/** Élément cliqué, ou son parent le plus proche qui correspond au sélecteur. */
export function cible(evenement: Event, selecteur: string): HTMLElement | null {
  const element = evenement.target instanceof Element ? evenement.target.closest(selecteur) : null;
  return element instanceof HTMLElement ? element : null;
}

/** Affiche ou cache un calque de dessin, ou un texte parmi plusieurs. */
function activer(element: Dessin, actif: boolean): void {
  element.dataset['actif'] = String(actif);
}

/** Affiche seulement les calques nommés. */
export function montrerCalques(racine: ParentNode, visibles: ReadonlySet<string>): void {
  for (const calque of racine.querySelectorAll<Dessin>('[data-calque]')) {
    activer(calque, visibles.has(calque.dataset['calque'] ?? ''));
  }
}

/** Affiche le texte dont le nom correspond, et cache les autres. */
export function montrerVue(racine: ParentNode, nom: string): void {
  for (const vue of racine.querySelectorAll<Dessin>('[data-vue]')) {
    activer(vue, vue.dataset['vue'] === nom);
  }
}

export function appuyer(boutons: Iterable<Element>, choisi: Element | null): void {
  for (const bouton of boutons) {
    bouton.setAttribute('aria-pressed', String(bouton === choisi));
  }
}

const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');

/** Vrai si le visiteur a coupé les animations, dans son appareil ou sur le site. */
export function animationsCoupees(): boolean {
  return mouvementReduit.matches || document.documentElement.dataset['animations'] === 'non';
}

/** L'illustration arrive en glissant un peu : on voit que la scène a changé. */
export function faireEntrer(racine: ParentNode): void {
  if (animationsCoupees()) {
    return;
  }
  for (const dessin of racine.querySelectorAll(':scope [role="img"] > *')) {
    dessin.animate(
      [
        { scale: '1.12', translate: '5% 0' },
        { scale: '1', translate: '0 0' },
      ],
      {
        duration: 900,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    );
  }
}

/** Lance une tâche quand le navigateur n'a rien de plus urgent à faire. */
export function auCalme(tache: () => void): void {
  if ('requestIdleCallback' in globalThis) {
    requestIdleCallback(tache, { timeout: 2500 });
  } else {
    setTimeout(tache, 300);
  }
}
