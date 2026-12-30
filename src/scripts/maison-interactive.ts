/** La maison de l'accueil : des points à toucher, et le passage du jour à la nuit. */
import { appuyer, auCalme, cible, montrerCalques, montrerVue, premier, tous } from './dom';
import { chargerPlanche } from './scenes';

class MaisonInteractive extends HTMLElement {
  #reperes: readonly HTMLElement[] = [];

  connectedCallback(): void {
    this.#reperes = tous(this, '[data-repere]', HTMLElement);
    this.addEventListener('click', (evenement) => {
      this.#surClic(evenement);
    });
    this.addEventListener('keydown', ({ key }) => {
      if (key === 'Escape') {
        this.#choisir(null);
      }
    });
    // Un clic ailleurs dans la page referme la bulle ouverte.
    document.addEventListener('click', (evenement) => {
      const dehors = !(evenement.target instanceof Node && this.contains(evenement.target));
      if (dehors) {
        this.#fermer();
      }
    });
    // La maison de nuit n'est chargée qu'une fois la page prête.
    addEventListener('load', () => {
      auCalme(() => {
        void this.#chargerNuit();
      });
    });
  }

  #afficher(): void {
    const { moment = 'jour', repere = '' } = this.dataset;
    montrerCalques(this, new Set([`p${repere}`, moment]));
  }

  async #chargerNuit(): Promise<void> {
    const nuit = this.querySelector(':scope [data-differe] svg');
    if (nuit instanceof SVGElement) {
      await chargerPlanche(nuit);
    }
  }

  #choisir(repere: HTMLElement | null): void {
    const nom = repere?.dataset['repere'];
    if (nom === undefined) {
      delete this.dataset['repere'];
    } else {
      this.dataset['repere'] = nom;
    }
    appuyer(this.#reperes, repere);
    montrerVue(this, nom ?? '');
    this.#afficher();
    // Sur téléphone, la bulle s'ouvre sous la maison : on la fait entrer à l'écran si elle dépasse.
    premier(this, '[data-vue][data-actif="true"]', HTMLElement)?.scrollIntoView({ block: 'nearest' });
  }

  #fermer(): void {
    if (this.dataset['repere'] !== undefined) {
      this.#choisir(null);
    }
  }

  #passerA(bouton: HTMLElement): void {
    const moment = bouton.dataset['momentChoix'] ?? 'jour';
    void this.#chargerNuit();
    this.dataset['moment'] = moment;
    appuyer(tous(this, '[data-moment-choix]', HTMLElement), bouton);
    this.#choisir(null);
  }

  #suivant(): void {
    const rang = (Number(this.dataset['repere'] ?? -1) + 1) % this.#reperes.length;
    this.#choisir(this.#reperes[rang] ?? null);
    // Le bouton touché vient de disparaître avec sa bulle : le clavier reprend dans la nouvelle.
    premier(this, `[data-vue="${String(rang)}"] [data-suivant]`, HTMLElement)?.focus({ preventScroll: true });
  }

  #surClic(evenement: Event): void {
    const repere = cible(evenement, 'button[data-repere]');
    const moment = cible(evenement, '[data-moment-choix]');
    if (repere !== null) {
      this.#choisir(repere.dataset['repere'] === this.dataset['repere'] ? null : repere);
    } else if (moment !== null) {
      this.#passerA(moment);
    } else if (cible(evenement, '[data-suivant]') !== null) {
      this.#suivant();
    } else if (cible(evenement, '[data-vue]') === null) {
      this.#fermer();
    }
  }
}

customElements.define('maison-interactive', MaisonInteractive);
