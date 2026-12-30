import { type DemandeRappel, lireDemande, MOMENTS } from '../src/lib/rappel';

export interface Environnement {
  readonly BREVO_API_KEY?: string;
  readonly EMAIL_DESTINATAIRE?: string;
  readonly EMAIL_EXPEDITEUR?: string;
  readonly LIMITEUR?: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
}

const BREVO = 'https://api.brevo.com/v3/smtp/email';
const TAILLE_MAX = 5000;
const DELAI_MAX = 8000;

type Resultat = 'envoye' | 'indisponible' | 'invalide' | 'limite' | 'refuse';

const STATUTS: Readonly<Record<Resultat, number>> = {
  envoye: 200,
  indisponible: 503,
  invalide: 422,
  limite: 429,
  refuse: 403,
};

/** Le script du site attend du JSON ; sans JavaScript, le visiteur est redirigé vers une page. */
function repondre(requete: Request, resultat: Resultat): Response {
  if (requete.headers.get('accept')?.includes('application/json') === true) {
    return Response.json({ resultat }, { headers: { 'cache-control': 'no-store' }, status: STATUTS[resultat] });
  }
  const page = resultat === 'envoye' ? '/merci/' : '/demande-non-envoyee/';
  return new Response(null, { headers: { 'cache-control': 'no-store', location: page }, status: 303 });
}

function champ(formulaire: FormData, nom: string): string {
  const valeur = formulaire.get(nom);
  return typeof valeur === 'string' ? valeur : '';
}

async function lireFormulaire(requete: Request): Promise<FormData | null> {
  if (Number(requete.headers.get('content-length') ?? 0) > TAILLE_MAX) {
    return null;
  }
  try {
    return await requete.formData();
  } catch {
    return null;
  }
}

async function transmettre(demande: DemandeRappel, env: Environnement): Promise<boolean> {
  const { BREVO_API_KEY: cle = '', EMAIL_DESTINATAIRE: vers = '', EMAIL_EXPEDITEUR: de = '' } = env;
  if (cle === '' || vers === '' || de === '') {
    return false;
  }
  const prenom = demande.prenom === '' ? 'Prénom non indiqué' : demande.prenom;
  const consigne = `${demande.reponse === 'sms' ? 'Écrire par SMS à' : 'Rappeler'} ${prenom}, ${MOMENTS[demande.moment]}`;
  try {
    const reponse = await fetch(BREVO, {
      body: JSON.stringify({
        sender: { email: de, name: 'Site Clindo' },
        subject: consigne,
        textContent: `${consigne}.\n${demande.telephone}`,
        to: [{ email: vers }],
      }),
      headers: { accept: 'application/json', 'api-key': cle, 'content-type': 'application/json' },
      method: 'POST',
      signal: AbortSignal.timeout(DELAI_MAX),
    });
    return reponse.ok;
  } catch {
    return false;
  }
}

async function traiter(requete: Request, env: Environnement): Promise<Resultat> {
  // Un formulaire envoyé depuis un autre site est refusé.
  if (requete.headers.get('origin') !== new URL(requete.url).origin) {
    return 'refuse';
  }
  const adresse = requete.headers.get('cf-connecting-ip') ?? 'inconnue';
  const limite = await env.LIMITEUR?.limit({ key: adresse });
  if (limite?.success === false) {
    return 'limite';
  }
  const formulaire = await lireFormulaire(requete);
  if (formulaire === null) {
    return 'invalide';
  }
  // Champ invisible : seul un robot le remplit. On lui répond comme si tout allait bien.
  if (champ(formulaire, 'site-web') !== '') {
    return 'envoye';
  }
  const demande = lireDemande({
    moment: champ(formulaire, 'moment'),
    prenom: champ(formulaire, 'prenom'),
    reponse: champ(formulaire, 'reponse'),
    telephone: champ(formulaire, 'telephone'),
  });
  if (demande === null) {
    return 'invalide';
  }
  return (await transmettre(demande, env)) ? 'envoye' : 'indisponible';
}

export async function envoyerDemande(requete: Request, env: Environnement): Promise<Response> {
  return requete.method === 'POST'
    ? repondre(requete, await traiter(requete, env))
    : new Response(null, { headers: { allow: 'POST' }, status: 405 });
}
