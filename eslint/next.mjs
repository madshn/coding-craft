import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/**
 * Layer 3a: Next.js-specific ESLint rules.
 * Requires @next/eslint-plugin-next as peer dependency.
 *
 * @returns {import('eslint').Linter.Config[]}
 */
export function nextRules() {
  let nextPlugin;
  try {
    nextPlugin = require('@next/eslint-plugin-next');
  } catch {
    console.warn(
      `[@rightaim/coding-craft] @next/eslint-plugin-next not found (resolved from ${import.meta.url}). Next.js rules skipped.`,
    );
    return [];
  }

  return [
    {
      files: ['**/*.{ts,tsx,mts,cts,js,jsx}'],
      plugins: {
        '@next/next': nextPlugin,
      },
      rules: {
        '@next/next/no-html-link-for-pages': 'error',
        '@next/next/no-img-element': 'error',
        '@next/next/no-sync-scripts': 'error',
        '@next/next/google-font-display': 'warn',
        '@next/next/no-page-custom-font': 'warn',
      },
    },
  ];
}
