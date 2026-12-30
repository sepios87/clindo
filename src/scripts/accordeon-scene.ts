/** Des `<details>` natifs : quand l'un s'ouvre, la scène d'à côté le suit. */
import { montrerCalques, montrerVue, tous } from './dom';

class AccordeonScene extends HTMLElement {
  connectedCallback(): void {
    for (const bloc of tous(this, 'details', HTMLDetailsElement)) {
      bloc.addEventListener('toggle', () => {
        this.#suivre();
      });
    }
  }

  #suivre(): void {
    const blocs = tous(this, 'details', HTMLDetailsElement);
    const ouvert = blocs.findIndex(({ open }) => open);
    if (ouvert === -1 && this.dataset['repos'] === undefined) {
      return;
    }
    const { dessin, etape = this.dataset['repos'] ?? '0' } = blocs[ouvert]?.dataset ?? {};
    montrerVue(this, etape);
    // Deux textes peuvent partager le même dessin.
    const etat = dessin ?? etape;
    this.dataset['etat'] = etat;
    montrerCalques(this, new Set([`o${etat}`]));
  }
}

customElements.define('accordeon-scene', AccordeonScene);
