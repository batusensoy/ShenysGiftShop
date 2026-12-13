import { test, expect, type Page } from '@playwright/test';
import path from 'path';

const SCREENSHOT_DIR = process.env.PW_SCREENSHOT_DIR || '';

async function attachErrorCollectors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(String(err));
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('/favicon.ico')) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  return { consoleErrors, pageErrors, failedRequests };
}

async function verifyPageHealth(page: Page, label: string) {
  // Wait for initial fonts and assets to settle
  await page.waitForLoadState('networkidle');

  // Scroll instantaneously through the page so lazy images and whileInView sections load
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' as ScrollBehavior });
    await new Promise((r) => setTimeout(r, 250));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(450);

  // Check horizontal overflow
  const overflow = await page.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  });
  expect(
    overflow.scrollWidth,
    `${label}: horizontal overflow detected (${overflow.scrollWidth} > ${overflow.innerWidth})`
  ).toBeLessThanOrEqual(overflow.innerWidth + 1);

  // Check all visible <img> elements loaded cleanly
  const brokenImages = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs
      .filter((img) => {
        const rect = img.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && (!img.complete || img.naturalWidth === 0);
      })
      .map((img) => img.getAttribute('src') || img.alt);
  });
  expect(brokenImages, `${label}: broken images found`).toEqual([]);

  // Verify no ecommerce checkout/cart UI exists
  const bodyText = (await page.locator('body').innerText()).toLowerCase();
  expect(bodyText).not.toContain('add to cart');
  expect(bodyText).not.toContain('shopping cart');
}

test.describe("Sheny's Gift Shop — Full Verification", () => {
  test('Homepage renders cleanly with modal and zero errors', async ({
    page,
  }, testInfo) => {
    const { consoleErrors, pageErrors, failedRequests } =
      await attachErrorCollectors(page);

    await page.goto('/');
    await verifyPageHealth(page, `Home (${testInfo.project.name})`);

    await expect(
      page.getByRole('heading', { level: 1, name: /thoughtful gifts/i })
    ).toBeVisible();

    if (SCREENSHOT_DIR && (testInfo.project.name === 'desktop' || testInfo.project.name === 'mobile')) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-home.png`),
        fullPage: true,
      });
    }

    // Open product detail modal by clicking first featured product button
    const firstInspect = page
      .getByRole('button', { name: /view details for/i })
      .first();
    await firstInspect.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('link', { name: /ask about this product/i })
    ).toBeVisible();

    if (SCREENSHOT_DIR && testInfo.project.name === 'desktop') {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'desktop-modal.png'),
      });
    }

    // Close modal with Escape key
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Test mobile drawer on mobile viewport
    if (testInfo.project.name === 'mobile') {
      const menuBtn = page.getByRole('button', { name: /open navigation menu/i });
      await expect(menuBtn).toBeVisible();
      await menuBtn.click();
      const drawer = page.locator('#mobile-nav-drawer');
      await expect(drawer).toBeVisible();
      await page.waitForTimeout(320);
      if (SCREENSHOT_DIR) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, 'mobile-drawer.png'),
        });
      }
      await page.keyboard.press('Escape');
      await expect(drawer).toBeHidden();
    }

    expect(consoleErrors, 'Console errors').toEqual([]);
    expect(pageErrors, 'Page errors').toEqual([]);
    expect(failedRequests, 'Failed HTTP requests').toEqual([]);
  });

  test('Products catalogue filtering, search, and Ask-about-this inquiry flow', async ({
    page,
  }, testInfo) => {
    const { consoleErrors, pageErrors, failedRequests } =
      await attachErrorCollectors(page);

    await page.goto('/products');
    await verifyPageHealth(page, `Products (${testInfo.project.name})`);

    // Filter by Stationery category tab
    await page.getByRole('tab', { name: /stationery/i }).click();
    await expect(page).toHaveURL(/category=stationery/);
    await expect(
      page.getByRole('heading', { name: /hardcover illustrated notebook/i })
    ).toBeVisible();

    // Switch back to All Collections and search for "mug"
    await page.getByRole('tab', { name: /all collections/i }).click();
    const searchInput = page.getByRole('searchbox', { name: /search products/i });
    await searchInput.fill('mug');
    await expect(
      page.getByRole('heading', { name: /hand-painted morning mug/i })
    ).toBeVisible();

    if (SCREENSHOT_DIR && testInfo.project.name === 'desktop') {
      await searchInput.fill('');
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'desktop-products.png'),
        fullPage: true,
      });
    }

    // Click "Ask about this" and verify /contact?item= prefill
    await searchInput.fill('mug');
    await page.getByRole('link', { name: /ask about this/i }).first().click();
    await expect(page).toHaveURL(/\/contact\?item=/);
    await expect(page.getByText(/asking about a product/i)).toBeVisible();
    await expect(page.getByText(/hand-painted morning mug/i)).toBeVisible();

    // Verify mailto link includes the product name
    const emailLink = page.getByRole('link', { name: /email about this piece/i });
    const href = await emailLink.getAttribute('href');
    expect(href).toContain('mailto:');
    expect(href).toContain('Hand-Painted');

    expect(consoleErrors, 'Console errors').toEqual([]);
    expect(pageErrors, 'Page errors').toEqual([]);
    expect(failedRequests, 'Failed HTTP requests').toEqual([]);
  });

  test('About and Contact pages render cleanly across viewports', async ({
    page,
  }, testInfo) => {
    const { consoleErrors, pageErrors, failedRequests } =
      await attachErrorCollectors(page);

    await page.goto('/about');
    await verifyPageHealth(page, `About (${testInfo.project.name})`);
    await expect(
      page.getByRole('heading', { level: 1 })
    ).toBeVisible();

    if (SCREENSHOT_DIR && testInfo.project.name === 'desktop') {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'desktop-about.png'),
        fullPage: true,
      });
    }

    await page.goto('/contact');
    await verifyPageHealth(page, `Contact (${testInfo.project.name})`);
    await expect(
      page.getByRole('heading', { level: 1, name: /say hello/i })
    ).toBeVisible();

    if (SCREENSHOT_DIR && testInfo.project.name === 'desktop') {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'desktop-contact.png'),
        fullPage: true,
      });
    }

    expect(consoleErrors, 'Console errors').toEqual([]);
    expect(pageErrors, 'Page errors').toEqual([]);
    expect(failedRequests, 'Failed HTTP requests').toEqual([]);
  });
});
