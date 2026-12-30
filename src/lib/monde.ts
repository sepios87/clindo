/**
 * Calcule ce que montre la scène de « Composez votre journée » : calques visibles, lumière, cadrage.
 * Fonction pure, utilisée à la construction du site (première image) puis dans le navigateur.
 */
import { effets, journee, type Profil } from '~/data/journee';

import type { Variables } from './style';

export interface Envie {
  readonly heure: number;
  readonly id: string;
}

export interface EtatJournee {
  readonly envies: readonly Envie[];
  /** Vrai sur petit écran : la scène reste presque carrée. */
  readonly etroit: boolean;
  /** Image du film en cours, ou `null` quand on compose sa journée. */
  readonly film: null | number;
  /** Dernière envie cochée : la caméra s'en approche. */
  readonly focus: null | string;
  readonly heure: number;
  readonly profil: Profil;
}

interface Monde {
  readonly calques: ReadonlySet<string>;
  readonly degres: string;
  readonly etapeFilm: number;
  readonly filmTermine: boolean;
  readonly heure: number;
  readonly legende: null | string;
  readonly nuit: boolean;
  readonly variables: Variables;
  readonly viewBox: string;
}

/** Ce qui se passe à l'instant montré. */
interface Instant {
  readonly a: (id: string) => boolean;
  readonly etat: EtatJournee;
  readonly focus: null | string;
  readonly heure: number;
  readonly large: boolean;
  readonly mode: 'compose' | 'debut' | 'etape' | 'fin';
  readonly suite: readonly Envie[];
}

const HAUTEUR = 1000;
const LARGEUR = 1200;
const PLANCHER = 944;
const LARGEUR_FILM = 2400;
const NUIT = 4;
const SOIR = 3;

/** Les envies du film, dans l'ordre de la journée. Sans envie cochée, on montre un exemple. */
export function suiteDuFilm(envies: readonly Envie[], profil: Profil): readonly Envie[] {
  if (envies.length > 0) {
    return envies.toSorted((a, b) => a.heure - b.heure);
  }
  return journee.flatMap(({ choix }, heure) => {
    const premieres = choix[profil].slice(0, 1);
    return premieres.map(({ id }) => ({ heure, id }));
  });
}

function lireInstant(etat: EtatJournee): Instant {
  const suite = suiteDuFilm(etat.envies, etat.profil);
  if (etat.film === null) {
    const ids = new Set(etat.envies.filter((envie) => envie.heure === etat.heure).map(({ id }) => id));
    return { a: (id) => ids.has(id), etat, focus: etat.focus, heure: etat.heure, large: false, mode: 'compose', suite };
  }
  const etape = Math.min(etat.film, suite.length + 1);
  const enCours = suite[etape - 1];
  const bord = etape === 0 ? 'debut' : 'fin';
  const mode = enCours === undefined ? bord : 'etape';
  const heure = (enCours ?? suite.at(bord === 'debut' ? 0 : -1))?.heure ?? 0;
  const ids = new Set(
    suite.filter((envie, rang) => envie.heure === heure && (mode === 'fin' || rang < etape)).map(({ id }) => id),
  );
  return { a: (id) => ids.has(id), etat, focus: enCours?.id ?? null, heure, large: mode !== 'etape', mode, suite };
}

type Condition = (instant: Instant) => boolean;

/** Calques du décor qui dépendent de l'heure autant que des envies. */
const DECOR: Readonly<Record<string, Condition>> = {
  'aide-c': ({ a }) => a('aide'),
  deverrou: ({ a }) => a('porte') || a('aide'),
  'flash-c': ({ a }) => a('fumee-v') || a('bebe'),
  'flash-s': ({ a }) => a('flash-s') || a('chien'),
  fumee: ({ a }) => a('fumee') || a('fumee-v'),
  'lampe-c': ({ a, heure, mode }) =>
    (heure === NUIT && !a('bonnenuit') && !a('chemin')) || (mode === 'fin' && heure >= SOIR),
  oreiller: ({ a }) => a('vibreur') || a('fumee-v') || a('bebe'),
  ouverte: porteOuverte,
  projo: ({ a }) => a('cinema'),
  'ray-c': ({ a, heure }) => heure === 0 && a('volet'),
  'ray-s': ({ a, heure }) => heure === 2 && !a('chaleur'),
  zz: toutLeMondeDort,
};

