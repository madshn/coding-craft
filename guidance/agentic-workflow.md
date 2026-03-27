# Agentic Workflow: When and How to Lint

## The Rule

**Never run `biome check --write` after every file edit.** This causes process pile-up in parallel agent sessions, saturating CPU and making the machine unresponsive.

## When to Lint

| Context | Tool | Command |
|---------|------|---------|
| During editing | Biome IDE extension | Automatic (format-on-save) |
| Session milestone | Biome CLI | `pnpm lint` / `pnpm lint:fix` |
| Pre-commit hook | Biome CLI (staged only) | `biome check --staged` (via lefthook) |
| CI pipeline | Biome + ESLint | `pnpm lint:ci` |
| Pre-push (optional) | ESLint | `pnpm eslint .` (via lefthook) |

## Why ESLint Doesn't Run on Pre-Commit

ESLint with typescript-eslint requires the TypeScript compiler to resolve types. On a typical project, this takes 3-10 seconds — too slow for a commit hook that should be <1 second.

Biome handles pre-commit. ESLint is the authoritative gate in CI where speed doesn't matter.

## Floating Promises: Dual-Tool Strategy

Both Biome and ESLint check for floating promises:

- **Biome** (`noFloatingPromises` nursery): ~75% coverage, runs in dev. Fast feedback.
- **ESLint** (`@typescript-eslint/no-floating-promises`): Full coverage via tsc. Runs in CI.

An agent that fixes Biome's warning during development will also pass ESLint in CI.

## Feedback Loop Pattern

When an agent encounters lint errors:
1. Read the error messages (they explain what's wrong and why)
2. Fix the violations
3. Re-run `pnpm lint` once
4. If still failing after 2 attempts, stop and ask for guidance

Do NOT enter a retry loop. Three strikes = human intervention.
