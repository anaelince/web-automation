# Final Exam — Web Automation with Playwright

## Context and resources

| Resource | Value |
|---|---|
| Web application (UI) | <https://practicesoftwaretesting.com> |
| Swagger API | <https://api.practicesoftwaretesting.com/api/documentation> |
| Test credentials | `customer@practicesoftwaretesting.com` / `welcome01` |
| Schedule | 08:30 – 10:00 (open the PR between 09:45 and 10:00) |
| Base project | Initial Playwright structure (`playwright.config.ts`, `tests/` folder) — see `README.md` |

## Business requirements

As a QA Automation Engineer, you must design and implement automated tests for an online tool
store covering the following requirements:

1. **Search and cart:** a user must be able to search for a product (e.g. *Pliers* or *Hammer*),
   add it to the cart, and verify that the product, quantity and price shown in the cart are correct.
2. **Checkout:** an authenticated user must be able to complete the purchase flow from the cart
   to the order confirmation.

## Initial script (recording / legacy code to analyze)

File: `tests/legacy/initial-script.spec.ts`

```ts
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
```

## Tasks and weighting (100%)

### Exercise 1 — Test analysis and design (45%) · *Guide Prompt 1 may be used*

1. **Test case design (20%):** identify and document at least 2 test cases aligned with the
   requirements (objective, preconditions, steps and expected result).
2. **Initial script audit (25%):** list every error, bad practice and fragility risk in the
   given script (selectors, synchronization, assertions, coverage and configuration), briefly
   explaining why each one can make the test fail in the future.

### Exercise 2 — Strategy and implementation in Playwright (55%) · *Guide Prompt 2 may be used*

1. **Solution proposal (20%):** for each problem found in Exercise 1, describe the recommended
   technical solution before or alongside your implementation.
2. **Functional implementation (35%):** implement the test cases inside the initial Playwright
   structure:
   - Remove fixed waits (`waitForTimeout`) and use synchronization based on UI state or network.
   - Replace fragile selectors with strategies recommended by Playwright
     (e.g. `getByTestId`, `getByRole`, `getByPlaceholder`).
   - Use web-first, auto-retrying assertions (`expect(locator).toHaveText(...)`,
     `toBeVisible()`, etc.).
   - Cover both the cart validation and the complete checkout flow.
   - **Note on AI usage:** using AI as support is allowed, but all code must run and actually pass
     against Toolshop, and you must include a short comment stating what you had to adjust
     manually from the AI suggestion.

### Theory section (complementary)

Answer the 10 questions in the *Theory section* of [`SUBMISSION.md`](SUBMISSION.md).

## Submission format

- **Schedule: 08:30 – 10:00.** Open the Pull Request only at the end (**09:45 – 10:00**);
  commits after 10:00 are not graded.
- Fork `anaelince/toolshop-exam-base` → branch `exam/<lastname>-<firstname>`.
- Commits in the format `type(scope): description` (Conventional Commits).
- Pull Request to `main` titled `[Final Exam] Lastname Firstname`, using the PR template.
- Complete [`SUBMISSION.md`](SUBMISSION.md). Details are in the *Submission via Pull Request*
  section of the [`README.md`](README.md).
