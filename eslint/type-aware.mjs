import tseslint from 'typescript-eslint';
import {
  createLanguageOptions,
  createTestOverrides,
  globalIgnorePatterns,
} from './utils.mjs';

/**
 * Layer 2: Type-aware ESLint rules.
 * Requires the TypeScript compiler — run in CI/pre-push only, not pre-commit.
 *
 * @param {{ rootDir?: string }} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function typeAware(options) {
  const rootDir = options?.rootDir;

  return [
    { ignores: globalIgnorePatterns },
    ...tseslint.configs.recommendedTypeChecked.map((config) => ({
      ...config,
      files: config.files ?? ['**/*.{ts,tsx,mts,cts}'],
    })),
    {
      files: ['**/*.{ts,tsx,mts,cts}'],
      languageOptions: createLanguageOptions(rootDir),
      rules: {
        // --- Type-aware rules (the reason this layer exists) ---
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/no-misused-promises': 'error',
        '@typescript-eslint/strict-boolean-expressions': 'warn',
        '@typescript-eslint/switch-exhaustiveness-check': 'error',
        '@typescript-eslint/no-unnecessary-condition': 'warn',
        '@typescript-eslint/no-unnecessary-type-assertion': 'error',
        '@typescript-eslint/consistent-type-imports': [
          'error',
          { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
        ],
        '@typescript-eslint/no-unsafe-assignment': 'error',
        '@typescript-eslint/no-unsafe-call': 'error',
        '@typescript-eslint/no-unsafe-member-access': 'error',
        '@typescript-eslint/no-unsafe-return': 'error',
        '@typescript-eslint/no-unsafe-argument': 'error',
        '@typescript-eslint/prefer-readonly': 'warn',

        // --- Disabled: covered by Biome ---
        '@typescript-eslint/no-unused-vars': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        'prefer-const': 'off',
        '@typescript-eslint/prefer-optional-chain': 'off',
        '@typescript-eslint/consistent-type-definitions': 'off',
      },
    },
    createTestOverrides(),
  ];
}
