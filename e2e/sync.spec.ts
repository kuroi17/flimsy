import { test, expect } from '@playwright/test';
import {
  SANDBOX_URL,
  SANDBOX_APP,
  snapshotFiles,
  openStudio,
  select,
  setField,
  ui,
  badge,
  read,
  waitForFile,
} from './helpers';

const files = snapshotFiles([SANDBOX_APP]);
test.afterEach(() => files.restore());

test.beforeEach(async ({ page }) => {
  await openStudio(page, SANDBOX_URL);
});

test('Shift+S syncs every dirty element, not just the selection', async ({ page }) => {
  const btn = page.getByRole('button', { name: 'Get Started' });
  const h1 = page.locator('h1');
  await select(page, btn);
  await setField(page, '#flimsy-radius-input', '0');
  await select(page, h1);
  await setField(page, '#flimsy-pad-input', '16');
  await expect(badge(page)).toContainText('Unsaved (2)');

  // Focus is still in the Pad field: Shift+S must still sync
  await page.keyboard.press('Shift+S');
  await waitForFile(
    SANDBOX_APP,
    (code) =>
      /<button className="[^"]*rounded-none[^"]*">\s*Get Started/.test(code) &&
      /<h1 className="[^"]*\bp-4\b[^"]*">/.test(code),
  );
  await expect(badge(page)).toHaveText('In sync');

  // Only the two class attributes changed
  const before = files.original(SANDBOX_APP).split('\n');
  const after = read(SANDBOX_APP).split('\n');
  expect(after.length).toBe(before.length);
  expect(after.filter((line, i) => line !== before[i]).length).toBe(2);

  await page.reload();
  await expect(page.getByRole('button', { name: 'Get Started' })).toHaveClass(/rounded-none/);
  await expect(page.locator('h1')).toHaveClass(/(^|\s)p-4(\s|$)/);
});

test('Undo after a sync restores the file, and a second sync is not a false conflict', async ({ page }) => {
  const original = files.original(SANDBOX_APP);
  const btn = page.getByRole('button', { name: 'Get Started' });
  await select(page, btn);
  await setField(page, '#flimsy-radius-input', '0');
  await ui(page, '#flimsy-sync-btn').click();
  await waitForFile(SANDBOX_APP, (code) => code.includes('rounded-none'));

  await setField(page, '#flimsy-pad-input', '40');
  await ui(page, '#flimsy-sync-btn').click();
  await waitForFile(SANDBOX_APP, (code) => /rounded-none/.test(code) && /\bp-10\b/.test(code));
  await expect(badge(page)).toHaveText('In sync');

  // Undo: pad edit, then the second sync, then... back to the original file
  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_APP, (code) => !/\bp-10\b/.test(code) && code.includes('rounded-none'));
  await expect(badge(page)).toContainText('Unsaved');
  await expect(btn).toHaveClass(/(^|\s)p-10(\s|$)/);
  await page.keyboard.press('Control+z');
  await expect(btn).not.toHaveClass(/(^|\s)p-10(\s|$)/);
  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_APP, (code) => code === original);
  await expect(btn).toHaveClass(/rounded-none/);
  await page.keyboard.press('Control+z');
  await expect(btn).toHaveClass(/rounded-lg/);
  await expect(badge(page)).toHaveText('In sync');
});

test('text with JSX-significant characters syncs as valid, escaped JSX', async ({ page }) => {
  const h1 = page.locator('h1');
  await select(page, h1);
  await ui(page, '#flimsy-text-input').fill('Hello {braces} <tag> & more');
  await ui(page, '#flimsy-sync-btn').click();
  await waitForFile(SANDBOX_APP, (code) =>
    code.includes('Hello &#123;braces&#125; &lt;tag&gt; &amp; more'),
  );
  await expect(page.locator('vite-error-overlay')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('h1')).toHaveText('Hello {braces} <tag> & more');
});

test('Reset on a container keeps its children', async ({ page }) => {
  const row = page.locator('main > div').first().locator('> div');
  await select(page, row);
  await setField(page, '#flimsy-gap-input', '32');
  await expect(row).toHaveClass(/(^|\s)gap-8(\s|$)/);
  await ui(page, '#flimsy-discard-btn').click();
  await expect(row).not.toHaveClass(/(^|\s)gap-8(\s|$)/);
  await expect(row.getByRole('button')).toHaveCount(2);
  await expect(badge(page)).toHaveText('In sync');
  // Reset is itself undoable
  await page.keyboard.press('Control+z');
  await expect(row).toHaveClass(/(^|\s)gap-8(\s|$)/);
});

test('dock Text tool and the T shortcut commit text edits', async ({ page }) => {
  const h1 = page.locator('h1');
  await select(page, h1);
  await ui(page, '#flimsy-text-tool').click();
  await expect(h1).toHaveAttribute('contenteditable', 'true');
  await page.keyboard.press('Control+a');
  await page.keyboard.type('Typed with the tool');
  await page.keyboard.press('Enter');
  await expect(h1).toHaveAttribute('contenteditable', 'false');
  await expect(badge(page)).toContainText('Unsaved');

  await page.keyboard.press('t');
  await expect(h1).toHaveAttribute('contenteditable', 'true');
  await page.keyboard.press('Control+a');
  await page.keyboard.type('Typed with T');
  await page.keyboard.press('Enter');

  await page.keyboard.press('Shift+S');
  await waitForFile(SANDBOX_APP, (code) => code.includes('Typed with T'));
  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_APP, (code) => code === files.original(SANDBOX_APP));
});

test('Alt+C puts the JSX snippet on the clipboard', async ({ page }) => {
  await select(page, page.getByRole('button', { name: 'Get Started' }));
  await page.keyboard.press('Alt+c');
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toMatch(/<button className="px-6 py-3[^"]*">\s*Get Started\s*<\/button>/);
});
