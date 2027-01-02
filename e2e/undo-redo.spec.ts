import { test, expect } from '@playwright/test';
import {
  SANDBOX_URL,
  SANDBOX_HERO,
  snapshotFiles,
  openStudio,
  select,
  setField,
  ui,
  badge,
  undoBtn,
  redoBtn,
  read,
  waitForFile,
  dragHandle,
} from './helpers';

const files = snapshotFiles([SANDBOX_HERO]);
test.afterEach(() => files.restore());

test.beforeEach(async ({ page }) => {
  await openStudio(page, SANDBOX_URL);
});

const startOrder = (page) => page.getByRole('button', { name: 'Start an order' });
const seeSizes = (page) => page.getByRole('link', { name: 'See sizes' });

test('Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z work while focus is still in an inspector field', async ({ page }) => {
  const btn = startOrder(page);
  await select(page, btn);
  await setField(page, '#flimsy-padx-input', '40');
  await expect(btn).toHaveClass(/(^|\s)px-10(\s|$)/);

  // Focus is still inside the Pad X field here
  await page.keyboard.press('Control+z');
  await expect(btn).not.toHaveClass(/(^|\s)px-10(\s|$)/);
  await page.keyboard.press('Control+y');
  await expect(btn).toHaveClass(/(^|\s)px-10(\s|$)/);
  await page.keyboard.press('Control+z');
  await expect(btn).not.toHaveClass(/(^|\s)px-10(\s|$)/);
  await page.keyboard.press('Control+Shift+z');
  await expect(btn).toHaveClass(/(^|\s)px-10(\s|$)/);
});

test('history is global: selecting another element keeps Undo and unsaved state', async ({ page }) => {
  const btn = startOrder(page);
  const h1 = page.locator('h1');
  await select(page, btn);
  await setField(page, '#flimsy-radius-input', '0');
  await expect(btn).toHaveClass(/rounded-none/);

  await select(page, h1);
  await expect(undoBtn(page)).toBeEnabled();
  await expect(badge(page)).toContainText('Unsaved');

  await setField(page, '#flimsy-padx-input', '16');
  await expect(h1).toHaveClass(/(^|\s)px-4(\s|$)/);

  // Undo walks back across both elements, then Redo replays them
  await undoBtn(page).click();
  await expect(h1).not.toHaveClass(/(^|\s)px-4(\s|$)/);
  await expect(btn).toHaveClass(/rounded-none/);
  await undoBtn(page).click();
  await expect(btn).not.toHaveClass(/rounded-none/);
  await expect(btn).toHaveClass(/rounded-md/);
  await expect(undoBtn(page)).toBeDisabled();
  await expect(badge(page)).toHaveText('In sync');

  await redoBtn(page).click();
  await redoBtn(page).click();
  await expect(btn).toHaveClass(/rounded-none/);
  await expect(h1).toHaveClass(/(^|\s)px-4(\s|$)/);
  await expect(redoBtn(page)).toBeDisabled();
});

