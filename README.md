# Clindo

Site de Clindo, installateur domotique. Astro 7, SCSS et TypeScript, sans framework dans le navigateur.

## Démarrer

```bash
npm install
npm run dev
```

Le site s'ouvre sur <http://localhost:4321>.

## Version d'essai

Chaque envoi sur `main` publie le site sur https://sepios87.github.io/clindo/ (`.github/workflows/publier.yml`). Le formulaire n'y envoie rien, et les moteurs de recherche l'ignorent.

## Avant la mise en ligne

1. Remplir [`src/data/site.ts`](./src/data/site.ts) : ville, adresse du site, e-mail, mentions légales. Les fourchettes de prix et le dépannage se règlent dans [`src/data/prix.ts`](./src/data/prix.ts). `npm run lancement` liste ce qui manque. Tant qu'il manque une information, chaque page demande aux moteurs de recherche de ne pas l'afficher (`noindex`).
2. Relire les textes de `src/pages/mentions-legales.astro` et `src/pages/confidentialite.astro`, en particulier la durée de garde des numéros (trois mois).
3. Créer un compte Brevo, valider l'adresse d'expédition, puis enregistrer les trois réglages de `.dev.vars.example` avec `npx wrangler secret put <NOM>`.
4. `npm run deploy` : vérifie tout, puis envoie le site sur Cloudflare.

## Commandes

| Commande           | Rôle                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| `npm run dev`      | Serveur de travail                                                   |
| `npm run apercu`   | Site construit, avec le vrai serveur et l'envoi du formulaire        |
| `npm run format`   | Reformate et corrige le code                                         |
| `npm run lint`     | ESLint, Stylelint, Prettier et Knip, sans aucun avertissement toléré |
| `npm run check`    | Types TypeScript et Astro                                            |
| `npm test`         | Tests unitaires (Vitest) et dans le navigateur (Playwright, axe)     |
| `npm run verifier` | Tout à la suite, HTML compris : à lancer avant chaque mise en ligne  |

Les tests du navigateur ont besoin du site construit (`npm run build`) et de Chromium (`npx playwright install chromium`).

## Organisation

- `src/data/` : tous les textes et réglages. C'est ici qu'on change une phrase.
- `src/components/` : un composant par rôle, rangé par page.
- `src/art/` : les scènes SVG, une par fichier. Leurs images sont regroupées en planches dans `src/assets/atlas/`.
- `src/styles/` : SCSS en BEM. Les couleurs et tailles sont définies une seule fois dans `abstracts/_tokens.scss`.
- `src/scripts/` : un élément personnalisé par interaction.
- `src/lib/` : la logique sans affichage, couverte par les tests unitaires.
- `worker/` : l'envoi des demandes de rappel.

Les choix techniques sont expliqués dans [`docs/choix-techniques.md`](./docs/choix-techniques.md).
