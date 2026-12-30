import { describe, expect, it } from 'vitest';

import { briques } from '~/data/conseils';
import { effets, journee } from '~/data/journee';
import { choisirConseils } from '~/lib/conseils';
import { calculerMonde, type EtatJournee, suiteDuFilm } from '~/lib/monde';
import { typographierHtml } from '~/lib/typographie';

const DEPART: EtatJournee = { envies: [], etroit: false, film: null, focus: null, heure: 0, profil: 0 };

describe('la journée', () => {
  it('associe un effet à chaque envie proposée', () => {
    const ids = journee.flatMap(({ choix }) => choix.flat().map(({ id }) => id));
    expect(ids.filter((id) => effets[id] === undefined)).toStrictEqual([]);
  });

  it('ouvre les volets quand on le demande', () => {
    const ferme = calculerMonde(DEPART);
    const ouvert = calculerMonde({ ...DEPART, envies: [{ heure: 0, id: 'volet' }], focus: 'volet', profil: 1 });
    expect(ferme.variables['--w-volet-c']).toBe('translateY(0.0px)');
    expect(ouvert.variables['--w-volet-c']).not.toBe('translateY(0.0px)');
    expect(ouvert.calques.has('c-mamie-s')).toBe(true);
    expect(ouvert.legende).toBe('Les volets se lèvent tout seuls.');
  });

  it('déverrouille la serrure sans ouvrir la porte', () => {
    for (const [id, profil] of [
      ['porte', 1],
      ['aide', 1],
      ['porte', 2],
    ] as const) {
      const { calques, variables } = calculerMonde({
        ...DEPART,
        envies: [{ heure: 1, id }],
        focus: id,
        heure: 1,
        profil,
      });
      expect(calques.has('deverrou')).toBe(true);
      expect(variables['--w-porte']).toBe('none');
    }
  });

  it('propose un exemple de film sans envie cochée, puis se termine', () => {
    const etapes = suiteDuFilm([], 0).length;
    expect(etapes).toBe(journee.length);
    expect(calculerMonde({ ...DEPART, film: 0 }).filmTermine).toBe(false);
    expect(calculerMonde({ ...DEPART, film: etapes + 1 }).filmTermine).toBe(true);
  });

  it('range les envies dans l’ordre de la journée', () => {
    const envies = [
      { heure: 4, id: 'fumee' },
      { heure: 0, id: 'cafe' },
    ];
    expect(suiteDuFilm(envies, 0).map(({ id }) => id)).toStrictEqual(['cafe', 'fumee']);
  });
});

describe('les conseils', () => {
  it('en donne toujours trois, même sans envie cochée', () => {
    expect(choisirConseils({ envies: [], profil: 0 })).toHaveLength(3);
  });

  it('met la commande en premier pour une personne handicapée', () => {
    expect(choisirConseils({ envies: [], profil: 2 })[0]).toBe(briques.commande);
  });

  it('met les alertes visibles en premier pour une personne sourde', () => {
    expect(choisirConseils({ envies: [], profil: 3 })[0]).toBe(briques.signal);
  });
});

const INSECABLE = '\u{A0}';

describe('la typographie', () => {
  it('pose des espaces insécables dans le texte, jamais dans les scripts', () => {
    expect(typographierHtml('<p>Ça va ?</p><script>a ? b : c</script>')).toBe(
      `<p>Ça va${INSECABLE}?</p><script>a ? b : c</script>`,
    );
  });
});
