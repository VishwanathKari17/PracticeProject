# Copilot Instructions for PracticeProject

## Architecture Overview
This is a Playwright-based end-to-end testing project using the Page Object Model pattern. Tests are organized in `tests/`, page objects in `PageObjects/`, and test data in `utils/`. The project targets https://practice.expandtesting.com/ for testing login and registration flows.

## Key Patterns
- **Page Object Model**: Use `PageObjectManager` to instantiate page objects. Example: `const loginPage = pageObjectManager.getLoginPage();`
- **Test Data**: Load JSON data from `utils/` using `JSON.parse(JSON.stringify(require("path")))` for test parameterization.
- **Locators**: Prefer XPath for complex selectors, e.g., `page.locator('//a[contains(text(),"Test Login Page")]')`.
- **Assertions**: Use Playwright's `expect` with locators, e.g., `await expect(page.locator('text=Welcome')).toBeVisible();`

## Configuration
- **Local Testing**: Run with `npx playwright test` using `playwright.config.ts` (chromium, headed, screenshots/traces/videos on failure).
- **CI/CD**: Use `playwright.service.config.ts` for Azure Playwright service execution via `azure-pipeline.yml`.
- **Reporting**: Allure reports generated automatically; view with `npx allure generate allure-results --clean && npx allure open`.

## Developer Workflows
- Add new tests in `tests/` following the pattern in `LoginPage.spec.ts`.
- Create page objects in `PageObjects/` with locators and methods, then register in `PageObjectManager.ts`.
- Update test data in `utils/*.json` as arrays of objects with keys like `username`, `password`, `expectedResult`.

## Conventions
- Test names match JSON `TestCaseName` (e.g., "successfulLoginFlow").
- Use `await page.waitForSelector()` for dynamic elements with 5s timeout.
- Browser workers: 3 parallel instances.
- No retries in config; handle failures via CI.

## Key Files
- `playwright.config.ts`: Base config for local runs.
- `PageObjects/PageObjectManager.ts`: Central hub for page object instances.
- `utils/logTestData.json`: Example test data structure.
- `azure-pipeline.yml`: CI pipeline for cloud execution.</content>
<parameter name="filePath">c:\Users\vikari\Documents\Project\PracticeProject\.github\copilot-instructions.md