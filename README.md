# Sauce Demo Automation

[![Playwright Tests](https://github.com/MiguelGuedes1/playwright_sauce-demo-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/MiguelGuedes1/playwright_sauce-demo-automation/actions/workflows/playwright.yml)

End-to-end test automation project for [SauceDemo](https://www.saucedemo.com) built with Playwright and JavaScript. Covers authentication, cart management, and checkout flows with a CI/CD pipeline via GitHub Actions.

---

## 🛠️ Tech Stack

- [Playwright](https://playwright.dev/) — E2E test automation
- JavaScript (ES Modules)
- GitHub Actions — CI/CD pipeline

---

## 📁 Project Structure

```
sauce_demo_automation/
├── .github/
│   └── workflows/
│       └── playwright.yml       # CI/CD pipeline
├── fixtures/
│   └── testData.js              # Centralised test data
├── pages/                       # Reserved for Page Object Model (future)
├── tests/
│   ├── auth/
│   │   └── login.spec.js        # Authentication tests
│   ├── cart/
│   │   └── cart.spec.js         # Cart management tests
│   └── checkout/
│       └── checkout.spec.js     # Checkout flow tests
├── playwright.config.js
└── package.json
```

---

## ✅ Test Coverage

### Authentication (`tests/auth/login.spec.js`)
- Login with valid credentials
- Login with locked out user
- Login with invalid credentials
- Login with empty fields

### Cart (`tests/cart/cart.spec.js`)
- Add a single product to cart
- Add multiple products to cart
- Add and remove a product from cart

### Checkout (`tests/checkout/checkout.spec.js`)
- Complete checkout flow with order confirmation




## 🔁 CI/CD Pipeline

Every push or pull request to `main`/`master` triggers the GitHub Actions pipeline which:

1. Checks out the code
2. Sets up Node.js
3. Installs dependencies
4. Installs Playwright browsers
5. Runs all tests
6. Uploads the HTML report as an artifact (retained for 30 days)

Pipeline configuration: [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)

---

## 📊 Reports

After running tests locally, open the HTML report:

```bash
npx playwright show-report
```

On GitHub Actions, download the report artifact from the **Actions** tab after each pipeline run.

---

## 🔐 Test Data

All test credentials are centralised in `fixtures/testData.js`:

| User | Username | Use Case |
|------|----------|----------|
| Standard | `standard_user` | Happy path tests |
| Locked | `locked_out_user` | Error handling tests |
| Invalid | `wrong_user` | Negative tests |