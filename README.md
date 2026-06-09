# Playwright QE Portfolio

[![Playwright CI](https://github.com/medetabdi1/playwright-qe-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/medetabdi1/playwright-qe-portfolio/actions/workflows/ci.yml)

**Author:** [Medet Abdi](https://linkedin.com/in/medet-abdi1/) — Senior SDET | QA Automation Lead

Production-style test automation portfolio demonstrating **UI + API testing**, **Page Object Model**, **parallel execution**, and **GitHub Actions CI/CD**.

---

## What this repo demonstrates

| Skill | Implementation |
|-------|----------------|
| **Playwright UI automation** | Login, cart, checkout flows on [Sauce Demo](https://www.saucedemo.com) |
| **API testing** | REST validation via Playwright `request` context (JSONPlaceholder) |
| **Page Object Model** | Reusable page classes in `/pages` |
| **Test data management** | Centralized fixtures in `/utils` |
| **CI/CD** | GitHub Actions runs tests on every push |
| **Cross-browser** | Chromium + Firefox |
| **Reporting** | HTML + JSON reports with screenshots on failure |

---

## Project structure

```
playwright-qe-portfolio/
├── .github/workflows/ci.yml   # GitHub Actions pipeline
├── pages/                     # Page Object Model
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── ui/                    # UI regression tests
│   └── api/                   # API contract tests
├── utils/
│   ├── testData.ts
│   └── apiClient.ts
├── playwright.config.ts
└── package.json
```

---

## Test coverage

### UI tests (Sauce Demo)
- Login — valid user + locked-out user error handling
- Cart — add multiple products, verify cart badge and contents
- Checkout — end-to-end purchase flow

### API tests (JSONPlaceholder)
- `GET /users/:id` — profile validation
- `POST /posts` — create resource
- `GET /posts?userId=` — filtered query validation

---

## Quick start

```bash
git clone https://github.com/medetabdi1/playwright-qe-portfolio.git
cd playwright-qe-portfolio
npm install
npx playwright install
npm test
```

### Run by suite

```bash
npm run test:ui     # UI tests only
npm run test:api    # API tests only
npm run test:headed # Watch tests run in browser
npm run report      # Open HTML report
```

---

## CI/CD pipeline

On every push to `main`, GitHub Actions:
1. Installs Node.js 20 + dependencies
2. Installs Playwright browsers
3. Runs all UI and API tests in parallel
4. Uploads HTML report and JSON results as artifacts

---

## Tech stack

- **Playwright** — UI + API automation
- **TypeScript** — type-safe test code
- **GitHub Actions** — continuous integration
- **Page Object Model** — maintainable test architecture

---

## About

Built by **Medet Abdi**, a Senior SDET with 10+ years of experience in Playwright, Selenium, API testing, CI/CD, and AI-assisted QA workflows.

- LinkedIn: [linkedin.com/in/medet-abdi1](https://linkedin.com/in/medet-abdi1/)
- GitHub: [github.com/medetabdi1](https://github.com/medetabdi1)

---

## License

MIT
