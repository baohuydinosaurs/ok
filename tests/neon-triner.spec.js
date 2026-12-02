import { test, expect } from '@playwright/test';

async function waitForWorldEntrance(page) {
  await expect(page.locator('#chapter-view')).toHaveCSS('transform', 'none');
  await expect(page.locator('#chapter-view')).toHaveCSS('opacity', '1');
}

async function revealIntro(page) {
  const handle = page.locator('.intro-handle[data-direction="-1"]');
  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 90, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('#book-nav')).toBeVisible({ timeout: 10000 });
}

async function returnToCatalog(page) {
  await waitForWorldEntrance(page);
  await page.locator('#back-book').click();
  await expect(page.locator('#chapter-view')).toHaveCSS('visibility', 'hidden');
  await page.locator('#catalog-open').click();
  await expect(page.locator('#catalog-overlay')).toBeVisible();
}

test('55 worlds, search and author archive', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/NEON TRINER/i);
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  await expect(page.locator('.catalog-card')).toHaveCount(55);
  await page.locator('#catalog-search').fill('BaoHuy');
  await expect(page.locator('.catalog-card')).toHaveCount(1);
  await page.locator('.catalog-card').click();
  await expect(page.locator('#chapter-view')).toContainText('RESOURCE VAULT');
  await expect(page.locator('#chapter-view')).toContainText('VERSION HISTORY');
  await expect(page.locator('#chapter-view')).toContainText('CHANGELOG');
  await expect(page.locator('#chapter-view')).toContainText('Thanks for visiting my website, guys!😈');
  await expect(page.locator('#chapter-view .resource-table > div')).toHaveCount(15);
  await expect(page.locator('.author-avatar')).toBeVisible();
  await expect.poll(() => page.locator('.author-avatar').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  await returnToCatalog(page);
  expect(errors).toEqual([]);
});

test('every world can open and return without uncaught errors', async ({ page }, testInfo) => {
  if (testInfo.project.name === 'mobile') test.skip();
  test.setTimeout(240000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (String(type).startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  for (let id = 1; id <= 55; id++) {
    const card = page.locator('.catalog-card[data-id="' + id + '"]');
    await expect(card).toBeVisible();
    await card.click();
    await expect(page.locator('.chapter-hero h1')).toBeVisible();
    await expect(page.locator('.chapter-content .info-card small').filter({ hasText: /0[1-3] \/ FIELD/ })).toHaveCount(3);
    await expect(page.locator('.field-check .field-choice')).toHaveCount(3);
    if (id !== 9) {
      await expect(page.locator('[data-world-scene]')).toHaveAttribute('role', 'group');
      await expect(page.locator('[data-world-scene]')).toHaveAttribute('tabindex', '0');
    }
    await expect(page.locator('.chapter-content')).not.toContainText('key concepts, evidence, visual references');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await returnToCatalog(page);
  }
  expect(errors).toEqual([]);
});

test('pagination reaches the final world', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto('/');
  await revealIntro(page);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#page-count')).toHaveText('03 / 55');
  await page.waitForTimeout(850);
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#page-count')).toHaveText('01 / 55');
  await page.waitForTimeout(850);
  const bookBox = await page.locator('#book').boundingBox();
  await page.mouse.move(bookBox.x + bookBox.width / 2, bookBox.y + bookBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(bookBox.x + bookBox.width / 2 - 120, bookBox.y + bookBox.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('#page-count')).toHaveText('03 / 55', { timeout: 3000 });
  await page.waitForTimeout(850);
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#page-count')).toHaveText('01 / 55');
  await page.waitForTimeout(850);
  await page.locator('#sound-toggle').click();
  await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#sound-toggle').click();
  await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'true');
  for (let i = 0; i < 27; i++) {
    await page.locator('#next').click();
    await expect(page.locator('#page-count')).toHaveText(String(Math.min((i + 1) * 2 + 1, 55)).padStart(2, '0') + ' / 55');
    await page.waitForTimeout(850);
  }
  await expect(page.locator('#right-leaf')).toContainText('The Puzzle Society');
});

test('performance island exposes five profiles', async ({ page }) => {
  await page.goto('/');
  await revealIntro(page);
  await page.locator('.island-bar').click();
  await expect(page.locator('.island-panel')).toBeVisible();
  await expect(page.locator('[data-profile]')).toHaveCount(5);
});

test('mobile and desktop layouts stay within viewport', async ({ page }) => {
  await page.goto('/');
  await revealIntro(page);
  for (const [index, viewport] of [{ width: 390, height: 844 }, { width: 1365, height: 900 }].entries()) {
    await page.setViewportSize(viewport);
    if (index === 0) await expect(page.locator('.desktop-shell')).toBeHidden();
    else await expect(page.locator('.desktop-shell')).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth
    }));
    expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport + 1);
    if (index > 0) await page.locator('#open-book').click();
    await expect(page.locator('#book-nav')).toBeVisible();
    await page.locator('#close').click();
  }
});

