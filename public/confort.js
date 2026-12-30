// Applique les réglages de confort avant l'affichage de la page, pour éviter tout clignotement.
try {
  const reglages = JSON.parse(localStorage.getItem('clindo-confort') ?? '{}');
  for (const nom of ['taille', 'contraste', 'animations']) {
    if (typeof reglages[nom] === 'string') {
      document.documentElement.dataset[nom] = reglages[nom];
    }
  }
} catch {
  // Réglages illisibles ou stockage bloqué : le site s'affiche normalement.
}
