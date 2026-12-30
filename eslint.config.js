// @ts-check
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import perfectionist from 'eslint-plugin-perfectionist';
import regexp from 'eslint-plugin-regexp';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const fichiersTs = ['**/*.ts'];

export default defineConfig([
  { ignores: ['dist/', '.astro/', '.wrangler/', 'coverage/', 'playwright-report/', 'test-results/'] },
  { linterOptions: { reportUnusedDisableDirectives: 'error', reportUnusedInlineConfigs: 'error' } },

  js.configs.recommended,
  /** @type {import('eslint').Linter.Config} */ (sonarjs.configs?.['recommended']),
  unicorn.configs.recommended,
  regexp.configs['flat/all'],
  perfectionist.configs['recommended-natural'],

  // Règles de base, pour tout le code.
  {
    rules: {
      'array-callback-return': ['error', { checkForEach: true }],
      'arrow-body-style': 'error',
      complexity: ['error', 12],
      'consistent-return': 'error',
      curly: ['error', 'all'],
      'default-case-last': 'error',
      eqeqeq: ['error', 'always'],
      'max-depth': ['error', 3],
      'max-params': ['error', 4],
      'no-alert': 'error',
      'no-await-in-loop': 'error',
      'no-console': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-eval': 'error',
      'no-implicit-coercion': 'error',
      'no-nested-ternary': 'error',
      'no-new-func': 'error',
      'no-param-reassign': 'error',
      'no-return-assign': ['error', 'always'],
      'no-self-compare': 'error',
      'no-template-curly-in-string': 'error',
      'no-unneeded-ternary': 'error',
      'no-unreachable-loop': 'error',
      'no-useless-rename': 'error',
      'no-var': 'error',
      'object-shorthand': 'error',
      // Les fonctions se suivent dans l'ordre de lecture, pas dans l'ordre alphabétique.
      'perfectionist/sort-modules': 'off',
      'prefer-const': 'error',
      'prefer-template': 'error',
      radix: 'error',

      // Le drapeau « v » n'est pas compris par Safari 16, encore utilisé.
      'regexp/require-unicode-sets-regexp': 'off',
      'require-atomic-updates': 'error',
      // Exceptions, chacune avec sa raison.
      // Le code est écrit en français : les noms anglais attendus par unicorn ne s'appliquent pas.
      'unicorn/consistent-boolean-name': 'off',
      // perfectionist décide déjà de l'ordre des membres d'une classe.
      'unicorn/consistent-class-member-order': 'off',
      'unicorn/name-replacements': 'off',
      // Les commentaires d'une ligne en `/** … */` et l'étoile en début de ligne sont le style de ce projet.
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      // Le DOM renvoie `null` : le remplacer partout par `undefined` ajouterait du code pour rien.
      'unicorn/no-null': 'off',
      'unicorn/single-line-block-comment-style': 'off',
    },
  },

  // TypeScript : le niveau le plus strict, avec analyse des types.
  {
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
    files: fichiersTs,
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
      '@typescript-eslint/explicit-member-accessibility': ['error', { accessibility: 'no-public' }],
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
      '@typescript-eslint/no-useless-empty-export': 'error',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/promise-function-async': 'error',
      '@typescript-eslint/require-array-sort-compare': 'error',
      '@typescript-eslint/strict-boolean-expressions': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      'consistent-return': 'off',
    },
  },

  // Astro et accessibilité : toutes les règles, en mode strict.
  astro.configs.all,
  {
    files: ['**/*.astro'],
    languageOptions: { globals: { ...globals.browser } },
    rules: {
      // Astro regroupe les scripts dans des fichiers, et la politique de sécurité interdit ceux en ligne.
      'astro/no-unsafe-inline-scripts': 'off',
      // Les attributs HTML sont rangés par importance (identifiant, type, état), pas par ordre alphabétique.
      'astro/sort-attributes': 'off',
      'perfectionist/sort-jsx-props': 'off',
      'unicorn/filename-case': 'off',
    },
  },
  astro.configs['jsx-a11y-strict'],
  {
    files: ['**/*.astro'],
    rules: {
      // Safari n'annonce plus une liste sans puces : role="list" le corrige.
      'astro/jsx-a11y/no-redundant-roles': ['error', { ol: ['list'], ul: ['list'] }],
      // Les scènes sont des SVG composés de plusieurs éléments : aucune balise <img> ne peut les remplacer.
      'astro/jsx-a11y/prefer-tag-over-role': 'off',
    },
  },
  {
    // Dessins produits à partir des maquettes : leur ordre suit celui des calques.
    files: ['src/art/**/*.astro'],
    rules: { 'perfectionist/sort-interfaces': 'off', 'perfectionist/sort-objects': 'off' },
  },

  { files: ['src/scripts/**/*.ts', 'public/**/*.js'], languageOptions: { globals: { ...globals.browser } } },
  {
    files: ['scripts/**/*.mjs', '*.config.*'],
    languageOptions: { globals: { ...globals.node } },
    rules: { 'no-console': 'off' },
  },
  {
    files: ['tests/**/*.ts'],
    rules: {
      // Les fonctions données à page.evaluate s'exécutent dans le navigateur : `document` y existe bien.
      'unicorn/isolated-functions': ['error', { overrideGlobals: { document: 'readonly' } }],
    },
  },
]);
