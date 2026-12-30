import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('aucune erreur dans la console', async ({ page }) => {
  const erreurs: string[] = [];
  page.on('pageerror', ({ message }) => {
    erreurs.push(message);
  });
  page.on('console', (message) => {
    if (message.type() === 'error') {
      erreurs.push(message.text());
    }
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(erreurs).toEqual([]);
});

test('la maison : toucher un point, passer à la nuit, refermer', async ({ page }) => {
  await page.goto('/');
  const volet = page.getByRole('button', { exact: true, name: 'Le volet' });
  await volet.click();
  await expect(page.getByText('Trop de soleil ? Il se baisse')).toBeVisible();
  await page.getByRole('button', { name: 'La nuit' }).click();
  await expect(page.locator('.maison__bulle:visible')).toHaveCount(0);
  await expect(volet).toHaveAttribute('aria-pressed', 'false');
  await volet.click();
  await expect(page.getByText('Il est descendu tout seul')).toBeVisible();
  await page.getByRole('button', { name: 'Idée suivante' }).click();
  await expect(page.getByText('Rempli ce soir')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByText('Rempli ce soir')).toBeHidden();
});

for (const titre of ['Et si votre maison', 'Elle protège, elle apaise']) {
  test(`la maison : un clic à l’extérieur referme la carte, un clic dedans la garde : ${titre}`, async ({ page }) => {
    await page.goto('/');
    const carte = page.getByText('Trop de soleil ? Il se baisse');
    await page.getByRole('button', { exact: true, name: 'Le volet' }).click();
    await carte.click();
    await expect(carte).toBeVisible();
    await page.getByRole('heading', { name: titre }).click();
    await expect(carte).toBeHidden();
  });
}

test('les cartes changent de texte et de scène', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { exact: true, name: 'Monoxyde' }).click();
  await expect(page.getByText('Ce gaz ne se voit pas')).toBeVisible();
  await expect(page.getByText("L'alarme sonne, les lumières")).toBeHidden();
  await page.getByRole('button', { name: 'Ouvrir la fenêtre' }).click();
  await expect(page.getByText('Fenêtre ouverte : on respire !')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Refermer la fenêtre' })).toBeVisible();
});

test('la journée : cocher une envie, puis lancer le film', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('switch', { name: 'Trouver le café déjà chaud' }).click();
  await expect(page.getByText('Le café coule avant que vous arriviez.')).toBeVisible();
  await page.getByRole('button', { name: '23 h' }).click();
  await page.getByRole('button', { name: 'Voir ma journée en film' }).click();
  await expect(page.getByText('Votre journée commence')).toBeVisible();
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByRole('button', { exact: true, name: 'Continuer' })).toBeVisible();
});

test('la journée : le film mène à trois conseils tirés des envies cochées', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sourd ou malentendant' }).click();
  await page.getByRole('switch', { name: "Faire vibrer l'oreiller" }).click();
  await page.getByRole('button', { name: /Ma journée|Film/u }).click();
  await page.getByRole('button', { name: 'Voir mes conseils' }).click();
  await expect(page.getByRole('heading', { name: 'Par où commencer chez vous' })).toBeVisible();
  await expect(page.locator('[data-conseil]')).toHaveCount(3);
  await expect(page.locator('[data-conseil]').first()).toContainText('Des alertes qui se voient');
});

test('le formulaire explique un numéro manquant, puis confirme', async ({ page }) => {
  await page.route('**/api/rappel', async (route) => route.fulfill({ json: { resultat: 'envoye' } }));
  await page.goto('/#rappel');
  await page.getByRole('button', { name: "Contactez-moi, c'est gratuit" }).click();
  await expect(page.getByText('Il nous manque votre numéro')).toBeVisible();
  await expect(page.getByLabel('Votre numéro de téléphone')).toBeFocused();
  await page.getByLabel(/prénom/u).fill('Léa');
  await page.getByLabel('Votre numéro de téléphone').fill('0612345678');
  await page.getByRole('button', { name: "Contactez-moi, c'est gratuit" }).click();
  await expect(page.getByText('Merci Léa. On vous rappelle au 06 12 34 56 78, le matin.')).toBeVisible();
});