/** Seuls les habitants qui sortent ouvrent la porte. Déverrouiller n'ouvre que la serrure. */
function porteOuverte({ a, etat, heure }: Instant): boolean {
  return heure === 1 && etat.profil === 0 && !a('verrou') && !a('jepars');
}

function toutLeMondeDort({ a, heure }: Instant): boolean {
  const reveil = a('lever') || a('volet');
  return heure === 0 ? !reveil : heure === NUIT && a('bonnenuit');
}

function calquesDecor(instant: Instant): string[] {
  const { a, heure, mode, suite } = instant;
  const decor = Object.keys(DECOR).filter((nom) => DECOR[nom]?.(instant) === true);
  const actifs = Object.keys(effets).filter((id) => a(id));
  if (mode !== 'fin') {
    return [...actifs, ...decor];
  }
  // À la fin du film, toute la journée s'affiche d'un coup.
  return [...actifs, ...decor, ...suite.map(({ id }) => `f-${id}`), ...(heure >= SOIR ? ['entree'] : [])];
}

/** Qui est dans la chambre, le matin et la nuit. */
function personnagesChambre({ a, etat, heure }: Instant): string[] {
  const secours = heure === NUIT && a('bouton') ? ['c-papa-t'] : [];
  return ['c-chat', ...lit(etat.profil, heure === 0 ? 'matin' : 'nuit', a), ...secours];
}

/** La personne sourde est le même personnage que « Pour moi ». */
function lit(profil: Profil, moment: 'matin' | 'nuit', a: Instant['a']): string[] {
  const leve = moment === 'matin' && (a('lever') || a('volet'));
  if (profil === 0 || profil === 3) {
    return leve ? ['c-vide', 'c-papa-t'] : ['c-papa'];
  }
  if (profil === 2) {
    return leve && a('volet') ? ['c-vide', 'c-maman-s'] : ['c-maman'];
  }
  if (leve) {
    return ['c-vide', 'c-mamie-s'];
  }
  return moment === 'nuit' && a('chemin') ? ['c-vide', 'c-marche'] : ['c-mamie'];
}

/** Qui est dans l'entrée, en milieu de matinée. */
function personnagesEntree({ a, etat }: Instant): string[] {
  const partis = a('jepars') || a('verrou');
  const presents: readonly (readonly string[])[] = [
    partis ? [] : ['e-papa', 'e-fille'],
    ['e-mamie'],
    ['e-maman'],
    a('verrou') ? [] : ['e-papa'],
  ];
  return ['c-vide', 's-chat-a', ...(presents[etat.profil] ?? [])];
}

const SALON_JOUR = [
  ['s-papa-t', 's-fille-a', 's-chat-a'],
  ['s-livre', 's-chat-d'],
  ['s-maman-d', 's-chat-a'],
  ['s-papa-t', 's-fille-a', 's-chat-a'],
] as const;

const SALON_SOIR = [
  ['s-papa-a', 's-fille2', 's-chat-a'],
  ['s-tel', 's-fille2', 's-chat-a'],
  ['s-maman-g', 's-papa-a', 's-fille2', 's-chat-d'],
  ['s-papa-a', 's-fille2', 's-chat-a'],
] as const;

function personnages(instant: Instant): string[] {
  const { etat, heure } = instant;
  switch (heure) {
    case 0:
    case NUIT: {
      return personnagesChambre(instant);
    }
    case 1: {
      return personnagesEntree(instant);
    }
    case 2: {
      return ['c-vide', ...SALON_JOUR[etat.profil]];
    }
    default: {
      return ['c-vide', ...SALON_SOIR[etat.profil]];
    }
  }
}

const CADRES = [
  [5800, 472, 1.06],
  [630, 472, 1.06],
  [2030, 472, 1.06],
  [2030, 472, 1.06],
  [5800, 472, 1.06],
] as const;

const DEHORS = new Set(['colis', 'solaire']);

interface Cadre {
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
}

const largeurScene = ({ etroit, film }: EtatJournee): number => (film === null || etroit ? LARGEUR : LARGEUR_FILM);

