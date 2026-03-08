# Tosca to Playwright Conversion: Salesforce Banking Customer Onboarding

This project contains Playwright E2E test scripts converted from a Tosca automation script for a **Salesforce Banking Customer Onboarding** workflow.

## Tosca-to-Playwright Mapping

| Tosca Concept        | Playwright Equivalent                     |
| -------------------- | ----------------------------------------- |
| Module               | Page Object class                         |
| ModuleAttribute      | Locator property on Page Object           |
| TestCase             | `test.describe()` block                   |
| TestStep             | `test.step()` block                       |
| actionMode="Input"   | `locator.fill(value)`                     |
| actionMode="Click"   | `locator.click()`                         |
| actionMode="Select"  | `locator.selectOption({ label: value })`  |
| actionMode="Verify"  | `expect(locator).toContainText(value)`    |
| actionMode="Buffer"  | Variable assignment + `console.log()`     |

## Module → Page Object Mapping

| Tosca Module (ID)              | Page Object File                       |
| ------------------------------ | -------------------------------------- |
| Login_Page (2000)              | `pages/login.page.ts`                  |
| Salesforce_Home (2100)         | `pages/salesforce-home.page.ts`        |
| Customer_Onboarding_Form (2200)| `pages/customer-onboarding-form.page.ts` |
| Customer_Confirmation (2300)   | `pages/customer-confirmation.page.ts`  |
| Logout_Page (2400)             | `pages/logout.page.ts`                 |

## Test Flow (7 Steps)

1. **Login** - Authenticate with Salesforce credentials
2. **Navigate to Onboarding** - Use App Launcher to find Customer Onboarding
3. **Enter Customer Details** - Fill in personal information (name, email, phone, address, DOB)
4. **Upload KYC Document** - Attach identity verification document
5. **Select Account Type & Submit** - Choose "Savings Account" and submit the form
6. **Validate Confirmation** - Verify success message and capture Customer ID
7. **Logout** - Sign out from Salesforce

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Running Tests

```bash
# Run all tests (headless)
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run with Playwright UI
npm run test:ui
```

## Configuration

Copy `.env.example` to `.env` and update with your Salesforce credentials:

```bash
cp .env.example .env
```

| Environment Variable | Description              | Required |
| -------------------- | ------------------------ | -------- |
| `SF_BASE_URL`        | Salesforce login URL     | Yes      |
| `SF_USERNAME`        | Salesforce username      | Yes      |
| `SF_PASSWORD`        | Salesforce password      | Yes      |

## Project Structure

```
tosca-to-playwright/
├── pages/                          # Page Object Models (from Tosca Modules)
│   ├── index.ts                    # Barrel exports
│   ├── login.page.ts               # Login_Page (ID: 2000)
│   ├── salesforce-home.page.ts     # Salesforce_Home (ID: 2100)
│   ├── customer-onboarding-form.page.ts  # Customer_Onboarding_Form (ID: 2200)
│   ├── customer-confirmation.page.ts     # Customer_Confirmation (ID: 2300)
│   └── logout.page.ts              # Logout_Page (ID: 2400)
├── tests/                          # Test specs (from Tosca TestCases)
│   └── e2e-sf-banking-customer-onboarding.spec.ts
├── test-data/                      # Test data (from Tosca TestStepValues)
│   ├── customer-onboarding.data.ts
│   └── fixtures/                   # KYC documents and test files
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Project dependencies
├── .env.example                    # Environment variable template
└── .gitignore                      # Git ignore rules
```

## KYC Document

Place the KYC document at `test-data/fixtures/M_Dawson_ID.png` before running the upload test step. The original Tosca path was `C:\TestData\KYC\M_Dawson_ID.png`.
