import type { AstroIntegration } from 'astro';

/** Version d'essai servie dans un sous-dossier : ajoute ce dossier devant les liens internes des pages construites. */
import { readdir, readFile, writeFile } from 'node:fs/promises';

export function prefixerLiens(base: string): AstroIntegration {
  return {
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const fichiers = await readdir(dir, { recursive: true });
        const pages = fichiers.filter((fichier) => fichier.endsWith('.html'));
        await Promise.all(
          pages.map(async (page) => {
            const adresse = new URL(page, dir);
            const html = await readFile(adresse, 'utf8');
            const complet = html.replaceAll(/(?<= (?:action|href|src)=")\/(?!\/)[^"]*/gu, (chemin) =>
              chemin.startsWith(base) ? chemin : `${base}${chemin.slice(1)}`,
            );
            await writeFile(adresse, complet);
          }),
        );
      },
    },
    name: 'prefixer-liens',
  };
}
