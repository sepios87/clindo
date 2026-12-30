/** Le formulaire « On vous rappelle » : vérifie le numéro, envoie la demande, confirme sans changer de page. */
import { lireDemande, normaliserTelephone, recoitSms, remercier } from '~/lib/rappel';

import { cible, premier } from './dom';
import { memo, suivreMemo } from './memo';

const ERREURS = {
  envoi: "L'envoi n'a pas marché. Vérifiez votre connexion, puis réessayez dans un instant.",
  fixe: 'Pour un SMS, il faut un numéro de portable, qui commence par 06 ou 07.',
  incomplet: 'Ce numéro semble incomplet. Il faut 10 chiffres, par exemple 06 12 34 56 78.',
  limite: 'Vous avez déjà fait plusieurs demandes. Réessayez dans une minute.',
  vide: 'Il nous manque votre numéro pour vous répondre.',
};

const STATUT_LIMITE = 429;
const STATUT_INVALIDE = 422;

const texte = (donnees: FormData, nom: string): string => {
  const valeur = donnees.get(nom);
  return typeof valeur === 'string' ? valeur : '';
};

function expliquerNumero(saisie: string): string {
  if (saisie.trim() === '') {
    return ERREURS.vide;
  }
  const numero = normaliserTelephone(saisie);
  return numero === null || recoitSms(numero) ? ERREURS.incomplet : ERREURS.fixe;
}

function expliquer(statut: number): string {
  if (statut === STATUT_LIMITE) {
    return ERREURS.limite;
  }
  return statut === STATUT_INVALIDE ? ERREURS.incomplet : ERREURS.envoi;
}

class FormulaireRappel extends HTMLElement {
  connectedCallback(): void {
    const formulaire = premier(this, 'form', HTMLFormElement);
    if (formulaire === null) {
      return;
    }
    formulaire.noValidate = true;
    formulaire.addEventListener('submit', (evenement) => {
      evenement.preventDefault();
      void this.#envoyer(formulaire);
    });
    formulaire.addEventListener('input', ({ target }) => {
      if (target instanceof HTMLInputElement && (target.type === 'tel' || target.name === 'reponse')) {
        this.#signaler('');
      }
    });
    this.addEventListener('click', (evenement) => {
      if (cible(evenement, '[data-corriger]') === null) {
        return;
      }

      this.dataset['envoye'] = 'false';
      this.#telephone()?.focus();
    });
    suivreMemo(() => {
      this.#rappelerChoix();
    });
  }

  async #envoyer(formulaire: HTMLFormElement): Promise<void> {
    const donnees = new FormData(formulaire);
    const telephone = texte(donnees, 'telephone');
    const demande = lireDemande({
      moment: texte(donnees, 'moment'),
      prenom: texte(donnees, 'prenom'),
      reponse: texte(donnees, 'reponse'),
      telephone,
    });
    if (demande === null) {
      this.#signaler(expliquerNumero(telephone));
      this.#telephone()?.focus();
      return;
    }
    this.#occuper(true);
    try {
      const reponse = await fetch(formulaire.action, {
        body: donnees,
        headers: { accept: 'application/json' },
        method: 'POST',
      });
      if (reponse.ok) {
        this.#remercier(remercier(demande));
      } else {
        this.#signalerEnvoi(expliquer(reponse.status));
      }
    } catch {
      this.#signalerEnvoi(ERREURS.envoi);
    } finally {
      this.#occuper(false);
    }
  }

  #occuper(occupe: boolean): void {
    const bouton = premier(this, '[type="submit"]', HTMLButtonElement);
    bouton?.setAttribute('aria-disabled', String(occupe));
    this.dataset['occupe'] = String(occupe);
  }

  #rappelerChoix(): void {
    const bloc = premier(this, '[data-memo]', HTMLElement);
    if (bloc === null) {
      return;
    }
    const nombre = memo.envies.length;
    const envies = nombre > 1 ? `les ${String(nombre)} envies cochées` : "l'envie cochée";
    bloc.hidden = nombre === 0;
    bloc.textContent = `Gardez cette page ouverte : ${envies} dans votre journée nous aideront à préparer notre échange.`;
  }

  #remercier(message: string): void {
    this.#signalerEnvoi('');
    premier(this, '[data-merci]', HTMLElement)?.replaceChildren(message);
    this.dataset['envoye'] = 'true';
    premier(this, '[data-confirmation] h3', HTMLElement)?.focus({ preventScroll: true });
  }

  #signaler(message: string): void {
    this.#telephone()?.setAttribute('aria-invalid', String(message !== ''));
    premier(this, '[data-erreur-telephone]', HTMLElement)?.replaceChildren(message);
  }

  #signalerEnvoi(message: string): void {
    premier(this, '[data-erreur-envoi]', HTMLElement)?.replaceChildren(message);
  }

  #telephone(): HTMLInputElement | null {
    return premier(this, 'input[type="tel"]', HTMLInputElement);
  }
}

customElements.define('formulaire-rappel', FormulaireRappel);
