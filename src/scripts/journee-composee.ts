/** « Composez votre journée » : on coche ses envies heure par heure, la scène suit, puis le film les rejoue. */
import { journee, type Profil } from '~/data/journee';
import { choisirConseils } from '~/lib/conseils';
import { calculerMonde, type Envie, type EtatJournee, suiteDuFilm } from '~/lib/monde';
import { typographier } from '~/lib/typographie';

import { animationsCoupees, appuyer, cible, montrerCalques, montrerVue, premier, tous } from './dom';
import { memo, noter } from './memo';

const FILM = 5;
const DUREE_OUVERTURE = 2.6;
const DUREE_ETAPE = 4.2;
const LIBELLES = {
  continuer: 'Continuer',
  pause: 'Pause',
  suite: 'La suite de la journée',
  voir: 'Voir ma journée en film',
};

const PROFILS: readonly Profil[] = [0, 1, 2, 3];
const versProfil = (valeur: string | undefined): Profil => PROFILS.find((profil) => String(profil) === valeur) ?? 0;

class JourneeComposee extends HTMLElement {
  readonly #ecranEtroit = matchMedia('(width < 60em)');
  #etat: EtatJournee = { envies: [], etroit: this.#ecranEtroit.matches, film: null, focus: null, heure: 0, profil: 0 };
  #film: gsap.core.Timeline | null = null;

