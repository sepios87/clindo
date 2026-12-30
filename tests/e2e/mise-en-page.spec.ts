import { expect, test } from '@playwright/test';

import { pages } from './pages';

for (const chemin of pages) {
  test(`${chemin} ne déborde pas en largeur`, async ({ page }) => {
    await page.goto(chemin);
    const { contenu, ecran } = await page.evaluate(() => ({
      contenu: document.documentElement.scrollWidth,
      ecran: document.documentElement.clientWidth,
    }));
    expect(contenu).toBeLessThanOrEqual(ecran);
  });
}

test('le texte très agrandi ne casse pas la page', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    document.documentElement.dataset['taille'] = 'tres-grand';
  });
  const deborde = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(deborde).toBe(false);
});

test('au premier chargement, rien ne flotte avant que la maison soit affichée', async ({ page }) => {
  const { promise: attente, resolve: liberer } = Promise.withResolvers<undefined>();
  await page.route('**/maison-jour*', async (route) => {
    await attente;
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.maison__reperes')).toHaveCSS('opacity', '0');
  await expect(page.locator('.maison__vie')).toHaveCSS('opacity', '0');
  const avant = await page.locator('.maison__vue').boundingBox();
  liberer(undefined);
  await expect(page.locator('.maison__reperes')).toHaveCSS('opacity', '1');
  expect(await page.locator('.maison__vue').boundingBox()).toEqual(avant);
});
