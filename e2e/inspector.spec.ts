import { test, expect } from '@playwright/test';
import { SANDBOX_URL, SANDBOX_HERO, snapshotFiles, openStudio, select, setField, ui } from './helpers';

const files = snapshotFiles([SANDBOX_HERO]);
test.afterEach(() => files.restore());

const row = (page) => page.locator('[data-flimsy-comp="Hero"]').first();
const toast = (page) => ui(page, '#flimsy-toast');

test.beforeEach(async ({ page }) => {
  await openStudio(page, SANDBOX_URL);
  // Click the empty right edge of the Hero container so nested text/buttons are not hit
  const box = (await row(page).boundingBox())!;
  await row(page).click({ position: { x: Math.max(4, box.width - 6), y: 4 } });
  await expect(ui(page, '#flimsy-gap-input')).toBeVisible();
});

test('per-side padding uses the same px scale as the linked field', async ({ page }) => {
  await ui(page, '#flimsy-pad-link-btn').click();
  await setField(page, '#pad-top', '8');
  await expect(row(page)).toHaveClass(/(^|\s)pt-2(\s|$)/);
  await expect(row(page)).toHaveCSS('padding-top', '8px');
  await setField(page, '#pad-left', '10');
  await expect(row(page)).toHaveClass(/pl-\[10px\]/);
  await expect(row(page)).toHaveCSS('padding-left', '10px');
});

test('corner radius produces real Tailwind classes', async ({ page }) => {
  await ui(page, '#flimsy-radius-link-btn').click();
  await setField(page, '#rad-tl', '16');
  await expect(row(page)).toHaveClass(/(^|\s)rounded-tl-2xl(\s|$)/);
  await expect(row(page)).not.toHaveClass(/rounded-tl-16/);
  await expect(row(page)).toHaveCSS('border-top-left-radius', '16px');
  await setField(page, '#rad-br', '10');
  await expect(row(page)).toHaveClass(/rounded-br-\[10px\]/);
});

for (const [label, field, bad] of [
  ['Gap', '#flimsy-gap-input', '-5'],
  ['Gap', '#flimsy-gap-input', 'abc'],
  ['Width', '#flimsy-width-input', '-20'],
  ['Height', '#flimsy-height-input', '-20'],
  ['Height', '#flimsy-height-input', 'tall'],
] as const) {
  test(`${label} rejects "${bad}"`, async ({ page }) => {
    const before = await row(page).getAttribute('class');
    await setField(page, field, bad);
    await expect(toast(page)).toContainText(label + ' must be a positive number');
    await expect(row(page)).toHaveAttribute('class', before!);
    await expect(ui(page, '#flimsy-undo-btn')).toBeDisabled();
    await expect(ui(page, field)).not.toHaveValue(bad);
  });
}

test('valid Gap, Width and Height values still apply', async ({ page }) => {
  await setField(page, '#flimsy-gap-input', '24');
  await expect(row(page)).toHaveClass(/(^|\s)gap-6(\s|$)/);
  await setField(page, '#flimsy-width-input', '300');
  await expect(row(page)).toHaveClass(/w-\[300px\]/);
  await setField(page, '#flimsy-height-input', 'auto');
  await expect(row(page)).toHaveClass(/(^|\s)h-auto(\s|$)/);
});
