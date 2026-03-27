// Violations — do NOT fix. Used by test matrix.

// Violation: noFloatingPromises
export function badFloatingPromise() {
  fetch('/api/data');
}

// Violation: for-ai/no-bare-wrapper
export function badBareWrapper(x: string) {
  return x.trim();
}

// Violation: noDebugger
export function badDebugger() {
  debugger;
  return true;
}
