import type { ImageMetadata } from 'astro';

const fichiers = import.meta.glob<{ default: ImageMetadata }>('../assets/scenes/*.webp', { eager: true });

/** Une illustration de `src/assets/scenes`, par son nom de fichier. */
export function illustration(nom: string): ImageMetadata {
  const image = fichiers[`../assets/scenes/${nom}.webp`]?.default;
  if (image === undefined) {
    throw new Error(`Illustration introuvable : ${nom}`);
  }
  return image;
}

/** Place occupée à l'écran par les grandes images de haut de page. */
export const TAILLES = {
  maison: '(width < 48em) 108vw, (width < 60em) 860px, (width < 88em) 64vw, 960px',
  ouverture: '(width < 60em) 90vw, (width < 88em) 45vw, 600px',
} as const;

const LARGEURS = [320, 480, 640, 828, 1080, 1400] as const;

/** Une image de haut de page est un peu plus compressée : elle doit s'afficher tout de suite. */
export function reglerImage(
  image: ImageMetadata,
  prioritaire: boolean,
): { readonly quality: number; readonly widths: number[] } {
  return {
    quality: prioritaire ? 58 : 72,
    widths: [...LARGEURS.filter((largeur) => largeur < image.width), image.width],
  };
}
