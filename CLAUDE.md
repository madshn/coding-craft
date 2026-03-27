# coding-craft

Shared code quality tooling for the Right Aim factory.

## What This Is

An npm package (`@rightaim/coding-craft`) providing:
- **Biome configs** — formatting + syntax linting (Layer 1)
- **ESLint configs** — type-aware rules, stack-specific rules, AI guardrails (Layers 2-4)
- **stacks.json** — machine-readable manifest for Bob's compliance validator

## Quick Reference

| Stack | Biome extends | ESLint factory |
|-------|--------------|----------------|
| Next.js | `@rightaim/coding-craft/biome/next` | `next()` |
| Vite SPA | `@rightaim/coding-craft/biome/vite-spa` | `viteSpa()` |
| Tauri | `@rightaim/coding-craft/biome/tauri` | `tauri()` |

## Development

```bash
pnpm install
pnpm test          # Run fixture tests
pnpm publish       # Publish to npm
```

## Architecture

See `~/team/bob/docs/superpowers/specs/2026-03-27-coding-craft-design.md` for full spec.

## Semver Contract

- **Patch:** Docs, non-behavioral fixes, ignore pattern tweaks
- **Minor:** New warning-only rules, new optional overlays
- **Major:** New error rules, severity escalation, expanded file scope, peer dep bumps

Rule of thumb: if a consumer's CI could break after upgrading, it's a major.
