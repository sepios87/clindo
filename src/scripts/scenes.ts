/** Charge les images des scènes à l'approche de l'écran, et met leurs animations en pause quand on ne les voit plus. */
import { tous } from './dom';

const LARGEUR_PETIT = 720;
const MARGE_CHARGEMENT = '600px 0px';

async function decoder(url: string): Promise<string> {
  const image = new Image();
  image.src = url;
  await image.decode();
  return url;
}

/** Essaie chaque format dans l'ordre, et garde le premier que le navigateur sait lire. */
async function decoderPremier([format, ...suivants]: readonly string[]): Promise<string> {
  if (format === undefined) {
    throw new Error('Aucun format lisible');
  }
  try {
    return await decoder(format);
  } catch {
    return decoderPremier(suivants);
  }
}

/** Charge la planche d'une scène, en AVIF si possible, sinon en WebP. */
export async function chargerPlanche(scene: HTMLElement | SVGElement): Promise<void> {
  const suffixe = innerWidth * Math.min(devicePixelRatio, 2) <= LARGEUR_PETIT ? 'Petit' : '';
  const avif = scene.dataset[`plancheAvif${suffixe}`];
  const webp = scene.dataset[`plancheWebp${suffixe}`];
  if (avif === undefined || webp === undefined || scene.dataset['planche'] !== undefined) {
    return;
  }
  scene.dataset['planche'] = 'chargement';
  try {
    const url = await decoderPremier([avif, webp]);
    for (const image of scene.querySelectorAll('[data-image]')) {
      image.setAttribute('href', url);
    }
    scene.dataset['planche'] = 'prete';
  } catch {
    // Connexion coupée : la scène reste sur son fond de couleur, et on réessaiera à la prochaine visite.
    scene.dataset['planche'] = 'absente';
  }
}

export function surveillerScenes(): void {
  const chargement = new IntersectionObserver(
    (entrees) => {
      for (const { isIntersecting, target } of entrees) {
        if (!(isIntersecting && (target instanceof HTMLElement || target instanceof SVGElement))) {
          continue;
        }

        chargement.unobserve(target);
        void chargerPlanche(target);
      }
    },
    { rootMargin: MARGE_CHARGEMENT },
  );
  for (const scene of document.querySelectorAll('[data-planche-avif]')) {
    if (scene.closest('[data-differe]') === null) {
      chargement.observe(scene);
    }
  }

  const pause = new IntersectionObserver((entrees) => {
    for (const { isIntersecting, target } of entrees) {
      if (target instanceof HTMLElement) {
        target.dataset['anime'] = String(isIntersecting);
      }
    }
  });
  for (const scene of tous(document, '[data-scene]', HTMLElement)) {
    pause.observe(scene);
  }
}
