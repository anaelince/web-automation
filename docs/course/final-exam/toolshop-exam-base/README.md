# Final Exam — Web Automation (Toolshop)

Playwright + TypeScript base project for the final exam.
Full exam statement: [`EXAM.md`](EXAM.md) · Submission template: [`SUBMISSION.md`](SUBMISSION.md)

> **Schedule: 08:30 – 10:00.** Commit and push to your fork while you work, but open the
> Pull Request **only at the end (09:45 – 10:00)**. Commits after **10:00** are not graded.

## 1. Setup (~5 min)

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
npm run test:legacy      # runs the initial script (input for Exercise 1.2)
```

## 2. Structure

```
toolshop-exam-base/
├─ playwright.config.ts        ← baseURL from .env, chromium only
├─ .env.example                ← BASE_URL, API_URL, test credentials
├─ EXAM.md                     ← tasks and weighting
├─ SUBMISSION.md               ← template you MUST complete (Exercises 1, 2 and theory)
├─ evidence/                   ← screenshot of the HTML report (report.png)
└─ tests/
   ├─ legacy/initial-script.spec.ts                     ← initial script — DO NOT modify
   ├─ cart/TC01-search-and-add-to-cart.spec.ts          ← your TC01 (Requirement 1)
   └─ checkout/TC02-checkout-authenticated-user.spec.ts ← your TC02 (Requirement 2)
```

You may add your own folders (for example `src/pages/` for Page Objects, `src/data/` for test
data, or `tests/fixtures.ts`). Explain your structure in `SUBMISSION.md`.

## 3. Commands

| Command | Use |
|---|---|
| `npm test` | Run all tests |
| `npx playwright test tests/cart tests/checkout` | Run only your implementation |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Playwright UI mode (debugging) |
| `npm run typecheck` | TypeScript type check |
| `npm run report` | Open the last HTML report |

## 4. Implementation rules

- `page.waitForTimeout()` is forbidden.
- Use Playwright-recommended locators (`getByTestId`, `getByRole`, `getByLabel`, `getByPlaceholder`…).
  Toolshop exposes `data-test` attributes → set `testIdAttribute: 'data-test'` in
  `playwright.config.ts` if you use `getByTestId`.
- Web-first assertions (`await expect(locator).toHaveText(...)`, `toBeVisible()`, `toHaveURL()`…).
- No credentials in code: read them from `process.env`.
- If you used AI, add an `// AI-ADJUSTMENT: ...` comment to each spec describing what you fixed manually.

## 5. Submission via Pull Request

You submit a **Pull Request** from your fork to this repository
(`anaelince/toolshop-exam-base`, branch `main`). The PR is **not merged**: it is only the
submission and review channel.

### 5.1 Steps

1. **Fork** the repository on GitHub (*Fork* button) and clone your fork:

   ```powershell
   git clone https://github.com/<your-user>/toolshop-exam-base.git
   cd toolshop-exam-base
   ```

2. **Create your branch** with the format `exam/<lastname>-<firstname>` (lowercase, no accents or spaces):

   ```powershell
   git checkout -b exam/perez-juan
   ```

3. Work and make **small commits** following the format in section 5.2.
4. Complete `SUBMISSION.md` (Exercises 1 and 2 + Theory section) and paste the output of
   `npx playwright test tests/cart tests/checkout`.
5. Add a screenshot of the HTML report as `evidence/report.png` (do not commit `playwright-report/`).
6. **Push** your branch to your fork. **Between 09:45 and 10:00**, open the PR to
   `anaelince/toolshop-exam-base:main` (do not open it earlier):

   ```powershell
   git push -u origin exam/perez-juan
   ```

   - **PR title:** `[Final Exam] Perez Juan`
   - The description uses the automatic template — complete it.
7. The deadline is **10:00**. The time of your **last commit** before 10:00 is your submission time.
   Later commits are not graded.

### 5.2 Commit format (Conventional Commits)

`type(scope): description in imperative mood, lowercase, no trailing period`

| Type | Use |
|---|---|
| `docs` | Changes to `SUBMISSION.md` (test cases, audit, proposal, theory) |
| `feat` | New test, Page Object, fixture or test data |
| `fix` | Fix for a failing test |
| `refactor` | Code improvement without changing behavior |
| `chore` | Configuration (`playwright.config.ts`, `package.json`, `.gitignore`) |

Expected commits (at minimum, roughly in this order):

```text
docs(exam): add test case design for tc01 and tc02
docs(exam): add initial script audit
chore(config): set data-test as test id attribute
feat(cart): add tc01 search and add product to cart
feat(checkout): add tc02 checkout for authenticated user
docs(exam): add solution proposal and execution evidence
docs(exam): answer theory questions
```

### 5.3 Do not commit

`node_modules/` · `.env` · `test-results/` · `playwright-report/` (already in `.gitignore`).
Do not modify `tests/legacy/initial-script.spec.ts` either.
