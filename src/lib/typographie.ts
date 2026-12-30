/** Espaces insécables du français : jamais de « ? » ou de « : » seul en début de ligne. */
const INSECABLE = '\u{A0}';

/** Scripts et styles : leur contenu n'est pas du texte à lire. */
const BLOCS_BRUTS = /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gu;

/** Corrige un texte simple, par exemple avant de l'afficher depuis un script. */
export function typographier(texte: string): string {
  return texte.replaceAll(/ (?=[!:;?»])/gu, () => INSECABLE).replaceAll('« ', () => `«${INSECABLE}`);
}

const typographierTextes = (html: string): string => html.replaceAll(/>[^<>]+</gu, (texte) => typographier(texte));

/** Applique la typographie au texte d'une page, sans toucher aux scripts, aux styles ni aux balises. */
export function typographierHtml(html: string): string {
  const morceaux: string[] = [];
  let debut = 0;
  for (const bloc of html.matchAll(BLOCS_BRUTS)) {
    morceaux.push(typographierTextes(html.slice(debut, bloc.index)), bloc[0]);
    debut = bloc.index + bloc[0].length;
  }
  return [...morceaux, typographierTextes(html.slice(debut))].join('');
}
