/** L'adresse où le site est servi : « / » sur clindo.fr, « /clindo/ » pour la version d'essai de GitHub Pages. */
const base = import.meta.env.BASE_URL;

/** La version d'essai n'a pas de serveur : son formulaire n'envoie rien, et elle reste hors des moteurs de recherche. */
export const versionEssai = base !== '/';

export const avecBase = (chemin: string): string => `${base}${chemin.replace(/^\//u, '')}`;

/** Le chemin de la page tel qu'il sera sur clindo.fr. */
export const sansBase = (chemin: string): string =>
  chemin.startsWith(base) ? `/${chemin.slice(base.length)}` : chemin;
