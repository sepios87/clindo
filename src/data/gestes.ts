/**
 * Deuxième pose des personnages : `geste-<scène>.webp` ne contient que ce qui change (un bras, un visage, un chien).
 * Chaque zone (haut, droite, bas, gauche) est un personnage, qui bouge à son propre rythme.
 */
const gestes = {
  'appel-bureau': ['24.6% 19.3% 46.5% 60.5%', '34.2% 42.1% 40.4% 43%', '31.6% 58.8% 57.9% 30.7%'],
  'appel-terrasse': ['29.8% 57.9% 38.6% 23.7%', '65.8% 24.6% 22.8% 65.8%', '56.1% 34.2% 30.7% 55.3%'],
  'arrivee-installatrice': ['34.2% 48.2% 31.6% 15.8%'],
  bebe: ['35.1% 27.2% 36% 25.4%'],
  casserole: ['28.1% 28.9% 36% 36%'],
  chien: ['29.8% 52.6% 24.6% 14%', '18.4% 13.2% 47.4% 48.2%'],
  'etape-appel': ['32.5% 26.3% 16.7% 27.2%'],
  'etape-pose': ['13.2% 32.5% 69.3% 41.2%', '32.5% 71.1% 39.5% 12.3%'],
  'etape-projet': ['33.3% 52.6% 29.8% 11.4%', '31.6% 11.4% 28.1% 54.4%'],
  'fumee-nuit': ['22.8% 7% 1.8% 14%'],
  interrupteur: [
    '34.4% 8.8% 7.3% 65.8%',
    '35.4% 44.7% 39.3% 30.7%',
    '65.5% 55.3% 17% 30.7%',
    '16.9% 24.6% 71.4% 58.8%',
  ],
  'parent-appel': ['22.8% 12.3% 35.1% 31.6%'],
  'parent-bouton': ['32.5% 30.7% 45.6% 49.1%', '33.3% 55.3% 54.4% 35.1%'],
  sonnette: ['36% 25.4% 37.7% 55.3%', '24.6% 50% 64% 38.6%'],
  surdite: ['38.6% 23.7% 39.5% 23.7%'],
  'tableau-electrique': ['19.8% 6.1% 38.4% 71.1%', '19.8% 32.5% 50% 35.1%'],
  visite: ['21.9% 7.9% 16.7% 55.3%', '36.8% 53.5% 34.2% 18.4%'],
} as const satisfies Readonly<Record<string, readonly string[]>>;

export type SceneAvecGestes = keyof typeof gestes;

export function listerGestes(nom: SceneAvecGestes): readonly string[] {
  return gestes[nom];
}
