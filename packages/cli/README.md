<p align="center">
  <img src="https://raw.githubusercontent.com/kuroi17/flimsy/main/assets/logo.jpg" alt="Flimsy Logo" width="140" />
</p>

<h1 align="center">Flimsy</h1>

<p align="center">
  <strong>Direct visual-to-code synchronization for modern frontend frameworks and Tailwind CSS.</strong><br />
  If you can visually fix a UI faster than explaining the fix to an LLM, Flimsy belongs in your workflow.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/flimsy-dev"><img src="https://img.shields.io/npm/v/flimsy-dev?style=flat-square&color=09090b" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/flimsy-dev"><img src="https://img.shields.io/npm/dm/flimsy-dev?style=flat-square&color=18181b" alt="npm monthly downloads" /></a>
  <a href="https://github.com/kuroi17/flimsy/actions/workflows/ci.yml"><img src="https://github.com/kuroi17/flimsy/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/kuroi17/flimsy/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-09090b?style=flat-square" alt="License: MIT" /></a>
  <a href="#privacy--local-first-guarantee"><img src="https://img.shields.io/badge/telemetry-none-16a34a?style=flat-square" alt="Zero Telemetry" /></a>
</p>

<p align="center">
  <a href="https://kuroi17.github.io/flimsy/"><img src="https://img.shields.io/badge/Website-kuroi17.github.io%2Fflimsy-09090b?style=flat-square" alt="Live Website" /></a>
  <a href="https://www.producthunt.com/products/flimsy"><img src="https://img.shields.io/badge/Product%20Hunt-Flimsy-DA552F?style=flat-square&logo=producthunt&logoColor=white" alt="Flimsy on Product Hunt" /></a>
  <a href="https://devhunt.org/tool/flimsy"><img src="https://img.shields.io/badge/DevHunt-Flimsy-18181b?style=flat-square" alt="Flimsy on DevHunt" /></a>
  <a href="https://alternativeto.net/software/flimsy/"><img src="https://img.shields.io/badge/AlternativeTo-Flimsy-0c9ef0?style=flat-square" alt="Flimsy on AlternativeTo" /></a>
  <a href="https://glama.ai/mcp/servers/kuroi17/flimsy"><img src="https://glama.ai/mcp/servers/kuroi17/flimsy/badges/score.svg" alt="kuroi17/flimsy MCP server" /></a>
</p>

<p align="center">
  <a href="https://stackblitz.com/github/kuroi17/flimsy/tree/main/sandbox?file=src%2FApp.tsx"><img src="https://developer.stackblitz.com/img/open_in_stackblitz.svg" alt="Open in StackBlitz" /></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/kuroi17/flimsy/main/assets/demo.gif" alt="Flimsy Visual Studio Demo" width="860" />
</p>

---

**Flimsy** embeds an isolated, glassmorphic visual studio directly on your running Vite localhost server. Move, resize, scale, style, duplicate, and reparent React/Tailwind elements directly in the browser, preview the exact diff, and write deterministic AST changes straight back into your `.tsx` source files with zero AI token overhead.

## Key Capabilities

