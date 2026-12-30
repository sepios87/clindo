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
  /** Prix de départ, par exemple « 490 € ». */
  readonly prixDepart: string;
  readonly raisonSociale: string;
  readonly siret: string;
  readonly url: string;
  readonly ville: string;
}

export const site: Site = {
  adresse: '',
  codePostal: '',
  directeurPublication: '',
  email: '',
  formeJuridique: '',
  nom: 'Clindo',
  prixDepart: '',
  raisonSociale: '',
  siret: '',
  url: 'https://clindo.example',
  ville: '',
};

/** « à Versailles », ou rien tant que la ville n'est pas connue. */
export const aVille = site.ville === '' ? '' : ` à ${site.ville}`;

export const champsManquants: readonly string[] = [
  ...Object.entries(site)
    .filter(([, valeur]) => valeur === '')
    .map(([champ]) => champ),
  ...(site.url.endsWith('.example') ? ['url'] : []),
];

/** Vrai quand le site peut être montré aux moteurs de recherche. */
export const pretPourLigne = champsManquants.length === 0;
