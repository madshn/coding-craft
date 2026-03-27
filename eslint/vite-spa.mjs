import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/**
 * Layer 3b: Vite SPA-specific ESLint rules.
 * Requires eslint-plugin-react-refresh as peer dependency.
 *
 * @returns {import('eslint').Linter.Config[]}
 */
export function viteSpaRules() {
  let reactRefresh;
  try {
    reactRefresh = require('eslint-plugin-react-refresh');
  } catch {
    console.warn(
      `[@rightaim/coding-craft] eslint-plugin-react-refresh not found (resolved from ${import.meta.url}). React Refresh rules skipped.`,
    );
    return [];
  }

  return [
    {
      files: ['**/*.{ts,tsx,mts,cts,js,jsx}'],
      plugins: {
        'react-refresh': reactRefresh,
      },
      rules: {
        'react-refresh/only-export-components': [
          'warn',
          { allowConstantExport: true },
        ],
      },
    },
  ];
}
