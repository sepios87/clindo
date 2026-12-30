import { defineMiddleware } from 'astro:middleware';

import { typographierHtml } from '~/lib/typographie';

/** Corrige la typographie française de chaque page, au moment de la construction du site. */
export const onRequest = defineMiddleware(async (_contexte, suite) => {
  const reponse = await suite();
  return reponse.headers.get('content-type')?.includes('text/html') === true
    ? new Response(typographierHtml(await reponse.text()), { headers: reponse.headers, status: reponse.status })
    : reponse;
});
