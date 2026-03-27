import forAi from 'eslint-for-ai';
import importX from 'eslint-plugin-import-x';
import { testFilePatterns } from './utils.mjs';

/**
 * Layer 4: AI-specific guardrails.
 * Catches common LLM coding mistakes: bare wrappers, mock-only tests,
 * dead code after try-catch, unnecessary classes/interfaces.
 *
 * @returns {import('eslint').Linter.Config[]}
 */
export function aiGuardrails() {
  return [
    {
      files: ['**/*.{ts,tsx,mts,cts}'],
      plugins: {
        'for-ai': forAi,
        'import-x': importX,
      },
      rules: {
        // --- eslint-for-ai rules ---
        'for-ai/no-bare-wrapper': 'error',
        'for-ai/no-code-after-try-catch': 'error',
        'for-ai/no-constant-assertion': 'error',
        'for-ai/no-interface': 'warn',
        'for-ai/no-mock-only-test': 'error',
        'for-ai/no-standalone-class': 'warn',

        // --- Import hygiene ---
        'import-x/first': 'error',
        'import-x/no-duplicates': 'error',
        'import-x/no-commonjs': 'error',
        'import-x/newline-after-import': 'error',
      },
    },
    {
      files: testFilePatterns,
      rules: {
        // Relax in tests: standalone classes are fine for test helpers
        'for-ai/no-standalone-class': 'off',
      },
    },
  ];
}