function cadrer({ etat, focus, heure, large }: Instant): Cadre {
  if (large) {
    const maison = etat.etroit ? 7400 : 7350;
    return { x: 3310, y: etat.etroit ? -1750 : -350, zoom: largeurScene(etat) / maison };
  }
  const effet = focus === null ? undefined : effets[focus];
  const [x, y, zoom] = CADRES[heure] ?? CADRES[0];
  const cadre = effet ?? { x, y, zoom };
  if (focus !== null && DEHORS.has(focus)) {
    return cadre;
  }
  // Dans la maison, le cadre ne montre jamais ce qu'il y a sous le plancher.
  const pres = Math.max(1.06, cadre.zoom);
  const marge = HAUTEUR / 2 / pres;
  return { x: cadre.x, y: Math.min(PLANCHER - marge, Math.max(marge, cadre.y)), zoom: pres };
}

function camera(instant: Instant): string {
  const { x, y, zoom } = cadrer(instant);
  const gauche = largeurScene(instant.etat) / 2 - x * zoom;
  const haut = HAUTEUR / 2 - y * zoom;
  return `translate(${gauche.toFixed(1)}px,${haut.toFixed(1)}px) scale(${zoom.toFixed(4)})`;
}

const CIELS = ['#F8D8A6', '#C4DEE2', '#B9D9E2', '#F0AE72', '#143642'] as const;
const COLLINES = ['#C2C28A', '#A7C39A', '#9DBE90', '#B79A66', '#1D4A41'] as const;
const HERBES = ['#A9B874', '#8FB07A', '#86AA70', '#8E9A5C', '#1B4438'] as const;
const FONDS = ['#F3E2C6', '#E6EDE6', '#D9E4DB', '#28503F', '#12372A'] as const;
const SOLEILS = [
  'translate(-90px,70px)',
  'translate(-30px,-20px)',
  'translate(40px,-60px)',
  'translate(110px,80px)',
  'translate(160px,420px)',
] as const;
const GRANDS_SOLEILS = [
  'translate(-2900px,-350px)',
  'translate(-1700px,-1150px)',
  'translate(500px,-1500px)',
  'translate(2900px,-420px)',
  'translate(3600px,1600px)',
] as const;

const auMoment = <T>(valeurs: readonly T[], heure: number, defaut: T): T => valeurs[heure] ?? defaut;

function variablesCiel({ heure }: Instant): Variables {
  const nuit = heure === NUIT;
  return {
    '--journee-fond': auMoment(FONDS, heure, FONDS[0]),
    '--w-ciel': auMoment(CIELS, heure, CIELS[0]),
    '--w-clair': auMoment([0.9, 1, 0.9, 0.7, 0.05], heure, 1),
    '--w-colline': auMoment(COLLINES, heure, COLLINES[0]),
    '--w-dehors': auMoment([0.08, 0, 0, 0.12, 0.6], heure, 0),
    '--w-herbe': auMoment(HERBES, heure, HERBES[0]),
    '--w-lune': nuit ? 'none' : 'translate(-60px,-460px)',
    '--w-lune-g': nuit ? 'translate(1500px,-1350px)' : 'translate(-3200px,1500px)',
    '--w-noir': nuit ? 1 : 0,
    '--w-nuages': nuit ? 0.06 : 0.85,
    '--w-sol': auMoment(SOLEILS, heure, SOLEILS[0]),
    '--w-sol-g': auMoment(GRANDS_SOLEILS, heure, GRANDS_SOLEILS[0]),
  };
}

/** Position d'un volet : 0 = levé, 1 = fermé. */
const volet = (part: number, hauteur: number): string => `translateY(${(-hauteur * (1 - part)).toFixed(1)}px)`;

function voletChambre({ a, heure }: Instant): number {
  if (heure === NUIT) {
    return a('bonnenuit') ? 1 : 0.1;
  }
  if (heure !== 0 || a('volet')) {
    return 0.08;
  }
  return a('lever') ? 0.7 : 1;
}

function voletCuisine({ a, heure }: Instant): number {
  if (heure === NUIT) {
    return 1;
  }
  return a('chaleur') ? 0.6 : 0.1;
}

function voletSalon({ a, heure }: Instant): number {
  if (a('chaleur')) {
    return 0.72;
  }
  if (heure === NUIT) {
    return 1;
  }
  return a('cinema') ? 0.85 : 0.08;
}

