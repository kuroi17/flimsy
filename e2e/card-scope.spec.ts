import { test, expect } from '@playwright/test';
import {
  PLAYGROUND_URL,
  PLAYGROUND_APP,
  PLAYGROUND_CARD,
  snapshotFiles,
  openStudio,
  select,
  setField,
  ui,
  badge,
  undoBtn,
  read,
  waitForFile,
} from './helpers';

const files = snapshotFiles([PLAYGROUND_APP, PLAYGROUND_CARD]);
test.afterEach(() => files.restore());

test.beforeEach(async ({ page }) => {
  await openStudio(page, PLAYGROUND_URL);
});

const cards = (page) => page.locator('[data-flimsy-comp="Card"][data-flimsy-name="div"]');

test('shared edit on Card writes into the template literal, never into .trim()', async ({ page }) => {
  await expect(cards(page)).toHaveCount(2);
  await select(page, cards(page).first());
  await setField(page, '#flimsy-radius-input', '0');
  await expect(cards(page).nth(1)).toHaveClass(/rounded-none/);
  await page.keyboard.press('Shift+S');
  await waitForFile(PLAYGROUND_CARD, (code) => code.includes('rounded-none'));

  const code = read(PLAYGROUND_CARD);
  expect(code).toContain("${className || ''}`.trim()}");
  expect(code).not.toContain('.trim("');
  expect(code).not.toContain('rounded-2xl');

  await page.reload();
  await expect(cards(page)).toHaveCount(2);
  await expect(cards(page).first()).toHaveClass(/rounded-none/);
  await expect(cards(page).nth(1)).toHaveClass(/rounded-none/);
});

test('instance scope writes to the call site and can be synced twice', async ({ page }) => {
  await select(page, cards(page).first());
  await ui(page, '#flimsy-scope-instance').click();
  await setField(page, '#flimsy-pad-input', '40');
  await ui(page, '#flimsy-sync-btn').click();
  await waitForFile(PLAYGROUND_APP, (code) => /\bp-10\b/.test(code));
  expect(read(PLAYGROUND_CARD)).toBe(files.original(PLAYGROUND_CARD));
  await expect(badge(page)).toHaveText('In sync');

  // Second instance sync used to fail with a false "modified externally" conflict
  await select(page, cards(page).first());
  await ui(page, '#flimsy-scope-instance').click();
  await setField(page, '#flimsy-gap-input', '8');
  await ui(page, '#flimsy-sync-btn').click();
  await waitForFile(PLAYGROUND_APP, (code) => /\bgap-2\b/.test(code));
  await expect(badge(page)).toHaveText('In sync');
  expect(read(PLAYGROUND_CARD)).toBe(files.original(PLAYGROUND_CARD));
  await expect(cards(page).nth(1)).not.toHaveClass(/(^|\s)p-10(\s|$)/);
});

test('editing {title} text is refused and leaves Card.tsx untouched', async ({ page }) => {
  const title = cards(page).first().locator('h3');
  await select(page, title);
  await ui(page, '#flimsy-text-input').fill('Changed Title');
  await ui(page, '#flimsy-sync-btn').click();
  await expect(ui(page, '#flimsy-sync-status')).toContainText('dynamic expression');
  expect(read(PLAYGROUND_CARD)).toBe(files.original(PLAYGROUND_CARD));
  await expect(badge(page)).toContainText('Unsaved');
});

test('deleting a Card instance removes one usage, never the component body', async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (d) => {
    dialogs.push(d.message());
    d.accept();
  });
  await select(page, cards(page).nth(1));
  await page.keyboard.press('Delete');
  await waitForFile(PLAYGROUND_APP, (code) => code.split('<Card').length === 2);
  expect(dialogs).toHaveLength(2);
  expect(dialogs[1]).toContain('root of the <Card> component');
  expect(read(PLAYGROUND_CARD)).toBe(files.original(PLAYGROUND_CARD));
  await expect(cards(page)).toHaveCount(1);

  await undoBtn(page).click();
  await waitForFile(PLAYGROUND_APP, (code) => code === files.original(PLAYGROUND_APP));
  await expect(cards(page)).toHaveCount(2);
});
