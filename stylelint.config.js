/** Bloc, élément et modificateur BEM : `bloc__element--modificateur`. */
const bem = '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$';

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],
  overrides: [
    {
      // Seuls ces fichiers ont le droit de définir des couleurs.
      files: ['src/styles/abstracts/_tokens.scss', 'src/styles/art/**/*.scss'],
      rules: { 'color-no-hex': null },
    },
  ],
  reportDescriptionlessDisables: true,
  reportInvalidScopeDisables: true,
  reportNeedlessDisables: true,
  rules: {
    'color-named': 'never',
    'color-no-hex': true,
    'declaration-no-important': true,
    'declaration-property-value-disallowed-list': { '/^transition/': [String.raw`/\ball\b/`], outline: ['none', '0'] },
    'font-weight-notation': 'numeric',
    'max-nesting-depth': [
      3,
      { ignore: ['blockless-at-rules', 'pseudo-classes'], ignoreAtRules: ['include', 'media', 'supports'] },
    ],
    'no-unknown-animations': null,
    'no-unknown-custom-properties': null,
    'selector-class-pattern': [
      bem,
      {
        message: (nom) => `La classe « ${nom} » doit suivre BEM : bloc__element--modificateur`,
        resolveNestedSelectors: true,
      },
    ],
    'selector-max-compound-selectors': 3,
    'selector-max-id': 0,
    'selector-max-specificity': '0,4,1',
    'unit-disallowed-list': [
      ['px'],
      {
        ignoreProperties: {
          px: ['/^(?:border|outline|text-decoration)/', 'box-shadow', 'transform', 'translate', '/^--/'],
        },
        message: 'Utiliser rem() : les tailles doivent suivre le réglage du visiteur.',
      },
    ],
  },
};
