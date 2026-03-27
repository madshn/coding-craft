/**
 * Shared utilities for ESLint config composition.
 * Not exported from the package — internal use only.
 */

/**
 * Creates the typescript-eslint language options with projectService wiring.
 * @param {string} [rootDir] - Project root for tsconfig resolution. Defaults to process.cwd().
 * @returns {object} ESLint languageOptions config object
 */
export function createLanguageOptions(rootDir) {
  return {
    parserOptions: {
      projectService: true,
      tsconfigRootDir: rootDir ?? process.cwd(),
    },
  };
}

/**
 * Standard test file glob patterns.
 */
export const testFilePatterns = [
  '**/*.test.ts',
  '**/*.test.tsx',
  '**/*.spec.ts',
  '**/*.spec.tsx',
  'tests/**/*.ts',
  'tests/**/*.tsx',
];

/**
 * Test file overrides that relax strict rules for test code.
 * @returns {object} ESLint flat config object for test files
 */
export function createTestOverrides() {
  return {
    files: testFilePatterns,
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      'no-console': 'off',
    },
  };
}

/**
 * Standard ignore patterns for all ESLint configs.
 */
export const globalIgnorePatterns = [
  '**/node_modules/**',
  '**/dist/**',
  '**/.next/**',
  '**/.turbo/**',
  '**/coverage/**',
  '**/*.gen.ts',
  '**/*.generated.ts',
  '**/payload-types.ts',
  '**/migrations/**',
];
