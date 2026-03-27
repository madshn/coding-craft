# @rightaim/coding-craft

Shared code quality configs for the Right Aim factory. Biome + ESLint, layered by stack.

## Install

```bash
# For a Vite SPA
pnpm add -D @rightaim/coding-craft @biomejs/biome eslint typescript-eslint eslint-plugin-react-refresh

# For Next.js
pnpm add -D @rightaim/coding-craft @biomejs/biome eslint typescript-eslint @next/eslint-plugin-next

# For Tauri
pnpm add -D @rightaim/coding-craft @biomejs/biome eslint typescript-eslint eslint-plugin-react-refresh
```

## Usage

**biome.json:**
```json
{
  "$schema": "https://biomejs.dev/schemas/2.3.11/schema.json",
  "extends": ["@rightaim/coding-craft/biome/vite-spa"]
}
```

**eslint.config.mjs:**
```js
import { viteSpa } from '@rightaim/coding-craft/eslint';
export default viteSpa();
```

**For monorepo workspaces:**
```js
import { next } from '@rightaim/coding-craft/eslint';
export default next({ rootDir: import.meta.dirname });
```

## Scripts

```json
{
  "lint": "biome check src/",
  "lint:fix": "biome check --write src/",
  "lint:ci": "biome check src/ && eslint .",
  "typecheck": "tsc --noEmit"
}
```
