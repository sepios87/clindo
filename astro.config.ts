import sitemap from '@astrojs/sitemap';
import { defineConfig, passthroughImageService } from 'astro/config';

import { prefixerLiens } from './scripts/prefixer-liens';
import { site } from './src/data/site';

/** Pages utiles au visiteur, mais sans intérêt dans les moteurs de recherche. */
const pagesHorsPlan = ['/404/', '/demande-non-envoyee/', '/merci/'];

/** Vide, sauf pour la version d'essai de GitHub Pages, servie dans un sous-dossier. */
const base = process.env['CLINDO_BASE'] ?? '/';

const enTravail = process.argv.includes('dev');

export default defineConfig({
  base,
  build: { inlineStylesheets: 'auto' },
  image: {
    layout: 'constrained',
    responsiveStyles: false,
    // En travail, les images d'origine sont servies telles quelles : sinon chacune est recalculée à chaque visite.
    ...(enTravail && { service: passthroughImageService() }),
  },
  integrations: [
    ...(base === '/' ? [] : [prefixerLiens(base)]),
    sitemap({
      filter: (page) => pagesHorsPlan.every((chemin) => !page.endsWith(chemin)),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR' } },
    }),
  ],
  output: 'static',
  prefetch: { defaultStrategy: 'hover', prefetchAll: true },
  site: site.url,
  trailingSlash: 'always',
  vite: {
    // Aucun script en ligne : la politique de sécurité (public/_headers) les interdit.
    build: { assetsInlineLimit: 0 },
  },
});
