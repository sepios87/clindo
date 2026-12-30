import { defineConfig, devices } from '@playwright/test';

const PORT = 4323;

export default defineConfig({
  forbidOnly: true,
  fullyParallel: true,
  projects: [
    { name: 'telephone', use: { ...devices['Pixel 7'] } },
    {
      name: 'petit-telephone',
      testMatch: /mise-en-page/u,
      use: { ...devices['Pixel 7'], viewport: { height: 640, width: 320 } },
    },
    {
      name: 'tablette',
      testMatch: /mise-en-page/u,
      use: { ...devices['Desktop Chrome'], viewport: { height: 1024, width: 768 } },
    },
    { name: 'ordinateur', use: { ...devices['Desktop Chrome'], viewport: { height: 900, width: 1440 } } },
    {
      name: 'grand-ecran',
      testMatch: /mise-en-page/u,
      use: { ...devices['Desktop Chrome'], viewport: { height: 1080, width: 1920 } },
    },
  ],
  reporter: 'list',
  testDir: 'tests/e2e',
  use: { baseURL: `http://localhost:${String(PORT)}` },
  // Le vrai serveur du site : fichiers construits, en-têtes de sécurité et envoi du formulaire compris.
  webServer: {
    command: `wrangler dev --port ${String(PORT)} --inspector-port 0 --log-level warn`,
    reuseExistingServer: false,
    url: `http://localhost:${String(PORT)}/`,
  },
});
