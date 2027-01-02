import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { updateSourceFile, restoreSourceFile } from '../src/index.js';

const CARD = `import React from 'react';

export function Card({ title, className }: { title: string; className?: string }) {
  return (
    <div className={\`p-6 rounded-2xl border \${className || ''}\`.trim()}>
      <h3 className="text-base">{title}</h3>
      <p className="text-sm">
        Static copy
      </p>
    </div>
  );
}
`;

describe('@flimsy/core: safe AST edits', () => {
  let tempDir: string;
  let file: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'flimsy-safety-'));
    file = path.join(tempDir, 'Card.tsx');
    await fs.writeFile(file, CARD, 'utf-8');
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('edits the template literal of a `.trim()` className instead of injecting an argument', async () => {
    const res = await updateSourceFile({
      filePath: file,
      line: 5,
      column: 4,
      action: { type: 'update-class', newClasses: 'rounded-none', removeClasses: ['rounded-2xl'] },
    });
    expect(res.success).toBe(true);
    const out = await fs.readFile(file, 'utf-8');
    expect(out).toContain("className={`p-6 border rounded-none ${className || ''}`.trim()}");
    expect(out).not.toContain('.trim("');
    expect(out).not.toContain('rounded-2xl');
  });

  it('refuses to edit an opaque dynamic className expression', async () => {
    await fs.writeFile(
      file,
      `export const A = ({ c }: { c: string }) => <div className={c}>x</div>;\n`,
      'utf-8'
    );
    const before = await fs.readFile(file, 'utf-8');
    const res = await updateSourceFile({
      filePath: file,
      line: 1,
      column: 42,
      action: { type: 'update-class', newClasses: 'p-4' },
    });
    expect(res.success).toBe(false);
    expect(res.refused).toBe(true);
    expect(await fs.readFile(file, 'utf-8')).toBe(before);
  });

  it('still prepends classes to known helpers like cn()', async () => {
    await fs.writeFile(
      file,
      `export const A = ({ on }: { on: boolean }) => <div className={cn(on && 'x')}>x</div>;\n`,
      'utf-8'
    );
    const res = await updateSourceFile({
      filePath: file,
      line: 1,
      column: 46,
      action: { type: 'update-class', newClasses: 'p-4' },
    });
    expect(res.success).toBe(true);
    expect(await fs.readFile(file, 'utf-8')).toContain(`cn("p-4", on && 'x')`);
  });

  it('refuses to overwrite text that comes from a dynamic expression', async () => {
    const res = await updateSourceFile({
      filePath: file,
      line: 6,
      column: 6,
      action: { type: 'update-text', text: 'Changed Title' },
    });
    expect(res.success).toBe(false);
    expect(res.refused).toBe(true);
    expect(res.error).toContain('dynamic expression');
    expect(await fs.readFile(file, 'utf-8')).toBe(CARD);
  });

  it('escapes JSX-significant characters in text', async () => {
    const res = await updateSourceFile({
      filePath: file,
      line: 7,
      column: 6,
      action: { type: 'update-text', text: 'Hello "q" {braces} <tag> & more' },
    });
    expect(res.success).toBe(true);
    const out = await fs.readFile(file, 'utf-8');
    expect(out).toContain(
      '<p className="text-sm">Hello "q" &#123;braces&#125; &lt;tag&gt; &amp; more</p>'
    );
  });

  it('refuses to delete or duplicate the root element of a component', async () => {
    for (const type of ['delete-element', 'duplicate-element'] as const) {
      const res = await updateSourceFile({
        filePath: file,
        line: 5,
        column: 4,
        action: { type },
      });
      expect(res.success).toBe(false);
      expect(res.refused).toBe(true);
      expect(await fs.readFile(file, 'utf-8')).toBe(CARD);
    }
  });

  it('still deletes nested elements', async () => {
    const res = await updateSourceFile({
      filePath: file,
      line: 6,
      column: 6,
      action: { type: 'delete-element' },
    });
    expect(res.success).toBe(true);
    const out = await fs.readFile(file, 'utf-8');
    expect(out).not.toContain('<h3');
    expect(out).toContain('<p className="text-sm">');
  });

  it('restoreSourceFile writes a snapshot back and is confined to rootDir', async () => {
    const res = await updateSourceFile({
      filePath: file,
      line: 6,
      column: 6,
      action: { type: 'delete-element' },
      rootDir: tempDir,
    });
    expect(res.success).toBe(true);
    const restored = await restoreSourceFile({ filePath: file, code: res.oldCode!, rootDir: tempDir });
    expect(restored.success).toBe(true);
    expect(restored.oldCode).toBe(res.newCode);
    expect(typeof restored.mtime).toBe('number');
    expect(await fs.readFile(file, 'utf-8')).toBe(CARD);

    const escape = await restoreSourceFile({
      filePath: '../outside.tsx',
      code: 'x',
      rootDir: tempDir,
    });
    expect(escape.success).toBe(false);

    const missing = await restoreSourceFile({
      filePath: path.join(tempDir, 'nope.tsx'),
      code: 'x',
      rootDir: tempDir,
    });
    expect(missing.success).toBe(false);
  });
});
