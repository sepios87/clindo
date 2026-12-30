import { describe, expect, it } from 'vitest';

import { exemple } from '~/data/page-prix';
import { base, ensemble, idees } from '~/data/prix';
import { compter, enFourchette, estimer, estimerObjets, premierPrix, raconter } from '~/lib/prix';

describe('la fourchette de prix', () => {
  it('ne dit rien sans idée choisie', () => {
    expect(estimer(new Set())).toBeNull();
    expect(estimer(new Set(['inconnue']))).toBeNull();
  });

  it('compte le boîtier commun à partir de deux idées', () => {
    expect(estimer(new Set(['capteurs']))).toStrictEqual({ max: 400, min: 250 });
    expect(estimer(new Set(['capteurs', 'chauffage']))).toStrictEqual({ max: 1050, min: 650 });
  });

  it('donne un exemple dont les lignes font bien le total', () => {
    const lignes = [estimerObjets(exemple), ensemble, base];
    expect(estimer(exemple)).toStrictEqual({
      max: lignes.reduce((total, { max }) => total + max, 0),
      min: lignes.reduce((total, { min }) => total + min, 0),
    });
    expect(enFourchette({ max: 1600, min: 950 })).toMatch(/^950 à 1\s600\s€$/u);
  });

  it('annonce la plus petite installation', () => {
    expect(premierPrix).toBe(250);
    expect(idees.every(({ max, min }) => min < max)).toBe(true);
  });
});

describe('le récit', () => {
  it("dit ce qu'une seule envie change", () => {
    expect(raconter(new Set(['voix']))).toBe('Vous le dites, et la maison le fait.');
  });

  it('montre tout ce qui se fait ensemble', () => {
    expect(raconter(new Set(['lumiere', 'serrure']))).toBe(
      "Le soir, sans rien faire : les lumières s'éteignent et la porte se verrouille.",
    );
    expect(raconter(new Set(['lumiere', 'voix']))).toBe("Vous dites « bonne nuit » : les lumières s'éteignent.");
  });

  it('écrit les objets comptés', () => {
    expect(compter(new Set(['chauffage', 'voix']))).toBe('Pour 3 radiateurs et une enceinte.');
  });
});
