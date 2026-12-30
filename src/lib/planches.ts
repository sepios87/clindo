/** Planches d'images des scènes SVG, chargées seulement à l'approche de l'écran (voir scripts/scenes.ts). */
import type { ImageMetadata } from 'astro';

import { getImage } from 'astro:assets';

const fichiers = import.meta.glob<{ default: ImageMetadata }>('../assets/atlas/*.webp', { eager: true });

/** Sur téléphone, une planche réduite suffit et pèse environ moitié moins. */
const ECHELLE_PETIT = 0.6;

export type Planche = Record<`data-planche-${string}`, string>;

export async function planche(nom: string): Promise<Planche> {
  const source = fichiers[`../assets/atlas/${nom}.webp`]?.default;
  if (source === undefined) {
    throw new Error(`Planche d'images introuvable : ${nom}`);
  }
  const petit = Math.round(source.width * ECHELLE_PETIT);
  const variante = async (format: 'avif' | 'webp', width: number): Promise<string> => {
    const image = await getImage({ format, layout: 'none', quality: format === 'avif' ? 62 : 80, src: source, width });
    return image.src;
  };
  const [avif, webp, avifPetit, webpPetit] = await Promise.all([
    variante('avif', source.width),
    variante('webp', source.width),
    variante('avif', petit),
    variante('webp', petit),
  ]);
  return {
    'data-planche-avif': avif,
    'data-planche-avif-petit': avifPetit,
    'data-planche-webp': webp,
    'data-planche-webp-petit': webpPetit,
  };
}
