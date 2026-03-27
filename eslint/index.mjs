import { typeAware } from './type-aware.mjs';
import { aiGuardrails } from './ai-guardrails.mjs';
import { nextRules } from './next.mjs';
import { viteSpaRules } from './vite-spa.mjs';
import { tauriRules } from './tauri.mjs';

/**
 * Next.js ESLint config — all layers assembled.
 * @param {{ rootDir?: string }} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function next(options) {
  return [...typeAware(options), ...nextRules(), ...aiGuardrails()];
}

/**
 * Vite SPA ESLint config — all layers assembled.
 * @param {{ rootDir?: string }} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function viteSpa(options) {
  return [...typeAware(options), ...viteSpaRules(), ...aiGuardrails()];
}

/**
 * Tauri desktop ESLint config — all layers assembled.
 * @param {{ rootDir?: string }} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function tauri(options) {
  return [...typeAware(options), ...tauriRules(), ...aiGuardrails()];
}

// Re-export individual layers for advanced composition
export { typeAware } from './type-aware.mjs';
export { aiGuardrails } from './ai-guardrails.mjs';
