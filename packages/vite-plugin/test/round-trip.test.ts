import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { createServer, type ViteDevServer } from 'vite';
import path from 'node:path';
import fs from 'node:fs/promises';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { flimsy } from '../src/index.js';
import { readSelectionState } from 'flimsy-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const playgroundRoot = path.resolve(__dirname, '../../../examples/playground');
const heroFilePath = path.resolve(playgroundRoot, 'src/components/Hero.tsx');

describe('Vite Plugin Round-trip Integration', () => {
  let server: ViteDevServer | undefined;
  let serverUrl: string;
  let originalHeroContent = '';

  beforeAll(async () => {
    originalHeroContent = await fs.readFile(heroFilePath, 'utf-8');

    server = await createServer({
      root: playgroundRoot,
      server: { port: 5199, host: '127.0.0.1' },
      plugins: [flimsy()],
    });
    await server.listen();
    serverUrl = 'http://127.0.0.1:5199';
  });

  afterAll(async () => {
    if (originalHeroContent) {
      // Restore original file
      await fs.writeFile(heroFilePath, originalHeroContent, 'utf-8');
    }
    if (server) {
      server.httpServer?.closeAllConnections?.();
      await Promise.race([
        server.close(),
        new Promise((resolve) => setTimeout(resolve, 500)),
      ]);
    }
  });

  it('injects client script into HTML', async () => {
    const res = await fetch(`${serverUrl}/`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('/@flimsy/client.js');
  });

  it('serves client overlay script with modern property controls, undo/redo, and diff review', async () => {
    const res = await fetch(`${serverUrl}/@flimsy/client.js`);
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('application/javascript');
    const script = await res.text();
    expect(script).toContain('Studio active');
    expect(script).toContain('flimsy-undo-btn');
    expect(script).toContain('flimsy-redo-btn');
    expect(script).toContain('flimsy-diff-box');
    expect(script).toContain('flimsy-instance-badge');
    expect(script).toContain('flimsy-discard-btn');
    expect(script).toContain('flimsy-ai-toggle');
    expect(script).toContain('flimsy-ai-copy');
    expect(script).toContain('contentEditable');
    expect(script).toContain('flimsy-rotate-handle');
    expect(script).toContain('flimsy-measure-layer');
    expect(script).toContain('flimsy-snap-toggle');
    expect(script).toContain('flimsy-opacity-slider');
    expect(script).toContain('flimsy-border-side-btn');
    expect(script).toContain('seg-leading');
    expect(script).toContain('seg-tracking');
    expect(script).toContain('seg-text-transform');
    expect(script).toContain('reparent-element');
    expect(script).toContain('flimsy-hand-tool');
    expect(script).toContain('flimsy-zoom-pill');
    expect(script).toContain('flimsy-pos-x-input');
    expect(script).toContain('flimsy-pos-y-input');
    expect(script).toContain('/__flimsy/api/copy');
    expect(script).toContain('/__flimsy/api/selection');
    expect(script).toContain('paste-elements');
    expect(script).toContain('insert-element');
    expect(script).toContain('flimsy-insert-btn');
    expect(script).toContain('flimsy-insert-popover');
    expect(script).toContain('flimsy-vp-tablet');
    expect(script).toContain('flimsy-vp-mobile');
    expect(script).toContain('seg-variant-bp');
    expect(script).toContain('seg-variant-state');
    expect(script).toContain('flimsy-variant-dark');
    expect(script).toContain('selectAllElements');
  });

  it('inspects file metadata at /__flimsy/api/inspect', async () => {
    const res = await fetch(`${serverUrl}/__flimsy/api/inspect?file=src/components/Hero.tsx`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(typeof data.mtime).toBe('number');
  });

  it('transforms TSX module and stamps data-flimsy-* coordinates with component context', async () => {
    const res = await fetch(`${serverUrl}/src/components/Hero.tsx`);
    expect(res.status).toBe(200);
    const code = await res.text();
    expect(code).toContain('"data-flimsy-file": "src/components/Hero.tsx"');
    expect(code).toContain('"data-flimsy-line"');
    expect(code).toContain('"data-flimsy-col"');
    expect(code).toContain('"data-flimsy-name"');
    expect(code).toContain('"data-flimsy-comp": "Hero"');
  });

  it('performs full round-trip: /__flimsy/api/update modifies physical TSX file', async () => {
    // Read transformed code to find the exact line for the button
    const resModule = await fetch(`${serverUrl}/src/components/Hero.tsx`);
    const code = await resModule.text();

    const lineMatch = code.match(/"button",\s*\{[^}]*"data-flimsy-file":\s*"src\/components\/Hero\.tsx",\s*"data-flimsy-line":\s*"(\d+)",\s*"data-flimsy-col":\s*"(\d+)"/);
    expect(lineMatch).not.toBeNull();
    const line = parseInt(lineMatch![1], 10);
    const col = parseInt(lineMatch![2], 10);

    // Call update API with multiple atomic actions
    const updateRes = await fetch(`${serverUrl}/__flimsy/api/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: 'src/components/Hero.tsx',
        line,
        col,
        actions: [
          {
            type: 'update-text',
            text: 'Live Studio Verified',
          },
          {
            type: 'update-class',
            newClasses: 'px-8 py-4 bg-emerald-500 rounded-xl text-lg font-bold',
            mode: 'reconcile',
          },
        ],
      }),
    });

    expect(updateRes.status).toBe(200);
    const data = await updateRes.json();
    expect(data.success).toBe(true);

    // Verify physical file on disk was modified
    const updatedDiskContent = await fs.readFile(heroFilePath, 'utf-8');
    expect(updatedDiskContent).toContain('Live Studio Verified');
    expect(updatedDiskContent).toContain('bg-emerald-500');
    expect(updatedDiskContent).toContain('rounded-xl');
  });

  it('handles atomic batch updates for multi-selected elements in the same file', async () => {
    // Restore clean Hero first and clear Vite module cache so transformed line numbers match disk
    await fs.writeFile(heroFilePath, originalHeroContent, 'utf-8');
    server?.moduleGraph.invalidateAll();
    const resModule = await fetch(`${serverUrl}/src/components/Hero.tsx`);
    const code = await resModule.text();

    const h1Match = code.match(/"h1",\s*\{[^}]*"data-flimsy-file":\s*"src\/components\/Hero\.tsx",\s*"data-flimsy-line":\s*"(\d+)",\s*"data-flimsy-col":\s*"(\d+)"/);
    const pMatch = code.match(/"p",\s*\{[^}]*"data-flimsy-file":\s*"src\/components\/Hero\.tsx",\s*"data-flimsy-line":\s*"(\d+)",\s*"data-flimsy-col":\s*"(\d+)"/);
    expect(h1Match).not.toBeNull();
    expect(pMatch).not.toBeNull();

    const batchRes = await fetch(`${serverUrl}/__flimsy/api/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        updates: [
          {
            file: 'src/components/Hero.tsx',
            line: parseInt(h1Match![1], 10),
            col: parseInt(h1Match![2], 10),
            actions: [{ type: 'update-class', newClasses: 'uppercase tracking-widest', mode: 'reconcile' }],
          },
          {
            file: 'src/components/Hero.tsx',
            line: parseInt(pMatch![1], 10),
            col: parseInt(pMatch![2], 10),
            actions: [{ type: 'update-class', newClasses: 'leading-loose opacity-75', mode: 'reconcile' }],
          },
        ],
      }),
    });

    expect(batchRes.status).toBe(200);
    const data = await batchRes.json();
    expect(data.success).toBe(true);

    const disk = await fs.readFile(heroFilePath, 'utf-8');
    expect(disk).toContain('uppercase');
    expect(disk).toContain('tracking-widest');
    expect(disk).toContain('leading-loose');
    expect(disk).toContain('opacity-75');
  });

  it('copies a multi-element group via /__flimsy/api/copy and pastes it via paste-elements', async () => {
    await fs.writeFile(heroFilePath, originalHeroContent, 'utf-8');
    server?.moduleGraph.invalidateAll();
    const resModule = await fetch(`${serverUrl}/src/components/Hero.tsx`);
    const code = await resModule.text();

    const h1Match = code.match(/"h1",\s*\{[^}]*"data-flimsy-file":\s*"src\/components\/Hero\.tsx",\s*"data-flimsy-line":\s*"(\d+)",\s*"data-flimsy-col":\s*"(\d+)"/);
    const pMatch = code.match(/"p",\s*\{[^}]*"data-flimsy-file":\s*"src\/components\/Hero\.tsx",\s*"data-flimsy-line":\s*"(\d+)",\s*"data-flimsy-col":\s*"(\d+)"/);
    expect(h1Match).not.toBeNull();
    expect(pMatch).not.toBeNull();

    const copyRes = await fetch(`${serverUrl}/__flimsy/api/copy`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targets: [
          { file: 'src/components/Hero.tsx', line: parseInt(h1Match![1], 10), col: parseInt(h1Match![2], 10) },
          { file: 'src/components/Hero.tsx', line: parseInt(pMatch![1], 10), col: parseInt(pMatch![2], 10) },
        ],
      }),
    });

    expect(copyRes.status).toBe(200);
    const copyData = await copyRes.json();
    expect(copyData.success).toBe(true);
    expect(copyData.snippets.length).toBe(2);

    const pasteRes = await fetch(`${serverUrl}/__flimsy/api/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: 'src/components/Hero.tsx',
        line: parseInt(pMatch![1], 10),
        col: parseInt(pMatch![2], 10),
        force: true,
        action: {
          type: 'paste-elements',
          snippets: copyData.snippets,
          position: 'after',
        },
      }),
    });

    expect(pasteRes.status).toBe(200);
    const pasteData = await pasteRes.json();
    expect(pasteData.success).toBe(true);

    const disk = await fs.readFile(heroFilePath, 'utf-8');
    expect(disk.match(/<h1/g)?.length).toBe(2);
    expect(disk.match(/<p/g)?.length).toBe(2);
  });

  it('bridges live browser selection via /__flimsy/api/selection for MCP clients', async () => {
    const selRes = await fetch(`${serverUrl}/__flimsy/api/selection`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primary: { file: 'src/components/Hero.tsx', line: 9, col: 6, tagName: 'h1', componentName: 'Hero' },
        targets: [{ file: 'src/components/Hero.tsx', line: 9, col: 6, tagName: 'h1', componentName: 'Hero' }],
      }),
    });
    expect(selRes.status).toBe(200);
    const saved = await readSelectionState(playgroundRoot);
    expect(saved).not.toBeNull();
    expect(saved?.primary.file).toBe('src/components/Hero.tsx');
    expect(saved?.primary.line).toBe(9);

    // Clearing selection removes stale temp state
    const clearRes = await fetch(`${serverUrl}/__flimsy/api/selection`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clear: true }),
    });
    expect(clearRes.status).toBe(200);
    expect(await readSelectionState(playgroundRoot)).toBeNull();

    // Path traversal on /__flimsy/api/inspect is rejected with 403
    const traversalRes = await fetch(`${serverUrl}/__flimsy/api/inspect?file=../../package.json`);
    expect(traversalRes.status).toBe(403);
  });

  it('transforms Vue, Svelte, Astro, and Vanilla HTML while skipping virtual style/script queries', async () => {
    const plugin = flimsy();
    const transform = plugin.transform as (code: string, id: string) => any;
    const transformHtml = plugin.transformIndexHtml as (html: string, ctx: any) => any;

    const vueCode = `<template><button class="px-4">Vue</button></template><style>.a{}</style>`;
    const vueRes = transform.call({} as any, vueCode, '/app/src/Btn.vue');
    expect(vueRes?.code).toContain('data-flimsy-name="button"');
    expect(transform.call({} as any, '.a{}', '/app/src/Btn.vue?vue&type=style')).toBeNull();

    const svelteCode = `<script>let x = 1;</script><h1 class="text-xl">Hi {x}</h1>`;
    const svelteRes = transform.call({} as any, svelteCode, '/app/src/Title.svelte');
    expect(svelteRes?.code).toContain('data-flimsy-name="h1"');

    const astroCode = `---\nconst n = 1;\n---\n<div class="p-4">Astro</div>`;
    const astroRes = transform.call({} as any, astroCode, '/app/src/Box.astro');
    expect(astroRes?.code).toContain('data-flimsy-name="div"');

    const vanillaHtml = `<!doctype html><html><body><section class="p-6"><h1>Static</h1></section></body></html>`;
    const htmlRes = transformHtml(vanillaHtml, { filename: '/app/index.html' });
    expect(htmlRes.html).toContain('data-flimsy-name="section"');
    expect(htmlRes.html).toContain('data-flimsy-name="h1"');
    expect(htmlRes.tags[0].attrs.src).toBe('/@flimsy/client.js');

    const spaHtml = `<!doctype html><html><body><div id="root"></div></body></html>`;
    const spaRes = transformHtml(spaHtml, { filename: '/app/index.html' });
    expect(spaRes.html).not.toContain('data-flimsy-file');
  });

  it('provides AI context packaging and offline heuristics at /__flimsy/api/ai', async () => {
    await fs.writeFile(heroFilePath, originalHeroContent, 'utf-8');
    server?.moduleGraph.invalidateAll();
    const resModule = await fetch(`${serverUrl}/src/components/Hero.tsx`);
    const code = await resModule.text();

    const lineMatch = code.match(/"button",\s*\{[^}]*"data-flimsy-file":\s*"src\/components\/Hero\.tsx",\s*"data-flimsy-line":\s*"(\d+)",\s*"data-flimsy-col":\s*"(\d+)"/);
    expect(lineMatch).not.toBeNull();
    const line = parseInt(lineMatch![1], 10);
    const col = parseInt(lineMatch![2], 10);

    const aiRes = await fetch(`${serverUrl}/__flimsy/api/ai`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: 'src/components/Hero.tsx',
        line,
        col,
        prompt: 'Add glassmorphism style',
      }),
    });

    expect(aiRes.status).toBe(200);
    const data = await aiRes.json();
    expect(data.success).toBe(true);
    expect(data.context.tagName).toBe('button');
    expect(data.suggestion.suggestedClasses).toContain('backdrop-blur-md');
    expect(data.copyPrompt).toContain('Add glassmorphism style');
  });

  it('guards against duplicate flimsy() plugin registrations', async () => {
    const dupServer = await createServer({
      root: playgroundRoot,
      server: { port: 5198, host: '127.0.0.1' },
      plugins: [flimsy(), flimsy()],
    });
    await dupServer.listen();
    try {
      const res = await fetch('http://127.0.0.1:5198/');
      const html = await res.text();
      const matches = html.match(/\/@flimsy\/client\.js/g) || [];
      expect(matches.length).toBe(1);
    } finally {
      dupServer.httpServer?.closeAllConnections?.();
      await Promise.race([
        dupServer.close(),
        new Promise((resolve) => setTimeout(resolve, 500)),
      ]);
    }
  });

  it('inserts new elements and syncs responsive/state variants over live Vite dev server (TSX + Vue + Svelte + HTML + Tailwind v4)', async () => {
    const tempApp = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'flimsy-e2e-multi-')));
    await fs.mkdir(path.join(tempApp, 'src'), { recursive: true });
    await fs.writeFile(
      path.join(tempApp, 'index.html'),
      `<!doctype html><html><head><link rel="stylesheet" href="/src/app.css"></head><body><main class="p-6"><h1 class="text-2xl">Static</h1></main></body></html>\n`,
      'utf-8'
    );
    // Tailwind v4 CSS-first entry with @theme token
    await fs.writeFile(
      path.join(tempApp, 'src/app.css'),
      `@import "tailwindcss";\n@theme { --color-brand: #0ea5e9; }\n`,
      'utf-8'
    );
    await fs.writeFile(
      path.join(tempApp, 'src/Card.vue'),
      `<template>\n  <section class="p-4 bg-white">\n    <h2 class="text-xl">Vue Card</h2>\n  </section>\n</template>\n`,
      'utf-8'
    );
    await fs.writeFile(
      path.join(tempApp, 'src/Widget.svelte'),
      `<div class="p-4 bg-zinc-50">\n  <button class="px-3 py-1 bg-zinc-900 text-white">Go</button>\n</div>\n`,
      'utf-8'
    );

    const multiServer = await createServer({
      root: tempApp,
      configFile: false,
      server: { port: 5196, host: '127.0.0.1', fs: { strict: false } },
      plugins: [flimsy()],
    });
    await multiServer.listen();
    const base = 'http://127.0.0.1:5196';

    try {
      // 1. HTML stamped + script injected
      const htmlRes = await fetch(`${base}/`);
      expect(htmlRes.status).toBe(200);
      const html = await htmlRes.text();
      expect(html).toContain('data-flimsy-file="index.html"');
      expect(html).toContain('/@flimsy/client.js');

      // 2. Insert new button inside Vue <section>
      const vueIns = await fetch(`${base}/__flimsy/api/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: 'src/Card.vue',
          line: 2,
          col: 2,
          force: true,
          action: { type: 'insert-element', preset: 'button', position: 'inside', text: 'Vue CTA' },
        }),
      });
      expect((await vueIns.json()).success).toBe(true);
      const vueDisk = await fs.readFile(path.join(tempApp, 'src/Card.vue'), 'utf-8');
      expect(vueDisk).toContain('>Vue CTA</button>');

      // 3. Apply responsive + hover + dark variant classes to Svelte button
      const svelteUp = await fetch(`${base}/__flimsy/api/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: 'src/Widget.svelte',
          line: 2,
          col: 2,
          force: true,
          action: {
            type: 'update-class',
            newClasses: 'md:px-6 hover:bg-[#0ea5e9] dark:bg-white dark:text-black',
            mode: 'reconcile',
          },
        }),
      });
      expect((await svelteUp.json()).success).toBe(true);
      const svelteDisk = await fs.readFile(path.join(tempApp, 'src/Widget.svelte'), 'utf-8');
      expect(svelteDisk).toContain('px-3');
      expect(svelteDisk).toContain('md:px-6');
      expect(svelteDisk).toContain('hover:bg-[#0ea5e9]');
      expect(svelteDisk).toContain('dark:bg-white');

      // 4. Insert box into Vanilla HTML <main>
      const htmlIns = await fetch(`${base}/__flimsy/api/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: 'index.html',
          line: 1,
          col: 72,
          force: true,
          action: { type: 'insert-element', preset: 'box', position: 'inside' },
        }),
      });
      expect((await htmlIns.json()).success).toBe(true);
      const htmlDisk = await fs.readFile(path.join(tempApp, 'index.html'), 'utf-8');
      expect(htmlDisk).toContain('<div class="p-6 rounded-xl bg-zinc-100 border border-zinc-200 min-h-[80px]"></div>');
    } finally {
      multiServer.httpServer?.closeAllConnections?.();
      await Promise.race([
        multiServer.close(),
        new Promise((resolve) => setTimeout(resolve, 500)),
      ]);
      await fs.rm(tempApp, { recursive: true, force: true });
    }
  });
});