- **Shared Component vs. Single-Instance Scoping:** Detects exact rendered instances (`Nx`) of reusable components (`<Card />`, `<Button />`). Choose **Shared (`Nx`)** to preview and edit all instances live, or switch to **This instance** to write a clean `className` override onto the parent JSX call site without mutating sibling instances.
- **Project Design Token Swatches (Tailwind v4 `@theme` & shadcn/ui):** Automatically reads your `:root` CSS custom properties (`--primary`, `--muted`, `--accent`, `--border`, `--color-*`) and surfaces clickable semantic swatches in the Color Picker so edits write clean `bg-primary` / `text-muted-foreground` classes instead of arbitrary hex codes.
- **1-Keystroke `Alt+C` Grab & `Alt+V` Point-and-Speak for AI Agents:** Click any element on localhost and press `Alt+C` to copy a tight context block (`file:line`, component name, dimensions, Tailwind classes, and exact JSX snippet) — or press `Alt+V` / click the Mic icon (Web Speech API, zero API keys) to attach a spoken instruction ready to paste into Cursor, Claude Code, Antigravity, or Windsurf.
- **Figma-Style Copy/Paste Style & On-Canvas Padding Scrubbing:** Press `Ctrl+Alt+C` / `Ctrl+Alt+V` to copy and paste visual Tailwind classes (fill, radius, borders, shadow, padding) across elements, or drag the inner edge handle on canvas to scrub `p-*` padding directly on the Tailwind scale.
- **First-Class CSS Grid & Auto Layout:** Switch cleanly between `Flex` and `Grid` (`grid-cols-1` through `grid-cols-4`), alignment matrix, gap, and per-side padding in one panel.
- **1-Command Auto-Setup & Zero-Friction Next.js Dev (`npx flimsy-dev dev` / `init`):** Automatically wires `withFlimsy()` into `next.config.*` (Webpack & Turbopack) or `flimsy()` into `vite.config.*`, launches your dev server directly, and shows a 1-time `Alt+X` onboarding hint on first load.
- **Multi-Language Frontend Support:** Works deterministically across **React, Next.js, Preact, SolidJS, Qwik, Vue JSX** (`.tsx`/`.jsx` with `className` and `class`), **Vue SFC** (`.vue`), **Svelte** (`.svelte`), **Astro** (`.astro`), and **Vanilla HTML / Angular / HTMX / Alpine** (`.html`/`.htm`).
- **Insert & Delete Elements From Scratch:** Drop new starter elements (`Box`, `Text`, `Button`, `Image`) `Inside` or `After` any container from the `+` dock popover (`I`) or Layers panel, and write clean syntax-validated markup straight into your source files.
- **Responsive Viewport & State Variant Editing:** Switch between `Full`, `Tablet (768px)`, and `Mobile (390px)` preview frames and target `Base`, `sm:`, `md:`, `lg:`, `hover:`, `focus:`, and `dark:` Tailwind variants with live optimistic preview and variant-isolated reconciliation.
- **Zero AI Tokens for Standard Visual Edits:** Writes directly to your source files via deterministic AST & span reconciliation (`recast` + `magic-string`), preserving formatting, comments, directives, and dynamic expressions.
- **Figma-Style Direct Manipulation:** Freeform canvas drag-to-move (`Rel` / `Abs`), 8-point resize with aspect-ratio lock (`Shift`), Canva/Figma corner text scaling, rotation handle, `Alt` distance measurement guides, and `Alt + Drag` live DOM reparenting.
- **Viewport Zoom & Pan Camera:** Smooth cursor-anchored zoom (`Ctrl + Scroll` / pinch, `25%–300%`) and canvas panning (`Space + Drag`, Hand tool `H`, middle-mouse drag) without polluting user source code.
- **Multi-Select & Group Copy/Paste:** Marquee select, `Shift + Click`, or `Ctrl + A` to select sibling elements/frames, then drag, style, or `Ctrl + C` / `Ctrl + V` cloned JSX cleanly into target `.tsx` files.
- **Full Visual Studio Controls:** 2D HSV rainbow color picker with alpha + eyedropper (Fill, Text, Stroke), searchable Google Fonts picker, Auto Layout alignment matrix, individual border sides & corners, opacity, and collapsible Layers tree with drag-and-drop reparenting.
- **Isolated Shadow DOM & Tailwind Reconciliation:** Mounted in an open Shadow DOM so Flimsy styles never leak into your app; works seamlessly with `cn()`, `clsx()`, and template literal `className` expressions.
- **Optional Zero-Token AI Assist:** Collapsible offline heuristic presets plus one-click context-aware prompt packaging for Cursor, Claude Code, or other coding agents.

---

## Installation & Quickstart

### Option 1: Zero-Install CLI (`npx`)

Run Flimsy inside any existing React + Vite + Tailwind project:

```bash
npx flimsy-dev@latest dev
```

Useful CLI flags:

```bash
npx flimsy-dev@latest dev --open        # Automatically launch browser
npx flimsy-dev@latest dev --port 5173   # Custom Vite dev port
npx flimsy-dev@latest dev --host        # Expose server on local network
npx flimsy-dev@latest --version       # Check CLI version
```

### Option 2: Install as a Dev Dependency (`npm` / `pnpm`)

Install the unified `flimsy-dev` package (includes CLI, Vite plugin, and AST engine):

```bash
npm install -D flimsy-dev
# or
pnpm add -D flimsy-dev
```

Register the plugin in `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { flimsy } from "flimsy-dev/vite";

export default defineConfig({
  plugins: [flimsy(), react()],
});
```

Start your normal Vite dev server:

```bash
npm run dev
```

### Option 2b: Next.js Integration (`flimsy-dev/next`)

Wrap your `next.config.mjs` (or `next.config.ts`) — works with both Webpack and Turbopack in development, and becomes a zero-byte no-op during `next build`:

```js
import { withFlimsy } from "flimsy-dev/next";

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withFlimsy(nextConfig);
```

### Option 3: Optional MCP Server (Manual First, AI When Needed)

Flimsy ships an opt-in, zero-bloat stdio MCP server (`flimsy-dev mcp`) for Cursor, Claude Code, or Antigravity when you want an AI agent to inspect or edit the exact element you selected in the browser:

