import { test, expect } from '@playwright/test';

// Requirement 1 — Search and cart.
// Replace this skeleton with your TC01 implementation (see SUBMISSION.md → Exercise 1.1).
//
// Note on AI usage (required if you used AI):
// AI-ADJUSTMENT: <what you had to fix manually from the AI suggestion, and why>

test.describe('Cart', () => {
  test.fixme('TC01 - user can search a product and add it to the cart', async ({ page }) => {
    await test.step('Precondition: home page is loaded', async () => {
      await page.goto('/');
      // TODO: assertion proving the page loaded
    });

    // TODO: search, open the product, add it to the cart
    // TODO: validate product, quantity and price in the cart
    expect(true).toBe(true);
  });
});
