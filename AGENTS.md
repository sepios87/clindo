# Consignes pour les assistants de code

Lire [`README.md`](./README.md) puis [`docs/choix-techniques.md`](./docs/choix-techniques.md) avant de modifier le projet.

- Avant de proposer un changement : `npm run verifier`.
- Textes dans `src/data/`, jamais dans la logique. Ton simple, vouvoiement, mots de tous les jours : pas de « module », « contacteur » seul, « routine » ni « compatibilité ».
- Montrer une serrure qui se déverrouille, jamais une porte qui s'ouvre seule. Pas de promesse de sur mesure ni de matériel médical.
- Ne jamais inventer une information légale, un prix, une ville ou un avis client. Règle de prix de l'entreprise (`src/data/prix.ts`) : les objets, plus la main-d'œuvre. Ne pas dire qui achète les objets, ni qu'ils sont vendus au prix coûtant. Les fourchettes du petit test sont dans ce fichier, et nulle part ailleurs. Pas d'abonnement ; dépannage en option (10 à 15 € par mois, aide à distance, réponse sous 48 h, visites en plus). Première visite dans le mois, intervention dans le mois selon l'agenda.
- Classes en BEM (`bloc__element--modificateur`), couleurs uniquement par variables, tailles avec `rem()` ou `fluide()`, mobile d'abord avec `a-partir()`.
- Tout doit rester utilisable au clavier, sans JavaScript et sans animation.
- Le formulaire n'envoie que le prénom, le numéro, le moment et le choix entre appel et SMS. Ne jamais y ajouter une information de santé.
- Aucune clé dans le dépôt : `.dev.vars` en local, `wrangler secret` en ligne.
