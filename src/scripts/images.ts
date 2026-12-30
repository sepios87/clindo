/** Note sur chaque scène que son image est arrivée : les effets posés dessus attendent ce moment pour apparaître. */
import { premier, tous } from './dom';

async function attendre(image: HTMLImageElement): Promise<void> {
  if (!image.complete) {
    await new Promise<void>((suivant) => {
      const terminer = (): void => {
        suivant();
      };
      image.addEventListener('load', terminer, { once: true });
      // Image introuvable : on montre quand même les points, ils restent utiles.
      image.addEventListener('error', terminer, { once: true });
    });
  }
}

export function surveillerImages(): void {
  for (const scene of tous(document, '[data-scene]', HTMLElement)) {
    const image = premier(scene, '.illustration__image', HTMLImageElement);
    if (image !== null) {
      void attendre(image).then(() => {
        scene.dataset['illustration'] = 'prete';
      });
    }
  }
}
