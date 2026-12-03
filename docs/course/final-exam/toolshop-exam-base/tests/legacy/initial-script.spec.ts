// ⚠️ INITIAL SCRIPT (recording / legacy code) — DO NOT MODIFY THIS FILE.
// It is the input for Exercise 1.2 (Audit). Your implementation goes in tests/cart/ and tests/checkout/.
// You can run it with `npm run test:legacy` to observe its behavior.
import { test, expect } from '@playwright/test';

test('User can add a product to cart', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  await page.locator('input.form-control').fill('Pliers');
  await page.locator('button.btn-secondary').click();

  await page.waitForTimeout(3000);

  await page.locator('.card').first().click();

  await page.waitForTimeout(2000);

  await page.locator('#btn-add-to-cart').click();

  await page.waitForTimeout(2000);

  const cartCount = await page.locator('#lblCartCount').textContent();
  expect(cartCount).toBe('1');
});
