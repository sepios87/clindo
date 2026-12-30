import { describe, expect, it } from 'vitest';

import { lireDemande, normaliserTelephone, remercier } from '~/lib/rappel';

describe('normaliserTelephone', () => {
  it.each([
    ['0612345678', '06 12 34 56 78'],
    ['06.12.34.56.78', '06 12 34 56 78'],
    ['+33 6 12 34 56 78', '06 12 34 56 78'],
    ['0033612345678', '06 12 34 56 78'],
    ['+33 (0)1 23 45 67 89', '01 23 45 67 89'],
  ])('met « %s » en forme', (saisie, attendu) => {
    expect(normaliserTelephone(saisie)).toBe(attendu);
  });

  it.each(['', '06 12', '0012345678', '06123456789', 'bonjour'])('refuse « %s »', (saisie) => {
    expect(normaliserTelephone(saisie)).toBeNull();
  });
});

describe('lireDemande', () => {
  it('nettoie le prénom et garde un moment connu', () => {
    expect(
      lireDemande({ moment: 'soir', prenom: '  Léa\r\nBcc: x  ', reponse: 'appel', telephone: '0612345678' }),
    ).toStrictEqual({
      moment: 'soir',
      prenom: 'Léa  Bcc: x',
      reponse: 'appel',
      telephone: '06 12 34 56 78',
    });
  });

  it('ne choisit pas de moment à la place du visiteur', () => {
    expect(lireDemande({ moment: 'minuit', prenom: '', reponse: '', telephone: '0612345678' })?.moment).toBe(
      'indifferent',
    );
  });

  it('refuse une demande sans numéro', () => {
    expect(lireDemande({ moment: 'matin', prenom: 'Léa', reponse: 'appel', telephone: '' })).toBeNull();
  });

  it('accepte un SMS sur un portable, pas sur un fixe', () => {
    const demande = { moment: 'matin', prenom: '', reponse: 'sms' };
    expect(lireDemande({ ...demande, telephone: '0712345678' })?.reponse).toBe('sms');
    expect(lireDemande({ ...demande, telephone: '0123456789' })).toBeNull();
  });
});

describe('remercier', () => {
  it('reste naturel sans prénom', () => {
    expect(remercier({ moment: 'apres-midi', prenom: '', reponse: 'appel', telephone: '06 12 34 56 78' })).toBe(
      "Merci. On vous rappelle au 06 12 34 56 78, l'après-midi.",
    );
    expect(remercier({ moment: 'matin', prenom: 'Léa', reponse: 'sms', telephone: '06 12 34 56 78' })).toBe(
      'Merci Léa. On vous écrit par SMS au 06 12 34 56 78, le matin.',
    );
  });
});
