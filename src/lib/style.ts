export type Variables = Readonly<Record<`--${string}`, number | string>>;

/** Transforme des variables CSS en attribut `style`. */
export function enStyle(variables: Variables): string {
  return Object.entries(variables)
    .map(([nom, valeur]) => `${nom}:${String(valeur)}`)
    .join(';');
}
