/** Règles du formulaire de rappel, partagées entre le navigateur et le serveur. */
export const MOMENTS = {
  'apres-midi': "l'après-midi",
  indifferent: 'en journée',
  matin: 'le matin',
  soir: 'en fin de journée',
} as const;

/** Un appel, ou un SMS pour les personnes sourdes et celles qui préfèrent écrire. */
type Reponse = 'appel' | 'sms';

type Moment = keyof typeof MOMENTS;

export interface DemandeRappel {
  readonly moment: Moment;
  readonly prenom: string;
  readonly reponse: Reponse;
  readonly telephone: string;
}

const PRENOM_MAX = 60;

function estMoment(valeur: string): valeur is Moment {
  return Object.hasOwn(MOMENTS, valeur);
}

/** Renvoie un numéro français lisible (« 06 12 34 56 78 »), ou `null` s'il est incomplet. */
export function normaliserTelephone(saisie: string): null | string {
  const compact = saisie.replaceAll(/[\s()\-.]/gu, '').replace(/^(?:\+|00)330?/u, '0');
  return /^0[1-9]\d{8}$/u.test(compact) ? compact.replaceAll(/\d{2}(?=\d)/gu, '$& ') : null;
}

/** Un SMS n'arrive que sur un portable, en 06 ou 07. */
export const recoitSms = (telephone: string): boolean => /^0[67]/u.test(telephone);

/** Vérifie et nettoie une demande. Renvoie `null` si le numéro manque, est incomplet ou ne reçoit pas les SMS demandés. */
export function lireDemande(champs: {
  moment: string;
  prenom: string;
  reponse: string;
  telephone: string;
}): DemandeRappel | null {
  const telephone = normaliserTelephone(champs.telephone);
  const reponse: Reponse = champs.reponse === 'sms' ? 'sms' : 'appel';
  if (telephone === null || (reponse === 'sms' && !recoitSms(telephone))) {
    return null;
  }
  return {
    moment: estMoment(champs.moment) ? champs.moment : 'indifferent',
    prenom: champs.prenom
      .replaceAll(/\p{Cc}/gu, ' ')
      .trim()
      .slice(0, PRENOM_MAX),
    reponse,
    telephone,
  };
}

export function remercier(demande: DemandeRappel): string {
  const nom = demande.prenom === '' ? '' : ` ${demande.prenom}`;
  const action = demande.reponse === 'sms' ? 'On vous écrit par SMS' : 'On vous rappelle';
  return `Merci${nom}. ${action} au ${demande.telephone}, ${MOMENTS[demande.moment]}.`;
}
