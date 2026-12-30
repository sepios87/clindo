/** « Combien ça coûte ? » : on coche ses idées, le prix et la phrase suivent. Rien n'est enregistré ni envoyé. */
import { compter, enFourchette, estimer, raconter } from '~/lib/prix';
import { typographier } from '~/lib/typographie';

import { animationsCoupees, premier, tous } from './dom';

class EstimationPrix extends HTMLElement {
  #depart = { compte: '', montant: '', recit: '' };

  connectedCallback(): void {
    const lire = (nom: string): string => premier(this, nom, HTMLElement)?.textContent.trim() ?? '';
    this.#depart = { compte: lire('[data-compte-prix]'), montant: lire('[data-montant]'), recit: lire('[data-recit]') };
    this.addEventListener('change', () => {
      this.#afficher();
      this.#animer();
    });
    // En revenant sur la page, le navigateur peut avoir gardé des cases cochées.
    this.#afficher();
  }

  #afficher(): void {
    const cases = tous(this, 'input', HTMLInputElement).filter(({ checked }) => checked);
    const choix = new Set(cases.map(({ value }) => value));
    const fourchette = estimer(choix);
    const { compte, montant, recit } =
      fourchette === null
        ? this.#depart
        : {
            compte: typographier(compter(choix)),
            montant: enFourchette(fourchette),
            recit: typographier(raconter(choix)),
          };
    premier(this, '[data-montant]', HTMLElement)?.replaceChildren(montant);
    premier(this, '[data-recit]', HTMLElement)?.replaceChildren(recit);
    premier(this, '[data-compte-prix]', HTMLElement)?.replaceChildren(compte);
  }

  /** Le montant grossit un instant : on voit qu'il a changé. */
  #animer(): void {
    if (!animationsCoupees()) {
      premier(this, '[data-montant]', HTMLElement)?.animate([{ scale: '1.05' }, { scale: '1' }], {
        duration: 350,
        easing: 'ease-out',
      });
    }
  }
}

customElements.define('estimation-prix', EstimationPrix);