function penombre({ a, focus, heure, large }: Instant): number {
  const matinClair = a('lever') || a('volet') || focus === 'cafe' || focus === 'sdb';
  const niveaux = [matinClair ? 0 : 0.75, a('jepars') ? 0.7 : 0, 0, a('cinema') ? 0.88 : 0.6, large ? 0.62 : 0.82];
  return niveaux[heure] ?? 0;
}

function lampeSalon({ a, heure, mode }: Instant): number {
  if (mode === 'fin' && heure > 2) {
    return 1;
  }
  if (heure !== SOIR) {
    return a('lampe-s') ? 1 : 0;
  }
  if (a('cinema')) {
    return 0.25;
  }
  return a('lampe-s') ? 1 : 0.4;
}

function variablesMaison(instant: Instant): Variables {
  const { a, heure, large } = instant;
  const voiles = ['#A9A3BC', '#8F8A9C', '#FFFFFF', a('cinema') ? '#54566F' : '#D9A583', '#365B70'];
  return {
    '--w-cam': camera(instant),
    '--w-dur': large ? '2.4s' : '1.7s',
    '--w-ecran': a('cinema') ? 'none' : 'scaleY(.02)',
    '--w-lampe-s': lampeSalon(instant),
    '--w-led': heure === NUIT || a('verrou') || a('jepars') || a('porte') || a('aide') ? '#7BD39A' : '#F2A33A',
    '--w-nuit': penombre(instant),
    '--w-porte': porteOuverte(instant) ? 'scaleX(.16) skewY(-5deg)' : 'none',
    '--w-voile': auMoment(voiles, heure, '#FFFFFF'),
    '--w-volet-c': volet(voletChambre(instant), 310),
    '--w-volet-k': volet(voletCuisine(instant), 240),
    '--w-volet-s': volet(voletSalon(instant), 310),
  };
}

/** Les personnages entrent et sortent en glissant. */
const PERSONNAGES =
  'e-papa e-fille e-mamie e-maman s-papa-t s-fille-a s-fille2 s-papa-a s-livre s-tel s-maman-d s-maman-g s-chat-a s-chat-d c-papa-t c-mamie-s c-maman-s c-marche c-chat'.split(
    ' ',
  );

function variablesPersonnages(presents: readonly string[]): Variables {
  const variables: Record<`--${string}`, string> = {};
  for (const nom of PERSONNAGES) {
    const absent = nom === 'e-papa' || nom === 'e-fille' ? 'translateX(-420px)' : 'translateX(60px)';
    variables[`--s-${nom}-t`] = presents.includes(nom) ? 'none' : absent;
  }
  return variables;
}

const legendeEffet = (id: null | string): null | string => (id === null ? null : (effets[id]?.legende ?? null));

function legender({ a, etat, focus, mode }: Instant): null | string {
  switch (mode) {
    case 'compose': {
      return focus !== null && a(focus) ? legendeEffet(focus) : null;
    }
    case 'debut': {
      return etat.envies.length === 0
        ? 'Voici un exemple. Cochez vos envies pour voir votre propre journée.'
        : 'Votre journée commence, avec ce que vous avez choisi.';
    }
    case 'etape': {
      return legendeEffet(focus);
    }
    case 'fin': {
      return 'Voilà, tout ça en une seule journée.';
    }
  }
}

export function calculerMonde(etat: EtatJournee): Monde {
  const instant = lireInstant(etat);
  const { a, heure, mode, suite } = instant;
  const presents = personnages(instant);
  return {
    calques: new Set([...calquesDecor(instant), ...presents]),
    degres: a('chauffage') || a('jepars') ? '16°' : '20°',
    etapeFilm: etat.film ?? 0,
    filmTermine: (etat.film ?? 0) > suite.length,
    heure: mode === 'debut' ? 0 : heure,
    legende: legender(instant),
    nuit: heure >= SOIR,
    variables: {
      ...variablesCiel(instant),
      ...variablesMaison(instant),
      ...variablesPersonnages(presents),
    },
    viewBox: `0 0 ${String(largeurScene(etat))} ${String(HAUTEUR)}`,
  };
}
