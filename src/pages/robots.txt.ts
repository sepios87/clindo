import type { APIRoute } from 'astro';

import { pretPourLigne, site } from '~/data/site';

/** Tant que des informations manquent, les moteurs peuvent lire la consigne « noindex » de chaque page. */
export const GET: APIRoute = () => {
  const plan = pretPourLigne ? [`Sitemap: ${new URL('/sitemap-index.xml', site.url).href}`] : [];
  return new Response(['User-agent: *', 'Allow: /', 'Disallow: /api/', ...plan, ''].join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
