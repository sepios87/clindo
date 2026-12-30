import { expect, test } from '@playwright/test';

import { pages } from './pages';

test('chaque page a un titre et une description uniques, et un seul h1', async ({ page }) => {
  const titres = new Set<string>();
  const descriptions = new Set<string>();
  const connues = pages.filter((chemin) => chemin !== '/page-inconnue/');
  for (const chemin of connues) {
    // eslint-disable-next-line no-await-in-loop -- une seule page de navigateur, visitée étape par étape
    await page.goto(chemin);
    // eslint-disable-next-line no-await-in-loop -- idem
    const { description, h1, titre } = await page.evaluate(() => ({
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
      h1: document.querySelectorAll('h1').length,
      titre: document.title,
    }));
    expect(h1, chemin).toBe(1);
    titres.add(titre);
    descriptions.add(description);
  }
  expect(titres.size).toBe(connues.length);
  expect(descriptions.size).toBe(connues.length);
});

test('les données structurées sont lisibles', async ({ page }) => {
  await page.goto('/');
  const texte = await page.locator('script[type="application/ld+json"]').textContent();
  expect(texte).toContain('"FAQPage"');
  expect(() => {
    JSON.parse(texte ?? '');
  }).not.toThrow();
});

test('une adresse inconnue renvoie bien une erreur 404', async ({ request }) => {
  const reponse = await request.get('/page-inconnue/');
  expect(reponse.status()).toBe(404);
});