  connectedCallback(): void {
    this.addEventListener('click', (evenement) => {
      this.#surClic(evenement);
    });
    this.addEventListener('change', (evenement) => {
      if (evenement.target instanceof HTMLInputElement) {
        this.#cocher(evenement.target);
      }
    });
    this.#ecranEtroit.addEventListener('change', ({ matches }) => {
      this.#changer({ etroit: matches });
    });
    this.#remettreAZero();
    this.#afficher();
  }

  #afficher(): void {
    const { film, heure, profil } = this.#etat;
    const monde = calculerMonde(this.#etat);
    const scene = premier(this, '[data-journee-scene] svg', SVGElement);
    const onglet = film === null ? heure : FILM;

    this.dataset['mode'] = film === null ? 'compose' : 'film';
    this.dataset['ton'] = monde.nuit ? 'nuit' : 'jour';
    this.style.setProperty('--journee-avancee', String(film !== null && monde.filmTermine ? FILM : monde.heure));
    this.style.setProperty('--journee-fond', String(monde.variables['--journee-fond']));
    if (scene !== null) {
      scene.setAttribute('viewBox', monde.viewBox);
      for (const [nom, valeur] of Object.entries(monde.variables)) {
        scene.style.setProperty(nom, String(valeur));
      }
      montrerCalques(scene, monde.calques);
      scene.querySelector('[data-texte="deg"]')?.replaceChildren(monde.degres);
    }
    montrerVue(this, `${String(heure)}-${String(profil)}`);
    this.#afficherBoutons(onglet, monde.heure);
    this.#legender(journee[monde.heure]?.heure ?? '', monde.legende);
    this.#decrire(monde.heure);
  }

  #afficherBoutons(onglet: number, avancee: number): void {
    const heures = tous(this, '[data-heure]', HTMLElement);
    appuyer(heures, heures[onglet] ?? null);
    for (const [rang, bouton] of heures.entries()) {
      bouton.dataset['passe'] = String(rang <= avancee || rang === onglet);
    }
    const profils = tous(this, '[data-profil]', HTMLElement);
    appuyer(profils, profils[this.#etat.profil] ?? null);
    const suite = premier(this, '[data-suite]', HTMLElement);
    suite?.replaceChildren(onglet === FILM - 1 ? LIBELLES.voir : LIBELLES.suite);
  }

  #arreter(): void {
    this.#film?.kill();
    this.#film = null;
  }

  #changer(changement: Partial<EtatJournee>): void {
    this.#etat = { ...this.#etat, ...changement };
    this.#afficher();
  }

  #choisirHeure(rang: number): void {
    this.#arreter();
    if (rang === FILM) {
      void this.#jouer();
      return;
    }
    this.#changer({ film: null, focus: null, heure: rang });
  }

  #choisirProfil(profil: Profil): void {
    this.#arreter();
    this.#remettreAZero();
    noter({ envies: [], profil });
    this.#changer({ envies: [], film: null, focus: null, profil });
  }

  #cocher(case_: HTMLInputElement): void {
    const envie: Envie = { heure: this.#etat.heure, id: case_.value };
    const autres = this.#etat.envies.filter(({ heure, id }) => heure !== envie.heure || id !== envie.id);
    const envies = case_.checked ? [...autres, envie] : autres;
    noter({ envies });
    this.#changer({ envies, focus: case_.checked ? envie.id : null });
  }

  /** Les trois choses à installer en premier, d'après les envies cochées. */
  #conseiller(): void {
    const { envies, profil } = this.#etat;
    const cartes = tous(this, '[data-conseil]', HTMLElement);
    const conseils = choisirConseils({ envies, profil });
    for (const [rang, { texte, titre }] of conseils.entries()) {
      const carte = cartes[rang];
      if (carte === undefined) {
        continue;
      }

      premier(carte, 'h4', HTMLElement)?.replaceChildren(typographier(titre));
      premier(carte, 'p', HTMLElement)?.replaceChildren(typographier(texte));
    }
  }

  #decrire(heure: number): void {
    const alt =
      this.#etat.film === null ? journee[heure]?.alt : 'Votre journée animée, avec les choix que vous avez cochés';
    this.querySelector('[role="img"]')?.setAttribute('aria-label', alt ?? '');
  }

  /** Le film est une frise GSAP : on peut le mettre en pause et la barre avance avec lui. */
  async #jouer(): Promise<void> {
    const { gsap } = await import('gsap');
    this.#arreter();
    this.#changer({ film: 0, focus: null });
    const etapes = suiteDuFilm(this.#etat.envies, this.#etat.profil).length + 1;
    const film = gsap.timeline({
      onComplete: () => {
        this.#conseiller();
        this.#marquerLecture('fini');
      },
      onUpdate: () => {
        this.style.setProperty('--film-avancee', film.progress().toFixed(4));
      },
    });
    for (let etape = 1; etape <= etapes; etape += 1) {
      film.call(
        () => {
          this.#changer({ film: etape });
        },
        [],
        DUREE_OUVERTURE + (etape - 1) * DUREE_ETAPE,
      );
    }
    this.#film = film;
    this.#marquerLecture('lecture');
    if (!animationsCoupees()) {
      this.querySelector('[data-journee-scene]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  #legender(heure: string, texte: null | string): void {
    const legende = premier(this, '[data-legende]', HTMLElement);
    if (legende === null || legende.dataset['texte'] === (texte ?? '')) {
      return;
    }
    legende.dataset['texte'] = texte ?? '';
    if (texte === null) {
      legende.replaceChildren();
      return;
    }
    const bulle = document.createElement('p');
    bulle.className = 'journee__legende';
    const moment = document.createElement('strong');
    moment.className = 'journee__legende-heure';
    moment.textContent = heure;
    bulle.append(moment, ` ${texte}`);
    legende.replaceChildren(bulle);
  }

  #marquerLecture(lecture: 'fini' | 'lecture' | 'pause'): void {
    this.dataset['lecture'] = lecture;
    premier(this, '[data-pause]', HTMLElement)?.replaceChildren(
      lecture === 'pause' ? LIBELLES.continuer : LIBELLES.pause,
    );
  }

  #mettreEnPause(): void {
    if (this.#film === null) {
      return;
    }
    const enPause = !this.#film.paused();
    this.#film.paused(enPause);
    this.#marquerLecture(enPause ? 'pause' : 'lecture');
  }

  /** Décoche tout : le navigateur garde parfois les cases d'une visite précédente. */
  #remettreAZero(): void {
    for (const case_ of tous(this, 'input[type="checkbox"]', HTMLInputElement)) {
      case_.checked = false;
    }
    noter({ envies: [], profil: memo.profil });
  }

  #surClic(evenement: Event): void {
    const heure = cible(evenement, '[data-heure]');
    const profil = cible(evenement, '[data-profil]');
    if (heure !== null) {
      this.#choisirHeure(Number(heure.dataset['heure']));
    } else if (profil !== null) {
      this.#choisirProfil(versProfil(profil.dataset['profil']));
    } else if (cible(evenement, '[data-suite]') !== null) {
      this.#choisirHeure(this.#etat.heure + 1);
    } else if (cible(evenement, '[data-pause]') !== null) {
      this.#mettreEnPause();
    } else if (cible(evenement, '[data-passer]') !== null) {
      this.#film?.paused(false).progress(1);
      premier(this, '.journee__fin a', HTMLElement)?.focus({ preventScroll: true });
    } else if (cible(evenement, '[data-revoir]') !== null) {
      this.#choisirHeure(FILM);
    }
  }
}

customElements.define('journee-composee', JourneeComposee);
