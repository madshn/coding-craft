# Migration Playbook

How to migrate an existing project to `@rightaim/coding-craft`.

## Prerequisites

- Project uses TypeScript with `strict: true`
- Project uses ESLint 9 (flat config) or will upgrade
- Project uses pnpm (factory standard) or will migrate

## Steps

### 1. Install

```bash
# Vite SPA
pnpm add -D @rightaim/coding-craft @biomejs/biome eslint typescript-eslint eslint-plugin-react-refresh lefthook

# Next.js
pnpm add -D @rightaim/coding-craft @biomejs/biome eslint typescript-eslint @next/eslint-plugin-next lefthook

# Tauri
pnpm add -D @rightaim/coding-craft @biomejs/biome eslint typescript-eslint eslint-plugin-react-refresh lefthook
```

### 2. Replace Biome Config

Create or replace `biome.json`:

```json
{
  "$schema": "https://biomejs.dev/schemas/latest/schema.json",
  "extends": ["@rightaim/coding-craft/biome/<stack>"]
}
```

Add project-specific ignores if needed (e.g., `payload-types.ts`).

### 3. Replace ESLint Config

Replace `eslint.config.js` or `eslint.config.mjs`:

```js
import { viteSpa } from '@rightaim/coding-craft/eslint';
export default viteSpa();
```

### 4. Update Scripts

```json
{
  "lint": "biome check src/",
  "lint:fix": "biome check --write src/",
  "lint:ci": "biome check src/ && eslint .",
  "typecheck": "tsc --noEmit"
}
```

### 5. Add Pre-Commit Hook

Create `lefthook.yml`:

```yaml
pre-commit:
  commands:
    biome:
      glob: "*.{ts,tsx,js,jsx,json,css}"
      run: pnpm biome check --staged --no-errors-on-unmatched {staged_files}
```

Then: `pnpm lefthook install`

### 6. Auto-Fix Formatting

```bash
pnpm lint:fix
```

Commit the formatting changes as a separate commit: `style: apply coding-craft formatting`

### 7. Fix Remaining Violations

```bash
pnpm lint:ci
```

Fix errors. Leave warnings for follow-up.

### 8. Remove Old Dependencies

Remove packages superseded by the craft:
- `@eslint/js` (covered by craft)
- `eslint-plugin-react-hooks` (covered by Biome)
- `@eslint/eslintrc` / FlatCompat (no longer needed)
- `eslint-config-next` (replaced by craft's `next()`)
- `@typescript-eslint/eslint-plugin` + `@typescript-eslint/parser` (replaced by `typescript-eslint`)
- `globals` (craft handles globals)

### 9. Verify

Run the full verification checklist from the adoption chapter in the spec:
`~/team/bob/docs/superpowers/specs/2026-03-27-coding-craft-design.md`
