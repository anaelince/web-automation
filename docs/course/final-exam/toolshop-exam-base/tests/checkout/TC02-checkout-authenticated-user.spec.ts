import { test, expect } from '@playwright/test';

// Requirement 2 — Checkout.
// Replace this skeleton with your TC02 implementation (see SUBMISSION.md → Exercise 1.1).
// Credentials: use process.env.CUSTOMER_EMAIL / CUSTOMER_PASSWORD (.env) — do not write them in code.
//
// Note on AI usage (required if you used AI):
// AI-ADJUSTMENT: <what you had to fix manually from the AI suggestion, and why>

test.describe('Checkout', () => {
  test.fixme('TC02 - authenticated user can complete the checkout', async ({ page }) => {
    await test.step('Precondition: user is authenticated', async () => {
      await page.goto('/auth/login');
      // TODO: log in and assert that the session is active
    });

    // TODO: add product, cart → sign in/address → payment → confirmation
    // TODO: validate the order confirmation
    expect(true).toBe(true);
  });
});
