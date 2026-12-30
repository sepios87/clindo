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

for (const titre of ['Et si votre maison', 'Ce que votre maison peut faire']) {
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
  await page.goto('/seniors/');
  await page.getByRole('button', { name: 'Ouvrir la fenêtre' }).click();
  await expect(page.getByText('Fenêtre ouverte : on respire !')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Refermer la fenêtre' })).toBeVisible();
});

test('le bouton « Fermer » du confort reste à l’écran en très grand texte', async ({ page }) => {
  await page.setViewportSize({ height: 640, width: 360 });
  await page.goto('/');
  await page.getByRole('button', { name: /Confort de lecture/u }).click();
  await page.getByText('Très grande').click();
  const fermer = page.getByRole('button', { exact: true, name: 'Fermer' });
  await expect(fermer).toBeInViewport({ ratio: 1 });
  await fermer.click();
  await expect(page.locator('#confort')).toBeHidden();
});

test('les délais et l’absence d’abonnement sont annoncés', async ({ page }) => {
  await page.goto('/installation/');
  await expect(page.getByRole('heading', { name: 'Première visite dans le mois' })).toBeVisible();
  await expect(page.getByRole('heading', { name: "Pas d'abonnement" })).toBeVisible();
  await page.goto('/');
  await page.getByText('Y a-t-il un abonnement ?').click();
  await expect(page.getByText("Non, pas d'abonnement obligatoire")).toBeVisible();
  await expect(page.getByText('pour 10 à 15').filter({ visible: true })).toBeVisible();
});