test('une réponse par SMS demande un numéro de portable', async ({ page }) => {
  await page.route('**/api/rappel', async (route) => route.fulfill({ json: { resultat: 'envoye' } }));
  await page.goto('/#rappel');
  const telephone = page.getByLabel('Votre numéro de téléphone');
  const envoyer = page.getByRole('button', { name: "Contactez-moi, c'est gratuit" });
  await telephone.fill('0123456789');
  await page.getByText('Par SMS', { exact: true }).click();
  await envoyer.click();
  await expect(page.getByText('Pour un SMS, il faut un numéro de portable')).toBeVisible();
  await telephone.fill('0612345678');
  await envoyer.click();
  await expect(page.getByText('On vous écrit par SMS au 06 12 34 56 78, le matin.')).toBeVisible();
});

test('sans clé d’envoi, le visiteur est prévenu que la demande n’est pas partie', async ({ page }) => {
  await page.goto('/#rappel');
  await page.getByLabel('Votre numéro de téléphone').fill('0612345678');
  await page.getByRole('button', { name: "Contactez-moi, c'est gratuit" }).click();
  await expect(page.getByText("L'envoi n'a pas marché.")).toBeVisible();
});

test('les capteurs se filtrent', async ({ page }) => {
  await page.goto('/installation/');
  await page.getByRole('button', { name: 'Les économies' }).click();
  await expect(page.getByRole('heading', { name: 'Électricité' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Monoxyde de carbone' })).toBeHidden();
});

test('le confort de lecture est gardé d’une page à l’autre', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Confort de lecture/u }).click();
  await page.getByText('Très grande', { exact: true }).click();
  await page.goto('/installation/');
  await expect(page.locator('html')).toHaveAttribute('data-taille', 'tres-grand');
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('tout le contenu reste lisible', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Ce gaz ne se voit pas')).toBeVisible();
    await expect(page.getByLabel('Votre numéro de téléphone')).toBeVisible();
    await page.getByText('Combien ça coûte ?').click();
    await expect(page.getByText('Ça dépend de vos envies')).toBeVisible();
  });
});

for (const nom of ['La sécurité', 'Les économies', 'Un proche fragile']) {
  test(`filtrer les capteurs ne fait pas sauter la suite de la page : ${nom}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/installation/');
    const bouton = page.getByRole('button', { exact: true, name: nom });
    await bouton.scrollIntoViewIfNeeded();
    const releve = await bouton.evaluate(async (element: HTMLElement) => {
      const suite = document.querySelector('#capteurs ~ section');
      const vue = document.defaultView;
      const positions: number[] = [];
      return new Promise<number[]>((terminer) => {
        const relever = (): void => {
          positions.push((suite?.getBoundingClientRect().top ?? 0) + (vue?.scrollY ?? 0));
          if (positions.length < 150) {
            vue?.requestAnimationFrame(relever);
          } else {
            terminer(positions);
          }
        };
        relever();
        element.click();
      });
    });
    const depart = releve[0] ?? 0;
    const arrivee = releve.at(-1) ?? 0;
    expect(arrivee).toBeLessThan(depart);
    // La page remonte en douceur, sans jamais dépasser sa position finale ni revenir en arrière.
    expect(Math.min(...releve)).toBeGreaterThanOrEqual(arrivee - 2);
    const reculs = releve.map((position, rang) => position - (releve[rang - 1] ?? position));
    expect(Math.max(...reculs)).toBeLessThanOrEqual(1);
    expect(new Set(releve.map((position) => Math.round(position))).size).toBeGreaterThan(8);
  });
}

test('des clics rapides sur les filtres laissent toujours une liste nette', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/installation/');
  await page.locator('filtre-capteurs').evaluate(async (filtre) => {
    const boutons = [...filtre.querySelectorAll('button')];
    const suite = [1, 3, 0, 4, 2, 1];
    await Promise.all(
      suite.map(
        async (rang, tour) =>
          new Promise<void>((suivant) => {
            setTimeout(() => {
              boutons[rang]?.click();
              suivant();
            }, tour * 90);
          }),
      ),
    );
  });
  const liste = page.locator('.capteurs__liste');
  await expect(page.getByRole('button', { exact: true, name: 'La sécurité' })).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(async () => liste.evaluate((element) => element.getAnimations().length)).toBe(0);
  await expect(liste).toHaveCSS('opacity', '1');
  await expect(page.locator('.capteurs__capteur:visible')).toHaveCount(
    await page.locator('.capteurs__capteur[data-besoins*="securite"]').count(),
  );
});
