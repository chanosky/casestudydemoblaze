# Demoblaze Playwright Automation

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=Playwright&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

An automated end-to-end test suite for the [Demoblaze](https://www.demoblaze.com/) e-commerce application. This project demonstrates a production-grade architecture using **Playwright** with **TypeScript**, focusing on reliability, maintainability, and ease of use.

## 🚀 Features

* **Page Object Model (POM):** Modular design separating selectors/logic from test scripts.
* **Event-Driven Waits:** Uses precise API response listeners (`waitForResponse`) and auto-retrying assertions to synchronize tests with app state, ensuring zero reliance on arbitrary timeouts or unstable network-idle states.
* **Data Isolation:** Unique user data generation for every test run to prevent state leakage.
* **Cross-Browser Support:** Configured for Chromium, Firefox, and WebKit.
* **Negative Testing:** Strict verification logic (e.g., ensuring "Laptops" do *not* appear when filtering by "Phones").

## 📂 Project Structure

```text
demoblaze-automation/
├── tests/
│ └── e2e/
│ └── checkout.spec.ts # Case 1: Critical Path (Order placement)
├── pages/
│ ├── components/
│ │ └── NavBar.ts # Navigation bar & Auth modals
│ ├── BasePage.ts # Shared logic (Self-healing, Alert handling)
│ ├── HomePage.ts # Catalog & Filtering logic
│ ├── ProductPage.ts # PDP interactions
│ └── CartPage.ts # Cart verification & Checkout form
├── utils/
│ └── data-factory.ts # Random data generators (Users, Credit Cards)
├── playwright.config.ts # Main configuration (Timeouts, Reporting)
└── package.json
```

## 🛠️ Setup & Installation

**Clone the repository:**

Bash
```
git clone [https://github.com/chanosky/demoblaze-automation.git](https://github.com/chanosky/demoblaze-automation.git)
cd demoblaze-automation
```

**Install dependencies:**

Bash
```
npm install
```

**Install Playwright browsers:**

Bash
```
npx playwright install
```

## 🏃 Execution

### Run All Tests

Runs all test suites in parallel.

Bash
```
npx playwright test
```

### Headed Mode

Runs tests with the browser visible (useful for local observation).

Bash
```
npx playwright test --headed --workers=1
```

## 🧠 Architectural Decisions

### 1. Deterministic Network Waits
**Problem:** The application is a Single Page Application (SPA) with constant background polling. Standard stabilization methods like `networkidle` are unreliable here, as the network never truly settles, leading to flaky timeouts.

**Solution:** We implemented Event-Driven Synchronization using `waitForResponse`. The test explicitly awaits specific API signals (e.g., category data returning 200 OK) before interacting, ensuring 100% determinism without arbitrary sleeps or unstable idle checks.

### 2. Data Independence

**Problem:** Hardcoded credentials cause flaky tests (e.g., "User already exists").

**Solution:** `utils/data-factory.ts` generates unique users (`user_${timestamp}`) for every execution, ensuring 100% isolation between test runs.

## 📊 Reporting

After execution, generate an HTML report with video recordings and traces of failed tests:

Bash

```
npx playwright show-report
```
