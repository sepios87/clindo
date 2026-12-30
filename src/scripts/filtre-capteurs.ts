/** Filtre les capteurs selon le besoin : la liste s'efface, change, puis revient. */
import { animationsCoupees, appuyer, cible, premier, tous } from './dom';

const DUREE_SORTIE = 140;
const DUREE_ENTREE = 320;

function correspond(carte: HTMLElement, besoin: string): boolean {
  const besoins = (carte.dataset['besoins'] ?? '').split(' ');
  return besoin === 'tout' || besoins.includes(besoin);
}

class FiltreCapteurs extends HTMLElement {
  #besoin = 'tout';

  connectedCallback(): void {
    this.#raccourcir(true);
    this.addEventListener('click', (evenement) => {
      if (cible(evenement, '[data-tout]') !== null) {
        this.#raccourcir(false);
        tous(this, '[data-besoins]', HTMLElement)[6]?.focus();
        return;
      }
      const bouton = cible(evenement, '[data-filtre]');
      const besoin = bouton?.dataset['filtre'];
      if (bouton === null || besoin === undefined || besoin === this.#besoin) {
        return;
      }

      this.#besoin = besoin;
      appuyer(tous(this, '[data-filtre]', HTMLElement), bouton);
      void this.#filtrer(besoin);
    });
  }

  #appliquer(besoin: string): void {
    this.#raccourcir(false);
    const cartes = tous(this, '[data-besoins]', HTMLElement);
    for (const carte of cartes) {
      carte.hidden = !correspond(carte, besoin);
    }
    const nombre = cartes.filter((carte) => correspond(carte, besoin)).length;
    premier(this, '[data-compte]', HTMLElement)?.replaceChildren(`${String(nombre)} capteurs affichés`);
  }

  async #filtrer(besoin: string): Promise<void> {
    const liste = premier(this, '.capteurs__liste', HTMLElement);
    if (liste === null || animationsCoupees()) {
      this.#appliquer(besoin);
      return;
    }
    // On repart de ce qui est à l'écran, même au milieu d'une transition.
    const { height, opacity } = getComputedStyle(liste);
    for (const animation of liste.getAnimations()) {
      animation.cancel();
    }
    const sortie = liste.animate(
      [
        { height, opacity },
        { height, opacity: 0 },
      ],
      { duration: DUREE_SORTIE, fill: 'forwards' },
    );
    try {
      await sortie.finished;
    } catch {
      // Un autre filtre a été choisi entre-temps : c'est lui qui continue.
      return;
    }
    // La hauteur part de ce qui était affiché, bouton « Voir tous les capteurs » compris.
    const avant = this.offsetHeight;
    this.#appliquer(besoin);
    sortie.cancel();
    const arrivee = liste.offsetHeight;
    const depart = arrivee + avant - this.offsetHeight;
    liste.animate(
      [
        { height: `${String(depart)}px`, opacity: 0, overflow: 'clip' },
        { height: `${String(arrivee)}px`, opacity: 1, overflow: 'clip' },
      ],
      { duration: DUREE_ENTREE, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)' },
    );
  }

  /** Sur téléphone, la liste complète s'ouvre à la demande. Un filtre montre toujours tout ce qu'il a trouvé. */
  #raccourcir(court: boolean): void {
    this.toggleAttribute('data-court', court);
    const suite = premier(this, '[data-tout]', HTMLElement);
    if (suite !== null) {
      suite.hidden = !court;
    }
  }
}

customElements.define('filtre-capteurs', FiltreCapteurs);
