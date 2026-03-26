# Automation Exercise - Playwright Tests

Automated test suite for [automationexercise.com](https://automationexercise.com) using Playwright + JavaScript.

## Project Structure

```
playwright-automation/
├── pages/                  # Page Object Models
│   ├── BasePage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── SignupPage.js
│   ├── ProductsPage.js
│   ├── ProductDetailPage.js
│   ├── CartPage.js
│   └── ContactPage.js
├── tests/                  # Test specs
│   ├── home.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   ├── login.spec.js
│   ├── contact.spec.js
│   └── navigation.spec.js
├── playwright.config.js
└── package.json
```

## Setup

```bash
cd playwright-automation
npm install
npx playwright install
```

## Running Tests

```bash
# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Run with Playwright UI (interactive)
npm run test:ui

# Run a specific test file
npx playwright test tests/home.spec.js

# Run a specific test by name
npx playwright test --grep "should display featured products"

# View HTML report after run
npm run report
```

## Test Coverage

| Suite | Tests |
|-------|-------|
| Home | Page load, categories, brands, add to cart, subscribe, modal |
| Products | List, search, product detail, reviews, quantity |
| Cart | Add items, remove items, quantities, multiple products |
| Login | Login form, signup form, validation errors |
| Navigation | All nav links, category/brand navigation |
| Contact | Form submission, validation, success message |