```json
{
  "mcpServers": {
    "flimsy": {
      "command": "npx",
      "args": [
        "-y",
        "flimsy-dev@latest",
        "mcp",
        "--root",
        "/path/to/your/project"
      ]
    }
  }
}
```

Exposed MCP tools:

- `flimsy_get_selection` — Reads the currently selected element(s) from your live Flimsy browser session (file, line, column, JSX snippet, Tailwind classes, text), or inspects any explicit `{ file, line, col }`.
- `flimsy_update_classes` — Reconciles Tailwind classes deterministically via Flimsy AST (preserving `cn()`, `clsx()`, and formatting).
- `flimsy_update_text` — Updates element text content while preserving inline JSX expressions.
- `flimsy_paste_elements` — Inserts validated JSX snippets `after` or `inside` a target element.
- `flimsy_insert_element` — Creates and inserts starter elements (`box`, `text`, `button`, `image`) `inside`, `after`, or `before` a target element across JSX, Vue, Svelte, Astro, and HTML.
- `flimsy_delete_element` — Deletes the selected or targeted element with pre-write syntax validation.

### Option 4: Install Agent Skill (`npx skills`)

Teach Claude Code, Cursor, Codex, or Antigravity how to launch Flimsy and consume live browser selections:

```bash
npx skills add kuroi17/flimsy
```

---

## Shortcuts & Studio Controls

| Shortcut / Action                    | Behavior                                                                         |
| ------------------------------------ | -------------------------------------------------------------------------------- |
| `Alt + X`                            | Toggle visual inspection mode on or off anywhere on the page.                    |
| `V` / `H` / `I`                      | Switch between Select cursor (`V`), Hand pan tool (`H`), or Insert Element popover (`I`). |
| `Space + Drag` / Middle-Click        | Temporarily pan the viewport horizontally and vertically.                        |
| `Ctrl + Scroll` / Pinch              | Zoom in or out anchored to the cursor (`25%–300%`).                              |
| `Ctrl + =` / `Ctrl + -` / `Ctrl + 0` | Zoom in, zoom out, or reset viewport to `100%`.                                  |
| `Drag Element` (`Shift` lock)        | Move selected element(s) on canvas (`Rel` translate or `Abs` left/top).          |
| `Alt + Drag Element`                 | Live canvas DOM reparenting (move before, after, or inside a container).         |
| `Corner Drag` (`Shift` ratio)        | Resize boxes or pull text corners to scale font size directly.                   |
| `Arrow Keys` (`Shift` 10px)          | Nudge selected element(s) by `1px` or `10px`.                                    |
| `Alt + Hover`                        | Show pixel distance measurement guides to surrounding elements.                  |
| `Shift + Click` / Marquee Drag       | Select multiple elements for batch styling, dragging, or copy/paste.             |
| `Ctrl + A` / `Cmd + A`               | Select all sibling elements in the current container (press again to expand up). |
| `Ctrl + C` / `Ctrl + V`              | Copy and paste selected element(s) as clean JSX synced into `.tsx` via HMR.      |
| `Ctrl + D` / `Delete`                | Duplicate or delete selected JSX element directly in AST.                        |
| `Double-Click`                       | Edit element text inline (`contentEditable`) on the live page.                   |
| `Shift + S` / `Ctrl + S`             | Commit all pending visual edits atomically to `.tsx` source files.               |
| `Ctrl + Z` / `Ctrl + Y`              | Undo or redo visual changes in the current session.                              |
| `Esc`                                | Close active popover, deselect element(s), or exit inspect mode.                 |

---

## Privacy & Local-First Guarantee

- **100% Local-First:** Source AST reads and writes happen strictly on your local machine.
- **Zero Telemetry:** Flimsy makes zero external tracking, analytics, or network requests.
- **Production-Safe:** The Vite plugin only runs during local development (`apply: 'serve'`). Running `vite build` bundles zero bytes of Flimsy runtime scripts or `data-flimsy-*` attributes.

---

## Architecture

Published as one unified npm package (**[`flimsy-dev`](https://www.npmjs.com/package/flimsy-dev)**) bundling:

- **CLI Runner (`npx flimsy-dev dev`):** Zero-config development launcher.
- **Vite Plugin (`flimsy-dev/vite`):** Development server plugin, Shadow DOM visual studio, and live sync API.
- **AST Sync Engine:** JSX source coordinate injector (`magic-string`), deterministic file reconciler (`recast`), snippet extractor, and external edit conflict guard.

---

## Contributing

Contributions, bug reports, and focused PRs are welcome. See [CONTRIBUTING.md](https://github.com/kuroi17/flimsy/blob/main/CONTRIBUTING.md) or open an issue on [GitHub Issues](https://github.com/kuroi17/flimsy/issues).

---

## License

MIT — [kuroi17](https://github.com/kuroi17)