test('la carte à onglets : la scène choisie se joue toute seule', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  // La carte n'apparaît qu'une fois à l'écran.
  await page.locator('.gestes-carte').evaluate((carte) => {
    carte.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await page.getByRole('button', { exact: true, name: 'Volets' }).click();
  await expect(page.getByText('Plein soleil : il fait trop chaud')).toBeVisible();
  await expect(page.getByText('Volet baissé : la pièce reste fraîche')).toBeVisible();
  await expect(page.getByRole('button', { exact: true, name: 'Relever le volet' })).toBeVisible();
});

test('la carte à onglets : chaque scène garde son propre bouton', async ({ page }) => {
  // Sans les animations, rien ne bouge tant que l'on n'appuie pas.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { exact: true, name: 'Bonne nuit' }).click();
  await expect(page.getByText("Volets, lumières, serrure : c'est fait")).toBeVisible();
  await page.getByRole('button', { exact: true, name: 'Caméra' }).click();
  await expect(page.getByText("Volets, lumières, serrure : c'est fait")).toBeHidden();
  await expect(page.getByText('Maison vide : elle veille')).toBeVisible();
  await page.getByRole('button', { exact: true, name: 'Je rentre' }).click();
  await expect(page.getByText('Vous êtes là : caméra coupée')).toBeVisible();
  await page.getByRole('button', { exact: true, name: 'Lumière' }).click();
  await page.getByRole('button', { exact: true, name: 'Voir le jour' }).click();
  await page.getByRole('button', { exact: true, name: 'Voir le soir' }).click();
  await expect(page.getByText('Chaude et basse.')).toBeVisible();
  await expect(page.getByRole('button', { exact: true, name: 'Voir la nuit' })).toBeVisible();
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
  await expect(page.getByText('Merci Léa. On vous rappelle au 06 12 34 56 78, en journée.')).toBeVisible();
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
  await expect(page.getByText('On vous écrit par SMS au 06 12 34 56 78, en journée.')).toBeVisible();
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

test('la confirmation est visible, même en très grand texte', async ({ page }) => {
  await page.route('**/api/rappel', async (route) => route.fulfill({ json: { resultat: 'envoye' } }));
  await page.goto('/seniors/');
  await page.evaluate(() => {
    document.documentElement.dataset['taille'] = 'tres-grand';
  });
  await page.getByLabel('Votre numéro de téléphone').fill('06 12 34 56 78');
  await page.getByRole('button', { name: /Contactez-moi/u }).click();
  await expect(page.getByRole('heading', { name: "C'est noté" })).toBeInViewport({ ratio: 1 });
});

test('le prix et la phrase suivent les idées cochées', async ({ page }) => {
  await page.goto('/');
  const montant = page.locator('[data-montant]');
  await expect(montant).toHaveText(/Dès 250\s€/u);
  await page.getByRole('checkbox', { name: 'Être prévenu à temps' }).check();
  await expect(montant).toHaveText(/250 à 400\s€/u);
  await page.getByRole('checkbox', { name: "Partir l'esprit tranquille" }).check();
  await expect(montant).toHaveText(/650 à 1\s100\s€/u);
  await expect(page.getByText('la porte se verrouille et les capteurs veillent')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Être prévenu à temps' }).uncheck();
  await page.getByRole('checkbox', { name: "Partir l'esprit tranquille" }).uncheck();
  await expect(montant).toHaveText(/Dès 250\s€/u);
});

test('choisir « Sourd ou malentendant » coche la réponse par SMS, sauf choix du visiteur', async ({ page }) => {
  await page.goto('/');
  const parSms = page.getByRole('radio', { name: 'Par SMS' });
  const profil = page.getByRole('button', { name: 'Sourd ou malentendant' });
  await profil.click();
  await expect(parSms).toBeChecked();
  await page.getByRole('radio', { name: 'Par téléphone' }).check();
  await page.getByRole('button', { name: 'Pour moi' }).click();
  await profil.click();
  await expect(parSms).not.toBeChecked();
});

test('« Les prix » dans le menu ouvre une page qui donne tout de suite un montant', async ({ page }) => {
  await page.goto('/installation/');
  const menu = page.getByRole('button', { exact: true, name: 'Menu' });
  if (await menu.isVisible()) {
    await menu.click();
  }
  await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: 'Les prix' }).click();
  await expect(page).toHaveURL(/\/prix\/$/u);
  await expect(page.getByText(/^Dès 250\s€, objets/u)).toBeInViewport();
  await page.getByRole('link', { name: 'Estimer mon prix' }).click();
  await page.getByRole('checkbox', { name: 'Être prévenu à temps' }).check();
  await expect(page.locator('[data-montant]')).toHaveText(/250 à 400\s€/u);
});

test('la carte « Sourd ou malentendant » mène à sa partie de la page Handicap, sans entrée dans le menu', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Surdité' })).toHaveCount(0);
  await page.getByRole('link', { name: 'Voir les alertes lumineuses' }).click();
  await expect(page).toHaveURL(/\/handicap\/#surdite$/u);
  await expect(page.locator('#surdite').getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(page.locator('#surdite').getByRole('heading', { name: /^Bébé pleure/u })).toBeVisible();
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
    await page.locator('summary', { hasText: 'Je suis locataire' }).click();
    await expect(page.getByText('On choisit des objets sans fil')).toBeVisible();
  });
});

for (const nom of ['La sécurité', 'Les économies', 'Un proche fragile']) {
  test(`filtrer les capteurs ne fait pas sauter la suite de la page : ${nom}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/installation/');
    // Liste complète au départ, sur téléphone aussi.
    await page.locator('filtre-capteurs').evaluate((filtre) => {
      filtre.querySelector<HTMLButtonElement>('[data-tout]')?.click();
    });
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

/** Les liens vers une partie précise, avec les animations : elles ne doivent pas arrêter le défilement en chemin. */
for (const [adresse, partie] of [
  ['/#rappel', '#rappel'],
  ['/#prix', '#prix'],
  ['/installation/#objets', '#objets'],
] as const) {
  test(`arriver directement sur ${adresse}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(adresse);
    await expect(page.locator('html')).toHaveAttribute('data-pret', '');
    await expect(page.locator(partie)).toBeInViewport({ ratio: 0.3 });
  });
}

for (const depart of ['/', '/confidentialite/']) {
  test(`« Être contacté » mène au formulaire, même cliqué tout de suite : ${depart}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(depart, { waitUntil: 'commit' });
    // Avant l'arrivée des styles, tout paraît visible.
    await expect(page.locator('.entete')).toHaveCSS('display', 'flex');
    const menu = page.getByRole('button', { exact: true, name: 'Menu' });
    const lien = page.locator('a[href$="#rappel"]').filter({ visible: true }).first();
    await expect(menu.or(lien).first()).toBeVisible();
    if (!(await lien.isVisible())) {
      await menu.click();
    }
    await lien.click();
    await expect(page.locator('html')).toHaveAttribute('data-pret', '');
    await expect(page.locator('#rappel')).toBeInViewport({ ratio: 0.3 });
  });
}

test('sur téléphone, les capteurs s’affichent six par six', async ({ page }) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto('/installation/');
  const visibles = page.locator('.capteurs__capteur:visible');
  await expect(visibles).toHaveCount(6);
  await page.getByRole('button', { name: 'Voir tous les capteurs' }).click();
  await expect(visibles).toHaveCount(12);
});
