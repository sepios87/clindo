/** Données structurées (schema.org) lues par les moteurs de recherche. Rien n'y est inventé : un champ vide est omis. */
import { chemins } from '~/data/navigation';
import { questions } from '~/data/questions';
import { site, zone } from '~/data/site';

type Noeud = Readonly<Record<string, unknown>>;

const absolu = (chemin: string): string => new URL(chemin, site.url).href;
const ENTREPRISE = absolu('/#entreprise');

const siRempli = (cle: string, valeur: string): Noeud => (valeur === '' ? {} : { [cle]: valeur });

function entreprise(): Noeud {
  const adresse =
    site.ville === ''
      ? {}
      : {
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'FR',
            addressLocality: site.ville,
            ...siRempli('postalCode', site.codePostal),
            ...siRempli('streetAddress', site.adresse),
          },
        };
  return {
    '@id': ENTREPRISE,
    '@type': 'HomeAndConstructionBusiness',
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: { '@type': 'GeoCoordinates', latitude: 45.8336, longitude: 1.2611 },
      geoRadius: zone.rayon * 1000,
    },
    description: 'Installation domotique simple, pour toute la famille, le grand âge et le handicap.',
    image: absolu('/partage.jpg'),
    logo: absolu('/icone-512.png'),
    name: site.nom,
    url: site.url,
    ...siRempli('email', site.email),
    ...siRempli('legalName', site.raisonSociale),
    ...adresse,
  };
}

function prestation(nom: string, description: string, chemin: string): Noeud {
  return {
    '@type': 'Service',
    description,
    name: nom,
    provider: { '@id': ENTREPRISE },
    serviceType: nom,
    url: absolu(chemin),
  };
}

function faq(): Noeud {
  return {
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, reponse }) => ({
      '@type': 'Question',
      acceptedAnswer: { '@type': 'Answer', text: reponse },
      name: question,
    })),
  };
}

function ariane(nom: string, chemin: string): Noeud {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', item: absolu(chemins.accueil), name: 'Accueil', position: 1 },
      { '@type': 'ListItem', item: absolu(chemin), name: nom, position: 2 },
    ],
  };
}

interface Page {
  readonly chemin: string;
  readonly description: string;
  readonly nom: string;
  readonly titre: string;
}

/** Le graphe d'une page, prêt à être écrit dans une balise `<script type="application/ld+json">`. */
export function decrirePage({ chemin, description, nom, titre }: Page): string {
  const accueil = chemin === chemins.accueil;
  const services: Readonly<Record<string, Noeud>> = {
    [chemins.handicap]: prestation('Domotique pour le handicap', description, chemin),
    [chemins.installation]: prestation('Installation domotique', description, chemin),
    [chemins.seniors]: prestation('Domotique pour les personnes âgées', description, chemin),
    [chemins.surdite]: prestation('Domotique pour les personnes sourdes ou malentendantes', description, chemin),
  };
  const service = services[chemin];
  const graphe: readonly Noeud[] = [
    entreprise(),
    {
      '@id': absolu('/#site'),
      '@type': 'WebSite',
      inLanguage: 'fr-FR',
      name: site.nom,
      publisher: { '@id': ENTREPRISE },
      url: site.url,
    },
    {
      '@type': 'WebPage',
      description,
      inLanguage: 'fr-FR',
      isPartOf: { '@id': absolu('/#site') },
      name: titre,
      url: absolu(chemin),
    },
    accueil ? faq() : ariane(nom, chemin),
    ...(service === undefined ? [] : [service]),
  ];
  // « < » est échappé pour qu'aucun texte ne puisse fermer la balise.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graphe }).replaceAll('<', String.raw`\u003C`);
}
