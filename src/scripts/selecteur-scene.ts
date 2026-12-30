/**
 * Un choix parmi plusieurs : le bouton choisi change les textes, l'image et les couleurs.
 *
 * - `data-choix` sur un bouton : le numéro du choix ;
 * - `data-montre` : les calques de dessin à afficher ;
 * - `data-alt` : la description de l'image pour les lecteurs d'écran ;
 * - `data-vue` sur un texte : le choix auquel il correspond ;
 * - `data-etat` est posé sur l'élément : les couleurs suivent dans `styles/art/_etats.scss`.
 */
import { appuyer, cible, montrerCalques, montrerVue, tous } from './dom';

const separer = (noms = ''): ReadonlySet<string> => new Set(noms.split(' '));

class SelecteurScene extends HTMLElement {
  connectedCallback(): void {
    this.addEventListener('click', (evenement) => {
      const bouton = cible(evenement, '[data-choix]');
      if (bouton !== null) {
        this.#choisir(bouton);
      }
    });
  }

  #choisir(bouton: HTMLElement): void {
    const { alt, choix = '0', montre } = bouton.dataset;
    this.dataset['etat'] = choix;
    appuyer(tous(this, '[data-choix]', HTMLElement), bouton);
    montrerVue(this, choix);
    montrerCalques(this, separer(montre));
    if (alt !== undefined) {
      this.querySelector('[role="img"]')?.setAttribute('aria-label', alt);
    }
  }
}

/** Un seul bouton qui fait passer une scène d'un état à l'autre, puis revient. */
class BasculeScene extends HTMLElement {
  connectedCallback(): void {
    this.addEventListener('click', (evenement) => {
      if (cible(evenement, '[data-bascule]') !== null) {
        this.#basculer();
      }
    });
  }

  #basculer(): void {
    const etat = this.dataset['etat'] === '1' ? '0' : '1';
    this.dataset['etat'] = etat;
    montrerVue(this, etat);
    montrerCalques(this, separer(this.dataset[etat === '1' ? 'apres' : 'avant']));
  }
}

customElements.define('selecteur-scene', SelecteurScene);
customElements.define('bascule-scene', BasculeScene);
