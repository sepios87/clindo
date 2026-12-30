/**
 * Un choix parmi plusieurs : le bouton choisi change les textes, l'image et les couleurs.
 *
 * - `data-choix` sur un bouton : le numéro du choix ;
 * - `data-montre` : les calques de dessin à afficher ;
 * - `data-suite` : les calques qui les remplacent un instant après ;
 * - `data-alt` : la description de l'image pour les lecteurs d'écran ;
 * - `data-vue` sur un texte : le choix auquel il correspond ;
 * - `data-etat` est posé sur l'élément : les couleurs suivent dans `styles/art/_etats.scss`.
 */
import { animationsCoupees, appuyer, cible, faireEntrer, montrerCalques, montrerVue, tous } from './dom';

const separer = (noms = ''): ReadonlySet<string> => new Set(noms.split(' '));

/** Temps laissé pour regarder une étape avant que la suivante arrive. */
const PAUSE = 1300;

class SelecteurScene extends HTMLElement {
  #minuteur: ReturnType<typeof setTimeout> | undefined;

  connectedCallback(): void {
    this.addEventListener('click', (evenement) => {
      const bouton = cible(evenement, '[data-choix]');
      if (bouton !== null) {
        this.#choisir(bouton);
      }
    });
  }

  #choisir(bouton: HTMLElement): void {
    const { alt, choix = '0', montre, suite } = bouton.dataset;
    clearTimeout(this.#minuteur);
    delete this.dataset['suite'];
    this.dataset['etat'] = choix;
    appuyer(tous(this, '[data-choix]', HTMLElement), bouton);
    montrerVue(this, choix);
    montrerCalques(this, separer(montre));
    if (alt !== undefined) {
      this.querySelector('[role="img"]')?.setAttribute('aria-label', alt);
    }
    faireEntrer(this);
    if (suite !== undefined) {
      this.#minuteur = setTimeout(() => {
        this.dataset['suite'] = '';
        montrerCalques(this, separer(suite));
      }, PAUSE);
    }
  }
}

/** Un seul bouton qui fait passer une scène d'une étape à la suivante, puis revient à la première. */
class BasculeScene extends HTMLElement {
  #minuteur: ReturnType<typeof setTimeout> | undefined;

  /** `data-etapes` : les calques de chaque étape, séparés par « | ». */
  get #etapes(): readonly string[] {
    return (this.dataset['etapes'] ?? '').split('|');
  }

  get #rang(): number {
    return Number(this.dataset['etat']);
  }

  arreter(): void {
    clearTimeout(this.#minuteur);
  }

  connectedCallback(): void {
    this.addEventListener('click', (evenement) => {
      if (cible(evenement, '[data-bascule]') === null) {
        return;
      }

      this.arreter();
      this.#montrer(this.#rang + 1);
    });
    // Le visiteur s'apprête à appuyer : la scène l'attend.
    this.addEventListener('pointerover', (evenement) => {
      if (cible(evenement, '[data-bascule]') !== null) {
        this.arreter();
      }
    });
  }

  /** Reprend au début, puis joue les étapes une fois. */
  jouer(): void {
    this.arreter();
    this.#montrer(0);
    faireEntrer(this);
    if (!animationsCoupees()) {
      this.#enchainer();
    }
  }

  #enchainer(): void {
    this.#minuteur = setTimeout(() => {
      this.#montrer(this.#rang + 1);
      if (this.#rang < this.#etapes.length - 1) {
        this.#enchainer();
      }
    }, PAUSE);
  }

  #montrer(rang: number): void {
    const etape = rang % this.#etapes.length;
    this.dataset['etat'] = String(etape);
    montrerVue(this, String(etape));
    montrerCalques(this, separer(this.#etapes[etape]));
  }
}

/** Des onglets, chacun avec sa propre scène. */
class OngletsScene extends HTMLElement {
  connectedCallback(): void {
    this.addEventListener('click', (evenement) => {
      const bouton = cible(evenement, '[data-onglet]');
      if (bouton !== null) {
        this.#ouvrir(bouton);
      }
    });
  }

  #ouvrir(bouton: HTMLElement): void {
    appuyer(tous(this, '[data-onglet]', HTMLElement), bouton);
    for (const scene of tous(this, '[data-panneau]', BasculeScene)) {
      const choisie = scene.dataset['panneau'] === bouton.dataset['onglet'];
      scene.dataset['actif'] = String(choisie);
      if (choisie) {
        scene.jouer();
      } else {
        scene.arreter();
      }
    }
  }
}

customElements.define('selecteur-scene', SelecteurScene);
customElements.define('bascule-scene', BasculeScene);
customElements.define('onglets-scene', OngletsScene);
