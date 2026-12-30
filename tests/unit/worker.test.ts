import { afterEach, describe, expect, it, vi } from 'vitest';

import { type Environnement, envoyerDemande } from '../../worker/rappel';

const SITE = 'https://clindo.example';
const COMPLET: Environnement = {
  BREVO_API_KEY: 'cle-de-test',
  EMAIL_DESTINATAIRE: 'rappel@clindo.example',
  EMAIL_EXPEDITEUR: 'site@clindo.example',
};

function demander(champs: Readonly<Record<string, string>>, entetes: Readonly<Record<string, string>> = {}): Request {
  return new Request(`${SITE}/api/rappel`, {
    body: new URLSearchParams(champs),
    headers: { accept: 'application/json', origin: SITE, ...entetes },
    method: 'POST',
  });
}

function simulerBrevo(status: number): ReturnType<typeof vi.fn<typeof fetch>> {
  const envoi = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status }));
  vi.stubGlobal('fetch', envoi);
  return envoi;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('envoyerDemande', () => {
  it('transmet seulement ce que la personne a rempli', async () => {
    const envoi = simulerBrevo(201);
    const reponse = await envoyerDemande(
      demander({ envies: 'secret', moment: 'soir', prenom: 'Léa', reponse: 'sms', telephone: '0612345678' }),
      COMPLET,
    );
    expect(reponse.status).toBe(200);
    const corps = envoi.mock.calls[0]?.[1]?.body;
    expect(corps).toContain('06 12 34 56 78');
    expect(corps).toContain('Écrire par SMS à Léa');
    expect(corps).not.toContain('secret');
  });

  it('refuse un formulaire venu d’un autre site', async () => {
    const envoi = simulerBrevo(201);
    const reponse = await envoyerDemande(
      demander({ telephone: '0612345678' }, { origin: 'https://autre.example' }),
      COMPLET,
    );
    expect(reponse.status).toBe(403);
    expect(envoi).not.toHaveBeenCalled();
  });

  it('ignore les robots sans le leur dire', async () => {
    const envoi = simulerBrevo(201);
    const reponse = await envoyerDemande(demander({ 'site-web': 'x', telephone: '0612345678' }), COMPLET);
    expect(reponse.status).toBe(200);
    expect(envoi).not.toHaveBeenCalled();
  });

  it('signale un numéro incomplet', async () => {
    simulerBrevo(201);
    const reponse = await envoyerDemande(demander({ telephone: '06' }), COMPLET);
    expect(reponse.status).toBe(422);
  });

  it('prévient quand l’envoi échoue ou n’est pas réglé', async () => {
    simulerBrevo(500);
    const [panne, sansCle] = await Promise.all([
      envoyerDemande(demander({ telephone: '0612345678' }), COMPLET),
      envoyerDemande(demander({ telephone: '0612345678' }), {}),
    ]);
    expect([panne.status, sansCle.status]).toStrictEqual([503, 503]);
  });

  it('limite le nombre de demandes', async () => {
    simulerBrevo(201);
    const limite = {
      ...COMPLET,
      LIMITEUR: { limit: vi.fn<() => Promise<{ success: boolean }>>().mockResolvedValue({ success: false }) },
    };
    const reponse = await envoyerDemande(demander({ telephone: '0612345678' }), limite);
    expect(reponse.status).toBe(429);
  });

  it('redirige vers une page quand JavaScript est coupé', async () => {
    simulerBrevo(201);
    const [envoyee, ratee] = await Promise.all([
      envoyerDemande(demander({ telephone: '0612345678' }, { accept: 'text/html' }), COMPLET),
      envoyerDemande(demander({ telephone: '' }, { accept: 'text/html' }), COMPLET),
    ]);
    expect(envoyee.headers.get('location')).toBe('/merci/');
    expect(ratee.headers.get('location')).toBe('/demande-non-envoyee/');
  });
});