test('text and fill color edits undo and redo', async ({ page }) => {
  const h1 = page.locator('h1');
  await select(page, h1);
  await ui(page, '#flimsy-text-input').fill('Renamed heading');
  await expect(h1).toHaveText('Renamed heading');
  await ui(page, '#flimsy-classes-raw').evaluate((el: HTMLInputElement) => {
    el.value = el.value + ' bg-red-500';
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect(h1).toHaveClass(/bg-red-500/);

  await page.keyboard.press('Control+z');
  await expect(h1).not.toHaveClass(/bg-red-500/);
  await expect(h1).toHaveText('Renamed heading');
  await page.keyboard.press('Control+z');
  await expect(h1).toHaveText('Plates that hold a line.');
  await page.keyboard.press('Control+y');
  await page.keyboard.press('Control+y');
  await expect(h1).toHaveText('Renamed heading');
  await expect(h1).toHaveClass(/bg-red-500/);
});

test('resize handle keeps the selection and the drag can be undone', async ({ page }) => {
  const btn = startOrder(page);
  await select(page, btn);
  const before = await btn.getAttribute('class');
  const tagBefore = await ui(page, '#flimsy-elem-loc').textContent();

  await dragHandle(page, ui(page, '.handle[data-handle="mr"]'), 60, 0);
  await expect(btn).toHaveClass(/(^|\s)w-/);
  await expect(ui(page, '#flimsy-elem-loc')).toHaveText(tagBefore!);
  await expect(undoBtn(page)).toBeEnabled();

  await page.keyboard.press('Control+z');
  await expect(btn).toHaveAttribute('class', before!);
});

test('padding handle keeps the selection and the drag can be undone', async ({ page }) => {
  const btn = startOrder(page);
  await select(page, btn);
  const before = await btn.getAttribute('class');
  const locBefore = await ui(page, '#flimsy-elem-loc').textContent();

  await dragHandle(page, ui(page, '#flimsy-pad-handle'), 40, 0);
  await expect(btn).not.toHaveAttribute('class', before!);
  await expect(ui(page, '#flimsy-elem-loc')).toHaveText(locBefore!);

  await undoBtn(page).click();
  await expect(btn).toHaveAttribute('class', before!);
});

test('insert writes to disk and Undo / Redo restore the file', async ({ page }) => {
  const original = files.original(SANDBOX_HERO);
  const heroRoot = page.locator('[data-flimsy-comp="Hero"]').first();
  await select(page, heroRoot);
  await page.keyboard.press('i');
  await ui(page, '.insert-item[data-preset="button"]').click();
  await waitForFile(SANDBOX_HERO, (code) => code !== original);
  const inserted = read(SANDBOX_HERO);
  await expect(undoBtn(page)).toBeEnabled();

  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_HERO, (code) => code === original);
  await expect(heroRoot.locator('button')).toHaveCount(1);

  await page.keyboard.press('Control+Shift+z');
  await waitForFile(SANDBOX_HERO, (code) => code === inserted);
  await expect(heroRoot.locator('button')).toHaveCount(2);
});

test('delete asks for confirmation and can be undone', async ({ page }) => {
  const original = files.original(SANDBOX_HERO);
  const link = seeSizes(page);

  page.once('dialog', (d) => d.dismiss());
  await select(page, link);
  await page.keyboard.press('Delete');
  await page.waitForTimeout(400);
  expect(read(SANDBOX_HERO)).toBe(original);

  page.once('dialog', (d) => {
    expect(d.message()).toContain('Delete <a>');
    d.accept();
  });
  await page.keyboard.press('Delete');
  await waitForFile(SANDBOX_HERO, (code) => !code.includes('See sizes'));
  await expect(link).toHaveCount(0);

  await undoBtn(page).click();
  await waitForFile(SANDBOX_HERO, (code) => code === original);
  await expect(link).toHaveCount(1);
});

test('Ctrl+D duplicate and layer reorder are undoable file edits', async ({ page }) => {
  const original = files.original(SANDBOX_HERO);
  const btn = startOrder(page);
  await select(page, btn);
  await page.keyboard.press('Control+d');
  await waitForFile(SANDBOX_HERO, (code) => code.split('Start an order').length === 3);
  const duplicated = read(SANDBOX_HERO);
  await expect(page.getByRole('button', { name: 'Start an order' })).toHaveCount(2);

  await select(page, seeSizes(page));
  await ui(page, '.trail-item.active .btn-up').first().click({ force: true });
  await waitForFile(SANDBOX_HERO, (code) => code !== duplicated);

  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_HERO, (code) => code === duplicated);
  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_HERO, (code) => code === original);
  await expect(page.getByRole('button', { name: 'Start an order' })).toHaveCount(1);
});

test('a style edit made before a structural edit survives its undo', async ({ page }) => {
  const original = files.original(SANDBOX_HERO);
  const btn = startOrder(page);
  await select(page, btn);
  await setField(page, '#flimsy-radius-input', '0');
  await btn.click();
  await page.keyboard.press('Control+d');
  await waitForFile(SANDBOX_HERO, (code) => code !== original);

  await page.keyboard.press('Control+z');
  await waitForFile(SANDBOX_HERO, (code) => code === original);
  await expect(page.getByRole('button', { name: 'Start an order' })).toHaveCount(1);
  await expect(btn).toHaveClass(/rounded-none/);
  await expect(badge(page)).toContainText('Unsaved');

  await page.keyboard.press('Control+z');
  await expect(btn).toHaveClass(/rounded-md/);
  await expect(badge(page)).toHaveText('In sync');
});
