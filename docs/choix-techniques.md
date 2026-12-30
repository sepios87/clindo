# Choix techniques

## Images

Chaque scène dessinée est un SVG dont les personnages et objets viennent d'une même planche d'images. La planche est chargée à l'approche de l'écran (`src/scripts/scenes.ts`), en AVIF ou en WebP, et en taille réduite sur téléphone. Les illustrations simples passent par `Illustration.astro`, qui produit plusieurs tailles.

L'image du haut de page est demandée dès le début du HTML (`ImagePrioritaire.astro`), avant les styles et les scripts. Les points et effets posés dessus attendent que la vraie image soit arrivée (`src/scripts/images.ts`).

## Animations

- CSS pour tout ce qui tourne en boucle ou change d'état.
- GSAP pour ce que CSS fait mal : le film de la journée (frise avec pause) et les apparitions au défilement. GSAP est chargé après la page.
- Une scène hors de l'écran est en pause.
- `prefers-reduced-motion` et le réglage « Animations arrêtées » coupent tout.

## Ce que le site promet

Clindo pose de la domotique qui existe déjà. Le site ne montre donc ni porte ni fenêtre qui s'ouvre seule, ni lit motorisé, ni fabrication sur mesure : la serrure se déverrouille, et une personne pousse la porte. Pour une plaque de cuisson, on prévient, on ne coupe pas. Un test unitaire vérifie que la porte reste fermée quand on déverrouille.

## Accessibilité

- Éléments natifs d'abord : `details`, `popover`, cases à cocher, boutons radio.
- Sans JavaScript, tous les textes restent lisibles et le formulaire part quand même. Seules les scènes dessinées n'apparaissent pas.
- `role="list"` est gardé sur les listes sans puces, car Safari cesse sinon de les annoncer. La règle correspondante est coupée dans html-validate.

## Données personnelles

Le formulaire envoie le prénom, le numéro, le moment et le choix entre appel et SMS. Les envies cochées restent dans la page. Aucun cookie ni mesure d'audience.

## Règles du linter coupées

Chaque exception est écrite avec sa raison dans `eslint.config.js`. Ajouter une exception sans raison fait échouer Stylelint, et doit être refusé en relecture pour ESLint.
