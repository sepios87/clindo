/** Point d'entrée commun à toutes les pages. */
import { preparerConfort } from './confort';
import { animationsCoupees, auCalme } from './dom';
import { surveillerImages } from './images';
import { surveillerScenes } from './scenes';

/** De quoi remettre la page en place si le visiteur coupe les animations. */
const enCours: { arreter?: (() => void) | undefined } = {};

async function reglerAnimations(): Promise<void> {
  if (animationsCoupees()) {
    enCours.arreter?.();
    enCours.arreter = undefined;
  } else if (enCours.arreter === undefined) {
    const { animer } = await import('./animations');
    enCours.arreter ??= animer();
  }
}

surveillerImages();
surveillerScenes();
preparerConfort();
auCalme(() => {
  void reglerAnimations().finally(() => {
    document.documentElement.dataset['pret'] = '';
  });
});
document.addEventListener('confort', () => {
  void reglerAnimations();
});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
  void reglerAnimations();
});
