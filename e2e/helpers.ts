import { expect, type Locator, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(__dirname, '..');
export const SANDBOX_URL = 'http://localhost:5184/';
export const PLAYGROUND_URL = 'http://localhost:5183/';

export const SANDBOX_APP = path.join(ROOT, 'sandbox/src/App.tsx');
export const SANDBOX_HERO = path.join(ROOT, 'sandbox/src/components/Hero.tsx');
export const PLAYGROUND_APP = path.join(ROOT, 'examples/playground/src/App.tsx');
export const PLAYGROUND_CARD = path.join(ROOT, 'examples/playground/src/components/SizeCard.tsx');

export const read = (file: string) => fs.readFileSync(file, 'utf-8');

/** Snapshots source files so a spec can put them back exactly as they were. */
export function snapshotFiles(files: string[]) {
  const saved = new Map(files.map((f) => [f, read(f)]));
  return {
    original: (file: string) => saved.get(file)!,
    restore() {
      for (const [file, code] of saved) {
        if (read(file) !== code) fs.writeFileSync(file, code, 'utf-8');
      }
    },
  };
}

/** Locator inside the Flimsy shadow root. */
export const ui = (page: Page, selector: string): Locator =>
  page.locator('#flimsy-root ' + selector);

export async function openStudio(page: Page, url: string) {
  await page.goto(url);
  await page.waitForSelector('[data-flimsy-file]');
  await page.waitForFunction(() => Boolean(document.getElementById('flimsy-root')?.shadowRoot));
  await page.keyboard.press('Alt+x');
  await expect(ui(page, '#flimsy-undo-btn')).toBeVisible();
}

/** Clicks near the top-left corner of an element so nested children are not hit. */
export async function select(page: Page, target: Locator) {
  await target.click({ position: { x: 4, y: 4 } });
  await expect(ui(page, '.inspector-panel, #flimsy-classes-raw').first()).toBeAttached();
}

export async function setField(page: Page, selector: string, value: string) {
  const field = ui(page, selector);
  await field.fill(value);
  await field.press('Enter');
}

export const badge = (page: Page) => ui(page, '#flimsy-dock-sync-status .text');
export const undoBtn = (page: Page) => ui(page, '#flimsy-undo-btn');
export const redoBtn = (page: Page) => ui(page, '#flimsy-redo-btn');

export async function waitForFile(file: string, predicate: (code: string) => boolean) {
  await expect.poll(() => predicate(read(file)), { timeout: 8_000 }).toBe(true);
}

export async function dragHandle(page: Page, handle: Locator, dx: number, dy: number) {
  const box = (await handle.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx / 2, y + dy / 2, { steps: 4 });
  await page.mouse.move(x + dx, y + dy, { steps: 4 });
  await page.mouse.up();
}
