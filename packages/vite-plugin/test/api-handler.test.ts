import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { Readable } from 'node:stream';
import { handleFlimsyApiRequest } from '../src/api-handler.js';

const SOURCE = `export function App() {
  return (
    <main className="p-4">
      <h1 className="text-xl">Title</h1>
      <p className="text-sm">Body</p>
    </main>
  );
}
`;

async function call(rootDir: string, url: string, body: unknown) {
  const req: any = Readable.from([Buffer.from(JSON.stringify(body))]);
  req.url = url;
  req.method = 'POST';
  req.headers = {};
  let payload = '';
  const res: any = {
    statusCode: 200,
    setHeader() {},
    end(chunk?: string) {
      payload = chunk || '';
    },
  };
  const handled = await handleFlimsyApiRequest(req, res, rootDir);
  return { handled, status: res.statusCode, json: payload ? JSON.parse(payload) : null };
}

describe('Flimsy API handler: restore and copy', () => {
  let rootDir: string;
  let file: string;

  beforeEach(async () => {
    rootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'flimsy-api-'));
    file = path.join(rootDir, 'App.tsx');
    await fs.writeFile(file, SOURCE, 'utf-8');
  });

  afterEach(async () => {
    await fs.rm(rootDir, { recursive: true, force: true });
  });

  it('round-trips a structural edit through /restore (undo then redo)', async () => {
    const del = await call(rootDir, '/__flimsy/api/update', {
      file,
      line: 4,
      col: 6,
      action: { type: 'delete-element' },
    });
    expect(del.json.success).toBe(true);
    expect(del.json.oldCode).toBe(SOURCE);
    expect(await fs.readFile(file, 'utf-8')).not.toContain('<h1');

    const undo = await call(rootDir, '/__flimsy/api/restore', {
      files: [{ file, code: del.json.oldCode }],
    });
    expect(undo.status).toBe(200);
    expect(undo.json.success).toBe(true);
    expect(undo.json.mtime).toBeGreaterThan(0);
    expect(await fs.readFile(file, 'utf-8')).toBe(SOURCE);

    const redo = await call(rootDir, '/__flimsy/api/restore', { file, code: del.json.newCode });
    expect(redo.json.success).toBe(true);
    expect(await fs.readFile(file, 'utf-8')).toBe(del.json.newCode);

    const stats = await fs.stat(file);
    expect(redo.json.mtime).toBe(stats.mtimeMs);
  });

  it('rejects malformed restore payloads without touching disk', async () => {
    const bad = await call(rootDir, '/__flimsy/api/restore', { files: [{ file }] });
    expect(bad.status).toBe(400);
    expect(bad.json.success).toBe(false);
    expect(await fs.readFile(file, 'utf-8')).toBe(SOURCE);
  });

  it('leaves a file untouched when it no longer matches the expected content', async () => {
    const stale = await call(rootDir, '/__flimsy/api/restore', {
      files: [{ file, code: 'replaced', expected: 'something else' }],
    });
    expect(stale.json.success).toBe(false);
    expect(stale.json.conflict).toBe(true);
    expect(await fs.readFile(file, 'utf-8')).toBe(SOURCE);

    const ok = await call(rootDir, '/__flimsy/api/restore', {
      files: [{ file, code: 'replaced', expected: SOURCE }],
    });
    expect(ok.json.success).toBe(true);
    expect(await fs.readFile(file, 'utf-8')).toBe('replaced');
  });

  it('refuses to restore outside the project root or to a missing file', async () => {
    const outside = path.join(os.tmpdir(), `flimsy-outside-${Date.now()}.tsx`);
    const escape = await call(rootDir, '/__flimsy/api/restore', { file: outside, code: 'x' });
    expect(escape.json.success).toBe(false);
    await expect(fs.stat(outside)).rejects.toBeTruthy();

    const missing = await call(rootDir, '/__flimsy/api/restore', {
      file: path.join(rootDir, 'Nope.tsx'),
      code: 'x',
    });
    expect(missing.json.success).toBe(false);
    await expect(fs.stat(path.join(rootDir, 'Nope.tsx'))).rejects.toBeTruthy();
  });

  it('reports refused edits from /update without writing', async () => {
    const res = await call(rootDir, '/__flimsy/api/update', {
      file,
      line: 3,
      col: 4,
      action: { type: 'delete-element' },
    });
    expect(res.json.success).toBe(false);
    expect(res.json.refused).toBe(true);
    expect(await fs.readFile(file, 'utf-8')).toBe(SOURCE);
  });

  it('/copy accepts both { file, col } and { filePath, column } targets', async () => {
    const a = await call(rootDir, '/__flimsy/api/copy', { targets: [{ file, line: 4, col: 6 }] });
    const b = await call(rootDir, '/__flimsy/api/copy', {
      targets: [{ filePath: file, line: 4, column: 6 }],
    });
    for (const r of [a, b]) {
      expect(r.json.success).toBe(true);
      expect(r.json.snippets[0]).toContain('<h1 className="text-xl">Title</h1>');
    }
  });
});
