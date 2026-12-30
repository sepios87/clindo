/**
 * Identité de l'entreprise. C'est le seul fichier à compléter avant la mise en ligne.
 * Une valeur vide n'est jamais affichée, et le site reste hors des moteurs de recherche tant qu'il en manque.
 * `npm run lancement` liste ce qui reste à remplir.
 */
interface Site {
  /** Adresse postale, pour les mentions légales. */
  readonly adresse: string;
  readonly codePostal: string;
  readonly directeurPublication: string;
  /** Adresse e-mail publique, pour les demandes liées aux données personnelles. */
  readonly email: string;
  readonly formeJuridique: string;
  readonly nom: string;
  readonly raisonSociale: string;
  readonly siret: string;
  readonly url: string;
  readonly ville: string;
}

export const site: Site = {
  adresse: '27 rue Fresnel',
  codePostal: '87000',
  directeurPublication: 'Florian Toribio',
  email: 'sepios.corp@gmail.com',
  formeJuridique: 'Entrepreneur individuel (auto-entrepreneur)',
  nom: 'Clindo',
  raisonSociale: 'Florian Toribio',
  siret: '884 542 572 00018',
  url: 'https://clindo.fr',
  ville: 'Limoges',
};

/** Où l'on se déplace. Sans rapport avec l'adresse légale, à remplir plus haut. */
export const zone = { rayon: 100, ville: 'Limoges' } as const;

export const aVille = ` à ${zone.ville}`;

export const zoneEnClair = `${zone.ville} et ${String(zone.rayon)} km autour`;

export const champsManquants: readonly string[] = [
  ...Object.entries(site)
    .filter(([, valeur]) => valeur === '')
    .map(([champ]) => champ),
  ...(site.url.endsWith('.example') ? ['url'] : []),
];

/** Vrai quand le site peut être montré aux moteurs de recherche. */
export const pretPourLigne = champsManquants.length === 0;
