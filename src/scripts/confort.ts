/** Le panneau « Confort de lecture ». Les réglages sont appliqués dès le début de la page par public/confort.js. */
import { premier, tous } from './dom';

const CLE = 'clindo-confort';
const REGLAGES = ['taille', 'contraste', 'animations'] as const;

function enregistrer(reglages: Readonly<Record<string, string>>): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(reglages));
  } catch {
    // Navigation privée : les réglages valent pour cette page seulement.
  }
}

export function preparerConfort(): void {
  const formulaire = premier(document, '[data-confort]', HTMLFormElement);
  if (formulaire === null) {
    return;
  }
  const page = document.documentElement;
  const cocher = (): void => {
    for (const choix of tous(formulaire, 'input[type="radio"]', HTMLInputElement)) {
      choix.checked = (page.dataset[choix.name] ?? 'normal') === choix.value;
    }
  };
  cocher();
  formulaire.addEventListener('change', () => {
    const donnees = new FormData(formulaire);
    const reglages: Record<string, string> = {};
    for (const nom of REGLAGES) {
      const valeur = donnees.get(nom);
      if (typeof valeur === 'string' && valeur !== 'normal') {
        reglages[nom] = valeur;
        page.dataset[nom] = valeur;
      } else {
        // eslint-disable-next-line @typescript-eslint/no-dynamic-delete -- le nom vient de la liste REGLAGES
        delete page.dataset[nom];
      }
    }
    enregistrer(reglages);
    document.dispatchEvent(new Event('confort'));
  });
  formulaire.addEventListener('submit', (evenement) => {
    evenement.preventDefault();
    formulaire.closest('aside')?.hidePopover();
  });
  formulaire.addEventListener('reset', () => {
    for (const nom of REGLAGES) {
      page.removeAttribute(`data-${nom}`);
    }
    enregistrer({});
    queueMicrotask(cocher);
    document.dispatchEvent(new Event('confort'));
  });
}
