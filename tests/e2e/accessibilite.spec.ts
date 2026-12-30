import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { pages } from './pages';

const NORMES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const chemin of pages) {
  test(`${chemin} respecte les règles d'accessibilité`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(chemin);
    const { violations } = await new AxeBuilder({ page }).withTags(NORMES).analyze();
    expect(
      violations.map(({ id, nodes }) => `${id} : ${nodes.map(({ html }) => html.slice(0, 160)).join(' | ')}`),
    ).toEqual([]);
  });
}

test('la maison de nuit et le contraste renforcé restent lisibles', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'La nuit' }).click();
  await page.evaluate(() => {
    document.documentElement.dataset['contraste'] = 'fort';
  });
  const { violations } = await new AxeBuilder({ page }).withTags(NORMES).analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);
});

test('le lien d’évitement mène au contenu', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused();
});
