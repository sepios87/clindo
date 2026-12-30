import type { APIRoute } from 'astro';

import { site } from '~/data/site';
import { avecBase } from '~/lib/adresse';

export const GET: APIRoute = () =>
  Response.json(
    {
      background_color: '#FFFFFF',
      description: 'La maison connectée simple, installée chez vous.',
      display: 'browser',
      icons: [
        { sizes: '192x192', src: avecBase('/icone-192.png'), type: 'image/png' },
        { sizes: '512x512', src: avecBase('/icone-512.png'), type: 'image/png' },
      ],
      lang: 'fr',
      name: site.nom,
      short_name: site.nom,
      start_url: avecBase('/'),
      theme_color: '#12372A',
    },
    { headers: { 'content-type': 'application/manifest+json' } },
  );
