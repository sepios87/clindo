/** Petits effets posés sur les illustrations fixes, dans un repère de 600 de large. */
interface Effet {
  readonly couleur?: string;
  readonly rayon?: number;
  readonly type: 'lueur' | 'onde' | 'vapeur';
  readonly x: number;
  readonly y: number;
}

const VERT = '#7BC47F';

const effetsScenes = {
  'appel-bureau': [
    { rayon: 16, type: 'onde', x: 312, y: 356 },
    { rayon: 50, type: 'lueur', x: 180, y: 322 },
  ],
  'appel-terrasse': [{ rayon: 16, type: 'onde', x: 242, y: 224 }],
  'arrivee-installatrice': [{ couleur: VERT, rayon: 8, type: 'onde', x: 378, y: 319 }],
  bebe: [
    { rayon: 80, type: 'lueur', x: 515, y: 313 },
    { rayon: 12, type: 'onde', x: 483, y: 377 },
  ],
  casserole: [
    { rayon: 13, type: 'onde', x: 503, y: 133 },
    { type: 'vapeur', x: 434, y: 232 },
  ],
  'etape-appel': [
    { rayon: 16, type: 'onde', x: 190, y: 276 },
    { rayon: 56, type: 'lueur', x: 138, y: 136 },
  ],
  'etape-pose': [
    { rayon: 62, type: 'lueur', x: 188, y: 186 },
    { rayon: 12, type: 'onde', x: 214, y: 252 },
    { rayon: 10, type: 'onde', x: 367, y: 110 },
  ],
  'etape-projet': [
    { rayon: 52, type: 'lueur', x: 504, y: 160 },
    { rayon: 62, type: 'lueur', x: 288, y: 170 },
    { type: 'vapeur', x: 268, y: 312 },
  ],
  'fumee-nuit': [
    { rayon: 75, type: 'lueur', x: 80, y: 300 },
    { rayon: 14, type: 'onde', x: 337, y: 89 },
    { rayon: 12, type: 'onde', x: 171, y: 349 },
  ],
  interrupteur: [
    { rayon: 75, type: 'lueur', x: 385, y: 165 },
    { type: 'vapeur', x: 268, y: 170 },
  ],
  'parent-appel': [
    { rayon: 70, type: 'lueur', x: 308, y: 168 },
    { rayon: 26, type: 'onde', x: 417, y: 334 },
  ],
  'parent-bouton': [
    { rayon: 16, type: 'onde', x: 384, y: 228 },
    { rayon: 60, type: 'lueur', x: 351, y: 150 },
  ],
  'prix-distance': [
    { rayon: 60, type: 'lueur', x: 473, y: 287 },
    { type: 'vapeur', x: 300, y: 372 },
  ],
  'prix-habitudes': [
    { rayon: 58, type: 'lueur', x: 289, y: 223 },
    { rayon: 16, type: 'onde', x: 272, y: 283 },
    { couleur: VERT, rayon: 10, type: 'onde', x: 490, y: 266 },
  ],
  'prix-maquette': [
    { rayon: 58, type: 'lueur', x: 291, y: 162 },
    { rayon: 40, type: 'lueur', x: 336, y: 292 },
    { type: 'vapeur', x: 160, y: 382 },
  ],
  'prix-relier': [
    { rayon: 66, type: 'lueur', x: 189, y: 210 },
    { couleur: VERT, rayon: 14, type: 'onde', x: 296, y: 254 },
    { rayon: 10, type: 'onde', x: 349, y: 160 },
    { couleur: VERT, rayon: 12, type: 'onde', x: 489, y: 268 },
  ],
  sonnette: [
    { rayon: 80, type: 'lueur', x: 257, y: 344 },
    { rayon: 9, type: 'onde', x: 281, y: 226 },
  ],
  'sourd-bipe': [
    { rayon: 62, type: 'lueur', x: 319, y: 230 },
    { rayon: 14, type: 'onde', x: 237, y: 234 },
  ],
  'sourd-reveil': [
    { rayon: 70, type: 'lueur', x: 98, y: 298 },
    { rayon: 14, type: 'onde', x: 187, y: 339 },
  ],
  surdite: [
    { rayon: 70, type: 'lueur', x: 471, y: 327 },
    { rayon: 15, type: 'onde', x: 436, y: 407 },
    { rayon: 10, type: 'onde', x: 531, y: 252 },
  ],
  'tableau-electrique': [],
  visite: [
    { rayon: 58, type: 'lueur', x: 235, y: 95 },
    { rayon: 46, type: 'lueur', x: 557, y: 170 },
    { couleur: VERT, rayon: 11, type: 'onde', x: 483, y: 260 },
  ],
} as const satisfies Readonly<Record<string, readonly Effet[]>>;

export type NomScene = keyof typeof effetsScenes;

export function listerEffets(nom: NomScene): readonly Effet[] {
  return effetsScenes[nom];
}
