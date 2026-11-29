# Contributing to Flimsy

Contributions, bug reports, and ideas are welcome. Flimsy stays fast and predictable by keeping the codebase lean, local-first, and zero-telemetry.

## Quick Setup

Requires **Node.js 20+** and **pnpm 10+**.

```bash
git clone https://github.com/kuroi17/flimsy.git
cd flimsy
pnpm install
pnpm run build
pnpm test
```

Run the interactive local playground to test studio changes live in the browser:

```bash
pnpm run dev
```

Press `Alt + X` in the browser to toggle inspect mode and `Shift + S` to sync changes to disk.

## Monorepo Layout

- `packages/core` — AST/markup coordinate injector (`injector.ts`, `markup-parser.ts`), deterministic source updater (`updater.ts`, `markup-updater.ts`), AI context extractor (`ai.ts`), and path safety.
- `packages/vite-plugin` — Vite dev plugin (`index.ts`), shared local HTTP API handler (`api-handler.ts`), and modular Shadow DOM browser studio (`src/client/`).
- `packages/cli` — Unified `flimsy-dev` npm package bundling the CLI runner (`bin/flimsy.js`), Vite plugin, Next.js adapter (`src/next.ts`), and stdio MCP server (`src/mcp.ts`).
- `examples/playground` — Local React + Vite + Tailwind sandbox for manual testing.

## Guidelines

1. **Keep changes focused and small.** Avoid adding runtime dependencies unless clearly necessary.
2. **Preserve user code.** AST and markup edits must keep formatting, comments, and dynamic expressions (`cn()`, `clsx()`, `:class`, `class:*`, `[ngClass]`) intact and pass pre-write syntax validation.
3. **Zero production footprint & zero telemetry.** Development tools must never leak into production bundles or send external analytics.
4. **Add or update tests** for bug fixes and new features, then verify `pnpm run build && pnpm test` passes before opening a PR.
