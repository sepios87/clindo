/** Apparitions et profondeur au défilement, avec GSAP. Chargé une fois la page prête, jamais si les animations sont coupées. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const sousLEcran = (element: Element): boolean => element.getBoundingClientRect().top > innerHeight;

/** Les blocs entrent en montant, l'un après l'autre. Ceux qui sont déjà visibles ne bougent pas. */
function animerApparitions(): void {
  const blocs = gsap.utils.toArray<HTMLElement>('[data-revele]').filter((bloc) => sousLEcran(bloc));
  gsap.set(blocs, { autoAlpha: 0, y: 48 });
  ScrollTrigger.batch(blocs, {
    once: true,
    onEnter: (lot) =>
      gsap.to(lot, { autoAlpha: 1, clearProps: 'all', duration: 0.9, ease: 'power3.out', stagger: 0.09, y: 0 }),
    start: 'top 92%',
  });
}

/** Les illustrations glissent un peu moins vite que la page. */
function animerProfondeur(): void {
  for (const image of gsap.utils.toArray<HTMLElement>('[data-profondeur]')) {
    gsap.fromTo(
      image,
      { yPercent: 5 },
      {
        ease: 'none',
        scrollTrigger: { end: 'bottom top', scrub: 0.6, start: 'top bottom', trigger: image },
        yPercent: -5,
      },
    );
  }
}

/** Démarre les animations et renvoie de quoi tout remettre en place. */
export function animer(): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const contexte = gsap.context(() => {
    animerApparitions();
    animerProfondeur();
  });
  // Une liste filtrée ou une question ouverte change la hauteur de la page : on recalcule les déclencheurs.
  let attente: ReturnType<typeof setTimeout> | undefined;
  const recalculer = (): void => {
    // Recalculer pendant un défilement l'arrêterait : on attend qu'il soit fini.
    if (ScrollTrigger.isScrolling()) {
      attente = setTimeout(recalculer, 250);
    } else {
      ScrollTrigger.refresh();
    }
  };
  const observateur = new ResizeObserver(() => {
    clearTimeout(attente);
    attente = setTimeout(recalculer, 250);
  });
  observateur.observe(document.body);
  return () => {
    observateur.disconnect();
    clearTimeout(attente);
    contexte.revert();
  };
}