test('C drag reveals the curtain from the opposite direction', async ({ page }) => {
  await page.goto('/');
  const handle = page.locator('.intro-handle[data-direction="1"]');
  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 90, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('#book-nav')).toBeVisible({ timeout: 10000 });
});

test('NEON Web Foundry exposes its ten workbenches', async ({ page }) => {
  await page.goto('/');
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  await page.locator('.catalog-card[data-id="50"]').click();
  await expect(page.locator('#chapter-view')).toContainText('NEON INTEGRATION LAB');
  await expect(page.locator('#chapter-view')).toContainText('DISCOVERED');
  await expect(page.locator('#chapter-view')).toContainText('VERIFIED');
  await expect(page.locator('#chapter-view')).toContainText('TESTING & PERFORMANCE');
  await expect(page.locator('.resource-table > div')).toHaveCount(10);
  await expect(page.locator('#chapter-view')).toContainText('Motionary');
  await expect(page.locator('#chapter-view')).toContainText('Awesome Web Shaders');
});

test('world field check accepts the correct answer and explains it', async ({ page }) => {
  await page.goto('/');
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  await page.locator('.catalog-card[data-id="1"]').click();
  await page.locator('.field-check [data-choice="0"]').click();
  await expect(page.locator('.field-feedback')).toContainText('Correct.');
  await expect(page.locator('.field-check .field-choice:disabled')).toHaveCount(3);
});

test('all eight GLB specimens are available', async ({ page }) => {
  await page.goto('/');
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  await page.locator('.catalog-card[data-id="9"]').click();
  const links = page.locator('.glb-item-download');
  await expect(links).toHaveCount(8);
  for (const href of await links.evaluateAll(items => items.map(item => item.href))) {
    const response = await page.request.get(href);
    expect(response.status()).toBe(200);
    expect((await response.body()).byteLength).toBeGreaterThan(1000);
  }
});

test('reduced-motion preference skips the cinematic wait', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const handle = page.locator('.intro-handle[data-direction="-1"]');
  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 90, box.y + box.height / 2, { steps: 4 });
  await page.mouse.up();
  await expect(page.locator('#book-nav')).toBeVisible({ timeout: 2000 });
});

test('WebGL-disabled browsers keep the book and field guide usable', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (String(type).startsWith('webgl')) return null;
      return original.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  await page.locator('.catalog-card[data-id="1"]').click();
  await expect(page.locator('.world-3d-stage')).toContainText('3D preview is unavailable');
  await expect(page.locator('.field-check')).toBeVisible();
  expect(errors).toEqual([]);
});

test('storage-restricted browsers retain a working performance control', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('Storage access denied', 'SecurityError'); }
    });
  });
  await page.goto('/');
  await revealIntro(page);
  await page.locator('.island-bar').click();
  await expect(page.locator('[data-profile]')).toHaveCount(5);
  expect(errors).toEqual([]);
});

test('desktop shortcuts open worlds directly', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await revealIntro(page);
  await page.locator('.desktop-shortcut[data-desktop-world="50"]').click();
  await expect(page.locator('.chapter-hero h1')).toHaveText('NEON WEB FOUNDRY');
  await page.locator('#back-book').click();
  await expect(page.locator('#chapter-view')).toHaveCSS('visibility', 'hidden');
});

test('interactive 3D field scene mounts or falls back cleanly', async ({ page }) => {
  await page.goto('/');
  await revealIntro(page);
  await page.locator('#catalog-open').click();
  await page.locator('.catalog-card[data-id="1"]').click();
  const stage = page.locator('[data-world-scene]');
  await expect(stage).toHaveAttribute('role', 'group');
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('+');
  const ready = await stage.evaluate(node => !!node.querySelector('canvas') || !!node.querySelector('.world-3d-fallback'));
  expect(ready).toBe(true);
});
