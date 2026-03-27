// This file should produce lint violations. Do NOT fix it.
// Used by the test matrix to verify rules are active.

// Violation: noFloatingPromises (Biome nursery + ESLint type-aware)
export function badFloatingPromise() {
  fetch('/api/data');
}

// Violation: for-ai/no-bare-wrapper
export function badBareWrapper(x: string) {
  return x.trim();
}

// Violation: noUnusedImports (Biome)
import { readFileSync } from 'node:fs';

// Violation: noVar (Biome style)
export var badVar = 'should be const';

// Violation: noDoubleEquals (Biome suspicious)
export function badEquals(a: unknown) {
  return a == null;
}

// Violation: noDebugger (Biome suspicious)
export function badDebugger() {
  debugger;
  return true;
}
