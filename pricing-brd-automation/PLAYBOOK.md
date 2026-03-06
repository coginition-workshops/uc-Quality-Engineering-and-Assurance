# Pricing BRD Automation Framework - Playbook

## Table of Contents

1. [Framework Overview](#1-framework-overview)
2. [Architecture & Design Patterns](#2-architecture--design-patterns)
3. [Project Structure](#3-project-structure)
4. [Root Configuration Files](#4-root-configuration-files)
5. [Source Directory (src/)](#5-source-directory-src)
6. [Tests Directory (tests/)](#6-tests-directory-tests)
7. [Reports Directory (reports/)](#7-reports-directory-reports)
8. [CI/CD Pipeline (.github/)](#8-cicd-pipeline-github)
9. [How to Run Tests](#9-how-to-run-tests)
10. [How to Generate Reports](#10-how-to-generate-reports)
11. [Adding New Tests](#11-adding-new-tests)
12. [Adding New Page Objects](#12-adding-new-page-objects)
13. [Code Quality & Linting](#13-code-quality--linting)
14. [Test Data Management](#14-test-data-management)
15. [Troubleshooting](#15-troubleshooting)

---

## 1. Framework Overview

This is a **Playwright-based test automation framework** built in **TypeScript** for validating the Pricing BRD (Business Requirements Document) for Multi-Product Range Pricing in Supply Chain Management.

### Key Highlights

| Feature | Description |
|---|---|
| **Language** | TypeScript with strict mode |
| **Test Runner** | Playwright Test (`@playwright/test`) |
| **Design Pattern** | Page Object Model (POM) |
| **Dependency Injection** | Custom Playwright Fixtures |
| **Browsers Supported** | Chromium, Firefox, WebKit, API |
| **Reporters** | HTML Report, Allure Report, Extent Report (custom) |
| **Code Quality** | ESLint + Prettier + TypeScript strict |
| **Logging** | Winston structured logging |
| **Test Categories** | 27 functional areas, 140+ test scripts |
| **Scenario Types** | Positive, Negative, Edge Case |

### Technology Stack

- **@playwright/test** `^1.49.0` - Test runner and browser automation
- **allure-playwright** `^3.0.0` - Allure report integration
- **allure-commandline** `^2.30.0` - Allure CLI for report generation
- **typescript** `^5.7.0` - TypeScript compiler
- **eslint** `^8.57.0` - Linting with TypeScript and Playwright plugins
- **prettier** `^3.4.0` - Code formatting
- **winston** `^3.17.0` - Structured logging
- **luxon** `^3.5.0` - Date/time utilities

---

## 2. Architecture & Design Patterns

### Page Object Model (POM)

The framework uses the Page Object Model pattern to separate test logic from page interaction logic. This promotes:

- **Reusability**: Page methods are shared across multiple test files
- **Maintainability**: UI changes only require updates in one place (the page object)
- **Readability**: Tests read like business specifications

```
Test Script --> Custom Fixture --> Page Object --> Playwright API --> Browser
```

### Inheritance Hierarchy

```
BasePage (abstract)
  |-- PricingModulePage   (main pricing dashboard)
  |-- CostPlusPage        (cost-plus pricing configuration)
  |-- TieredPricingPage   (volume-based tier management)
  |-- ContractPricingPage (contract creation and management)
  |-- ApprovalWorkflowPage (approval request handling)
  |-- ReportsPage         (report generation and export)
```

### Custom Fixtures (Dependency Injection)

Instead of manually creating page objects in every test, the framework uses **custom Playwright fixtures** to automatically inject pre-initialized page objects into test functions:

```typescript
// Without fixtures (verbose, repetitive):
test('example', async ({ page }) => {
  const pricingPage = new PricingModulePage(page);
  await pricingPage.goto();
});

// With fixtures (clean, DRY):
test('example', async ({ pricingPage }) => {
  await pricingPage.goto();
});
```

### Test Organization

Each test file follows a consistent structure:
1. **Imports** - Fixtures, utilities, and test data
2. **test.describe block** - Groups related tests with a tag (e.g., `@cost-plus`)
3. **Positive tests** - Valid business flow scenarios
4. **Negative tests** - Error handling and invalid input scenarios
5. **Edge case tests** - Boundary conditions and corner cases
6. Each test uses **test.step()** for clear Allure reporting

---

## 3. Project Structure

```
pricing-brd-automation/
|
|-- .eslintrc.json              # ESLint configuration
|-- .prettierrc                 # Prettier formatting rules
|-- .gitignore                  # Git ignore rules
|-- package.json                # NPM scripts and dependencies
|-- tsconfig.json               # TypeScript compiler configuration
|-- playwright.config.ts        # Playwright test runner configuration
|
|-- .github/
|   |-- workflows/
|       |-- playwright.yml      # GitHub Actions CI workflow
|
|-- src/                        # Framework source code
|   |-- data/
|   |   |-- test-data.ts        # Centralized test data
|   |
|   |-- fixtures/
|   |   |-- pricing-fixtures.ts # Custom Playwright fixtures
|   |
|   |-- pages/
|   |   |-- index.ts            # Barrel export for all page objects
|   |   |-- base.page.ts        # Abstract base page object
|   |   |-- pricing-module.page.ts
|   |   |-- cost-plus.page.ts
|   |   |-- tiered-pricing.page.ts
|   |   |-- contract-pricing.page.ts
|   |   |-- approval-workflow.page.ts
|   |   |-- reports.page.ts
|   |
|   |-- types/
|   |   |-- pricing.types.ts    # TypeScript interfaces & types
|   |
|   |-- utils/
|       |-- price-calculator.ts       # Business logic calculations
|       |-- test-helpers.ts           # Reusable test helper methods
|       |-- logger.ts                 # Winston logger configuration
|       |-- extent-report-generator.ts # Custom Extent HTML report generator
|
|-- tests/                      # Test specifications (27 categories)
|   |-- audit-compliance/
|   |-- business-rules/
|   |-- commodity-pricing/
|   |-- configurable-assemblies/
|   |-- contract-pricing/
|   |-- cost-plus-pricing/
|   |-- data-quality/
|   |-- deal-pricing-override/
|   |-- edge-cases/
|   |-- freight-incoterm-pricing/
|   |-- integrations/
|   |-- lifecycle-pricing/
|   |-- margin-guardrails/
|   |-- migration-cutover/
|   |-- mro-spare-parts/
|   |-- multi-currency-fx/
|   |-- non-functional/
|   |-- npi-pricing-workflow/
|   |-- oversized-bulky-items/
|   |-- perishables-markdown/
|   |-- price-adjustment-ordering/
|   |-- price-change-workflow/
|   |-- rebate-programs/
|   |-- regulated-goods/
|   |-- reporting-analytics/
|   |-- segment-channel-pricing/
|   |-- tiered-volume-pricing/
|
|-- reports/                    # Generated reports (git-ignored)
    |-- html/                   # Playwright HTML report
    |-- allure-results/         # Allure raw results
    |-- allure-report/          # Allure generated HTML report
    |-- extent/                 # Custom Extent HTML report
    |-- screenshots/            # Failure screenshots
    |-- test-execution.log      # Winston log file
```

---

## 4. Root Configuration Files

### 4.1 `package.json`

The central project manifest. Contains:

- **Dependencies**: `winston` (logging), `luxon` (date handling)
- **Dev Dependencies**: Playwright, TypeScript, ESLint, Prettier, Allure
- **Scripts**: 40+ npm scripts organized by purpose

#### Script Categories

| Script | Command | Purpose |
|---|---|---|
| `npm run test` | `npx playwright test` | Run all tests across all browsers |
| `npm run test:headed` | `npx playwright test --headed` | Run tests with visible browser |
| `npm run test:debug` | `npx playwright test --debug` | Run tests in debug mode with Inspector |
| `npm run test:ui` | `npx playwright test --ui` | Open Playwright UI mode |
| `npm run test:cost-plus` | Tests in `tests/cost-plus-pricing/` | Run cost-plus pricing tests only |
| `npm run test:tiered` | Tests in `tests/tiered-volume-pricing/` | Run tiered pricing tests only |
| `npm run test:channel` | Tests in `tests/segment-channel-pricing/` | Run segment/channel tests only |
| `npm run test:lifecycle` | Tests in `tests/lifecycle-pricing/` | Run lifecycle pricing tests only |
| `npm run test:adjustments` | Tests in `tests/price-adjustment-ordering/` | Run adjustment ordering tests |
| `npm run test:guardrails` | Tests in `tests/margin-guardrails/` | Run margin guardrail tests |
| `npm run test:fx` | Tests in `tests/multi-currency-fx/` | Run FX/currency tests |
| `npm run test:commodity` | Tests in `tests/commodity-pricing/` | Run commodity pricing tests |
| `npm run test:perishables` | Tests in `tests/perishables-markdown/` | Run perishables markdown tests |
| `npm run test:regulated` | Tests in `tests/regulated-goods/` | Run regulated goods tests |
| `npm run test:configurable` | Tests in `tests/configurable-assemblies/` | Run configurable assembly tests |
| `npm run test:oversized` | Tests in `tests/oversized-bulky-items/` | Run oversized/bulky item tests |
| `npm run test:mro` | Tests in `tests/mro-spare-parts/` | Run MRO/spare parts tests |
| `npm run test:contract` | Tests in `tests/contract-pricing/` | Run contract pricing tests |
| `npm run test:rebate` | Tests in `tests/rebate-programs/` | Run rebate program tests |
| `npm run test:npi` | Tests in `tests/npi-pricing-workflow/` | Run NPI workflow tests |
| `npm run test:price-change` | Tests in `tests/price-change-workflow/` | Run price change workflow tests |
| `npm run test:deal` | Tests in `tests/deal-pricing-override/` | Run deal override tests |
| `npm run test:business-rules` | Tests in `tests/business-rules/` | Run business rules tests |
| `npm run test:freight` | Tests in `tests/freight-incoterm-pricing/` | Run freight/incoterm tests |
| `npm run test:data-quality` | Tests in `tests/data-quality/` | Run data quality tests |
| `npm run test:audit` | Tests in `tests/audit-compliance/` | Run audit compliance tests |
| `npm run test:integrations` | Tests in `tests/integrations/` | Run integration tests |
| `npm run test:nfr` | Tests in `tests/non-functional/` | Run non-functional tests |
| `npm run test:reporting` | Tests in `tests/reporting-analytics/` | Run reporting/analytics tests |
| `npm run test:migration` | Tests in `tests/migration-cutover/` | Run migration/cutover tests |
| `npm run test:edge` | Tests in `tests/edge-cases/` | Run edge case tests |
| `npm run report:allure` | Generate + open Allure report | Full Allure report workflow |
| `npm run report:allure:generate` | Generate Allure report | Generate from allure-results |
| `npm run report:allure:open` | Open Allure report | Open in browser |
| `npm run report:extent` | Run extent-report-generator.ts | Generate custom Extent HTML report |
| `npm run lint` | ESLint with `--max-warnings 0` | Lint all source and test files |
| `npm run lint:fix` | ESLint with `--fix` | Auto-fix fixable lint issues |
| `npm run format` | Prettier `--write` | Format all TypeScript files |
| `npm run typecheck` | `tsc --noEmit` | TypeScript type checking without emitting |

### 4.2 `playwright.config.ts`

The Playwright test runner configuration file.

**Key settings:**

| Setting | Value | Purpose |
|---|---|---|
| `testDir` | `./tests` | Root directory for test files |
| `fullyParallel` | `true` | Run tests in parallel for speed |
| `forbidOnly` | `true` in CI | Prevents `.only` from being committed |
| `retries` | 2 in CI, 0 locally | Retry failed tests in CI |
| `workers` | 1 in CI, auto locally | Parallel workers |
| `timeout` | 60,000ms | Global test timeout |
| `expect.timeout` | 10,000ms | Assertion timeout |
| `baseURL` | `http://localhost:3000` | Default app URL (configurable via `BASE_URL` env var) |
| `trace` | `on-first-retry` | Capture trace on retry for debugging |
| `screenshot` | `only-on-failure` | Take screenshot on test failure |
| `video` | `retain-on-failure` | Record video on test failure |
| `actionTimeout` | 15,000ms | Timeout for individual actions (click, fill) |
| `navigationTimeout` | 30,000ms | Timeout for page navigation |

**Reporter configuration:**

```typescript
reporter: [
  ['html', { outputFolder: 'reports/html', open: 'never' }],
  ['allure-playwright', { outputFolder: 'reports/allure-results' }],
  ['json', { outputFile: 'reports/extent/test-results.json' }],
  ['list'],  // Console output
],
```

**Browser projects:**

| Project | Browser | Description |
|---|---|---|
| `chromium` | Desktop Chrome | Primary browser for testing |
| `firefox` | Desktop Firefox | Cross-browser compatibility |
| `webkit` | Desktop Safari | Cross-browser compatibility |
| `api` | None (API only) | API testing without browser UI |

### 4.3 `tsconfig.json`

TypeScript compiler configuration.

**Key settings:**

| Setting | Value | Purpose |
|---|---|---|
| `target` | ES2022 | Modern JavaScript output |
| `module` | commonjs | Module system |
| `strict` | true | Enable all strict type-checking options |
| `esModuleInterop` | true | Allows default imports from CommonJS modules |
| `forceConsistentCasingInFileNames` | true | Prevent file casing issues |
| `resolveJsonModule` | true | Allow importing JSON files |
| `sourceMap` | true | Generate source maps for debugging |

**Path aliases:**

```json
{
  "@pages/*": ["src/pages/*"],
  "@utils/*": ["src/utils/*"],
  "@fixtures/*": ["src/fixtures/*"],
  "@data/*": ["src/data/*"],
  "@types/*": ["src/types/*"]
}
```

### 4.4 `.eslintrc.json`

ESLint configuration with TypeScript and Playwright plugins.

**Extends:**
- `eslint:recommended` - Base ESLint rules
- `plugin:@typescript-eslint/recommended` - TypeScript-specific rules
- `plugin:playwright/recommended` - Playwright best practices
- `prettier` - Disables ESLint rules that conflict with Prettier

**Key rules:**

| Rule | Setting | Purpose |
|---|---|---|
| `@typescript-eslint/no-unused-vars` | error (ignore `^_`) | Catch unused variables; prefix with `_` to ignore |
| `@typescript-eslint/no-explicit-any` | warn | Discourage `any` type usage |
| `playwright/no-focused-test` | error | Prevent `.only` from being committed |
| `playwright/no-skipped-test` | warn | Flag skipped tests |
| `no-console` | warn | Discourage console.log in production code |

### 4.5 `.prettierrc`

Prettier formatting configuration.

| Setting | Value |
|---|---|
| `semi` | true (always add semicolons) |
| `trailingComma` | all |
| `singleQuote` | true |
| `printWidth` | 100 characters |
| `tabWidth` | 2 spaces |
| `useTabs` | false |
| `bracketSpacing` | true |
| `arrowParens` | always |

### 4.6 `.gitignore`

Excludes from version control:
- `node_modules/` - NPM packages
- `reports/` - Generated reports and screenshots
- `dist/` - Compiled TypeScript output
- `test-results/` - Playwright test results
- `.env` - Environment variables (secrets)
- `*.log` - Log files

---

## 5. Source Directory (`src/`)

The `src/` directory contains all framework source code organized into 5 subdirectories.

### 5.1 `src/pages/` - Page Objects

This folder contains all Page Object Model (POM) classes. Each class encapsulates the selectors and interaction methods for a specific page or module of the application.

#### `base.page.ts` - Abstract Base Page

The abstract base class that all page objects inherit from. Provides common methods shared across all pages.

**Abstract methods (must be implemented by subclasses):**
- `goto()` - Navigate to the page
- `isLoaded()` - Verify the page has loaded

**Common methods provided:**

| Method | Parameters | Description |
|---|---|---|
| `navigateTo(path)` | URL path | Navigate to a specific URL path |
| `click(locator)` | Playwright Locator | Wait for element visibility then click |
| `fill(locator, value)` | Locator, string | Clear and fill a text field |
| `getText(locator)` | Locator | Get text content from an element |
| `selectOption(locator, value)` | Locator, string | Select dropdown option |
| `isVisible(locator)` | Locator | Check if element is visible |
| `waitForLoadingComplete(selector)` | CSS selector (optional) | Wait for loading spinner to disappear |
| `verifySuccessMessage(msg)` | Expected text | Assert success notification is shown |
| `verifyErrorMessage(msg)` | Expected text | Assert error notification is shown |
| `getPageTitle()` | None | Return the page `<title>` |
| `screenshot(name)` | File name | Save full-page screenshot |

#### `pricing-module.page.ts` - PricingModulePage

The main pricing dashboard page. Handles product search, navigation between pricing sections, and reading price display values.

**Selectors defined:**
- Navigation: `pricing-nav`, `dashboard-link`, `pricebook-link`, `adjustments-link`, `contracts-link`, `reports-link`
- Search: `product-search`, `search-button`
- Data display: `product-table`, `price-calc-panel`, `list-price`, `net-price`, `margin`, `currency-select`

**Methods:**

| Method | Description |
|---|---|
| `goto()` | Navigate to `/pricing` |
| `isLoaded()` | Check if pricing nav is visible |
| `searchProduct(sku)` | Search for a product by SKU |
| `openPriceBooks()` | Navigate to price book management |
| `openAdjustments()` | Navigate to adjustments management |
| `openContracts()` | Navigate to contracts management |
| `getListPrice()` | Read the displayed list price |
| `getNetPrice()` | Read the displayed net price |
| `getMargin()` | Read the displayed margin |
| `selectCurrency(currency)` | Select a currency from the dropdown |

#### `cost-plus.page.ts` - CostPlusPage

Handles cost-plus pricing configuration, calculation, and saving.

**Methods:**

| Method | Description |
|---|---|
| `goto()` | Navigate to `/pricing/cost-plus` |
| `configureCostPlus(cost, markup, freight, overhead, adders)` | Fill all cost-plus pricing fields |
| `calculatePrice()` | Trigger calculation and return result |
| `savePricing()` | Save the configured pricing |
| `getErrorMessage()` | Get any error message displayed |

#### `tiered-pricing.page.ts` - TieredPricingPage

Manages volume-based pricing tier configuration.

**Methods:**

| Method | Description |
|---|---|
| `goto()` | Navigate to `/pricing/tiers` |
| `setTier(index, min, max, price)` | Configure a specific tier row |
| `simulateQuantity(quantity)` | Enter quantity for tier simulation |
| `getAppliedTier()` | Read which tier was applied |
| `saveTiers()` | Save all tier configurations |

#### `contract-pricing.page.ts` - ContractPricingPage

Handles contract creation and management.

**Methods:**

| Method | Description |
|---|---|
| `goto()` | Navigate to `/pricing/contracts` |
| `createContract(customerId, startDate, endDate)` | Create a new contract |
| `addContractItem(sku, price)` | Add a line item to a contract |
| `saveContract()` | Save the contract |
| `getStatus()` | Read contract status |

#### `approval-workflow.page.ts` - ApprovalWorkflowPage

Manages approval request workflows (submit, approve, reject, escalate).

**Methods:**

| Method | Description |
|---|---|
| `goto()` | Navigate to `/pricing/approvals` |
| `submitApprovalRequest(rationale)` | Submit a pricing approval request |
| `approveRequest(index)` | Approve a specific request |
| `rejectRequest(index, reason)` | Reject a request with reason |
| `escalateRequest(index)` | Escalate a request |
| `filterByStatus(status)` | Filter approval list by status |
| `getPendingCount()` | Get count of pending approvals |

#### `reports.page.ts` - ReportsPage

Handles report generation, viewing, and export.

**Methods:**

| Method | Description |
|---|---|
| `goto()` | Navigate to `/pricing/reports` |
| `generateReport(type, startDate, endDate)` | Generate a pricing report |
| `getRowCount()` | Get number of rows in report table |
| `isChartDisplayed()` | Check if chart visualization is shown |
| `exportReport()` | Export report to file |

#### `index.ts` - Barrel Export

Re-exports all page objects from a single entry point for convenience:

```typescript
export { BasePage } from './base.page';
export { PricingModulePage } from './pricing-module.page';
// ... all other page objects
```

---

### 5.2 `src/fixtures/` - Custom Playwright Fixtures

#### `pricing-fixtures.ts`

This file extends Playwright's base `test` object with custom fixtures. It exports a custom `test` function and `expect` that all test files use instead of the default Playwright imports.

**Fixtures provided:**

| Fixture Name | Type | Description |
|---|---|---|
| `pricingPage` | `PricingModulePage` | Main pricing dashboard page object |
| `costPlusPage` | `CostPlusPage` | Cost-plus pricing page object |
| `tieredPricingPage` | `TieredPricingPage` | Tiered pricing page object |
| `contractPricingPage` | `ContractPricingPage` | Contract pricing page object |
| `approvalWorkflowPage` | `ApprovalWorkflowPage` | Approval workflow page object |
| `reportsPage` | `ReportsPage` | Reports page object |

**Usage in tests:**

```typescript
// Import custom test/expect instead of @playwright/test
import { test, expect } from '../../src/fixtures/pricing-fixtures';

test('my test', async ({ pricingPage, costPlusPage }) => {
  // Page objects are automatically initialized
  await pricingPage.goto();
});
```

---

### 5.3 `src/types/` - TypeScript Type Definitions

#### `pricing.types.ts`

Contains comprehensive TypeScript interfaces and types that mirror the Pricing BRD data model (Section 7). This ensures type safety across all test data and utility functions.

**Core Entity Interfaces:**

| Interface | Fields | BRD Section |
|---|---|---|
| `Product` | sku, name, family, uom, dimensions, shelfLife, lifecycleStage, productType, isRegulated, complianceMetadata | Product Master |
| `Customer` | customerId, name, segment, region, channel, contractIds, rebateProgramIds | Customer Master |
| `Cost` | sku, standardCost, landedCost, indexBasedCost, currency, lastUpdated | Cost Data |
| `PriceBook` | priceBookId, region, channel, currency, effectiveFrom/To | Price Book |
| `PriceItem` | priceItemId, sku, priceBookId, listPrice, tieredPrices, contractPrice | Price Items |
| `TierPrice` | tierName, minQuantity, maxQuantity, unitPrice | Volume Tiers |
| `PriceAdjustment` | adjustmentId, type, value, isPercentage, isCombinable, effectiveFrom/To | Adjustments |
| `Contract` | contractId, customerId, protectionWindowDays, escalatorPercentage, items | Contracts |
| `ContractItem` | sku, contractPrice, currency | Contract Line Items |
| `RebateProgram` | programId, name, eligibilityCriteria, accrualRate, settlementMethod | Rebates |
| `ShelfLifePolicy` | policyId, productFamily, thresholds | Perishable Policies |
| `MarkdownThreshold` | minRemainingPercent, maxRemainingPercent, markdownPercent | Markdown Rules |
| `RegulatoryLimit` | sku, market, priceCap, priceFloor | Regulatory Limits |
| `FreightZone` | zoneId, zoneName, baseCost, dimWeightFactor | Freight Zones |
| `FxRate` | fromCurrency, toCurrency, rate, date, source | FX Rates |
| `BomComponent` | componentId, name, price, isOptional, isDefault | BOM Components |
| `SupersessionMap` | oldPartNumber, newPartNumber, effectiveDate | MRO Supersession |
| `QuoteRequest` | quoteId, customerId, items, requestedDiscount, rationale | Deal Requests |
| `AuditLogEntry` | entryId, entityType, action, oldValue, newValue, changedBy, timestamp | Audit Trail |
| `PriceCalculationResult` | sku, listPrice, netPrice, margin, marginPercent, currency, warnings | Calculation Output |
| `PricingOrder` | orderId, customerId, channel, region, currency, incoterm, items | Order Input |
| `ApprovalRequest` | requestId, type, status, requester, approver, rationale | Approvals |

**Type Aliases:**

| Type | Values |
|---|---|
| `ProductType` | commodity, perishable, regulated, configurable, oversized, mro_spare, standard |
| `LifecycleStage` | launch, growth, maturity, decline, clearance |
| `CustomerSegment` | enterprise, mid-market, small-business, retail |
| `Channel` | distributor, direct, ecommerce, b2b, retail |
| `AdjustmentType` | discount, surcharge, promotion, override, rebate, markdown, clearance |
| `Incoterm` | FOB, CIF, DDP, EXW, FCA, DAP |
| `UserRole` | sales_rep, sales_manager, pricing_admin, finance, cfo |
| `ApprovalStatus` | pending, approved, rejected, escalated |

---

### 5.4 `src/data/` - Centralized Test Data

#### `test-data.ts`

All test data is centralized in this single file, organized by functional category. This avoids scattered hardcoded values across test files and makes maintenance easy.

**Data categories exported:**

| Export | Type | Records | Description |
|---|---|---|---|
| `products` | `Record<string, Product>` | 8 | Standard, commodity, perishable, regulated, configurable, oversized, MRO, launch, decline products |
| `customers` | `Record<string, Customer>` | 4 | Enterprise, mid-market, small-business, retail customers |
| `costs` | `Record<string, Cost>` | 7 | Cost records for each product type |
| `tierPrices` | `Record<string, TierPrice[]>` | 2 | Tier structures for standard and commodity products |
| `adjustments` | `Record<string, PriceAdjustment>` | 5 | Volume discount, promo, fuel surcharge, deal override, clearance markdown |
| `contracts` | `Record<string, Contract>` | 2 | Active and expired contracts |
| `rebatePrograms` | `Record<string, RebateProgram>` | 2 | Standard and premium rebate programs |
| `shelfLifePolicies` | `Record<string, ShelfLifePolicy>` | 1 | Lubricants shelf-life markdown thresholds |
| `regulatoryLimits` | `Record<string, RegulatoryLimit>` | 1 | Medical tubing price cap/floor |
| `freightZones` | `Record<string, FreightZone>` | 2 | Domestic and international freight zones |
| `fxRates` | `Record<string, FxRate>` | 3 | USD to EUR, GBP, JPY exchange rates |
| `bomComponents` | `Record<string, BomComponent[]>` | 1 | Hydraulic pump BOM with optional components |
| `supersessionMaps` | `SupersessionMap[]` | 2 | MRO part number supersession mappings |
| `priceBooks` | `Record<string, PriceBook>` | 3 | US distributor, EU direct, APAC ecommerce price books |
| `quoteRequests` | `Record<string, QuoteRequest>` | 2 | Standard and aggressive deal requests |
| `invalidData` | `object` | 15 | Negative costs, zero quantities, SQL injection, XSS, max integers, etc. |

---

### 5.5 `src/utils/` - Utility Classes

#### `price-calculator.ts` - PriceCalculator

A static utility class that mirrors the business logic defined in the Pricing BRD. Used in tests to calculate expected values for assertions.

**Methods:**

| Method | Formula | BRD Section |
|---|---|---|
| `costPlusPrice(cost, markup%, adders)` | `cost * (1 + markup/100) + adders` | Cost-Plus Pricing |
| `tieredPrice(quantity, tiers[])` | Lookup unit price by quantity range | Volume-Based Pricing |
| `applyAdjustments(basePrice, adjustments[])` | Waterfall: discount -> promo -> surcharge -> override -> rebate -> markdown -> clearance | Price Adjustment Ordering |
| `marginPercent(price, cost)` | `(price - cost) / price * 100` | Margin Guardrails |
| `meetsMarginGuardrail(price, cost, min%)` | `marginPercent >= minMargin` | Margin Guardrails |
| `convertCurrency(amount, fxRate)` | `amount * rate` | Multi-Currency/FX |
| `perishableMarkdown(listPrice, shelfLife, thresholds[])` | Threshold-based markdown by remaining % | Perishables Markdown |
| `dimensionalWeight(dims, dimFactor)` | `(L * W * H) / dimFactor` | Oversized/Bulky Items |
| `freightCost(dims, dimFactor, rate)` | `max(actualWeight, dimWeight) * rate` | Freight & Incoterm |
| `bomRollup(components[], selectedOptionalIds[])` | Sum of required + selected optional component prices | Configurable Assemblies |
| `rebateAccrual(salesVolume, accrualRate%)` | `salesVolume * (rate/100)` | Rebate Programs |
| `validateRegulatoryLimits(price, cap?, floor?)` | Check price against regulatory limits | Regulated Goods |
| `contractEscalation(basePrice, escalator%, years)` | `basePrice * (1 + escalator/100)^years` | Contract Pricing |
| `calculateFullPrice(sku, cost, listPrice, adjustments[], currency)` | Full waterfall calculation returning result object | End-to-End Calculation |

#### `test-helpers.ts` - TestHelpers

A static utility class with common test interaction patterns.

**Methods:**

| Method | Description |
|---|---|
| `waitForElement(page, selector, timeout)` | Wait for element visibility and return locator |
| `fillAndVerify(page, selector, value)` | Fill field and assert the value was set |
| `selectAndVerify(page, selector, value)` | Select dropdown option and verify |
| `clickAndWait(page, selector, waitForUrl?)` | Click element, optionally wait for URL navigation |
| `verifyNotification(page, message, timeout)` | Assert a toast/notification message appears |
| `verifyTableCell(page, tableSelector, row, col, expected)` | Assert table cell content by row/column index |
| `verifyValidationError(page, fieldSelector, errorMessage)` | Assert validation error for a field |
| `assertApproxEqual(actual, expected, tolerance)` | Compare numbers with floating-point tolerance |
| `formatCurrency(amount, currency)` | Format number as locale-aware currency string |
| `generateTestId(prefix)` | Generate unique test identifier with timestamp |
| `takeScreenshot(page, name)` | Take full-page screenshot with descriptive name |
| `waitForApiResponse(page, urlPattern)` | Wait for API response and return status + body |
| `retry(action, maxAttempts, delayMs)` | Retry an async action with configurable attempts |
| `isValidISODate(dateStr)` | Validate ISO 8601 date format |

#### `logger.ts` - Winston Logger

Centralized structured logging for the framework.

**Configuration:**
- **Level**: Configurable via `LOG_LEVEL` environment variable (default: `info`)
- **Format**: `[YYYY-MM-DD HH:mm:ss] [LEVEL] message {metadata}`
- **Console transport**: Colorized output for developer readability
- **File transport**: Logs to `reports/test-execution.log` (max 5MB, rotates up to 5 files)

**Usage in code:**

```typescript
import logger from '../utils/logger';

logger.info('Navigated to pricing page');
logger.warn('Stale FX rate detected');
logger.error('Price calculation failed', { sku: 'SKU-1001', error: 'Division by zero' });
```

#### `extent-report-generator.ts` - Custom Extent Report

Since Extent Reports don't have native Playwright/JavaScript support, this file provides a custom implementation that transforms Playwright JSON results into a styled HTML report.

**How it works:**
1. Playwright generates `reports/extent/test-results.json` via the JSON reporter
2. This script reads the JSON, flattens all test suites, and computes statistics
3. Generates a professional HTML report with:
   - Header with run timestamp and duration
   - Dashboard cards (Total, Passed, Failed, Skipped, Pass Rate)
   - Visual progress bar
   - Filter buttons (All / Passed / Failed / Skipped)
   - Detailed test results table with error details
   - Color-coded status badges

**Run it:** `npm run report:extent`

---

## 6. Tests Directory (`tests/`)

Each subdirectory under `tests/` corresponds to a functional area from the Pricing BRD. Every test file follows the same consistent structure.

### 6.1 Test File Pattern

```typescript
import { test, expect } from '../../src/fixtures/pricing-fixtures';
import { PriceCalculator } from '../../src/utils/price-calculator';
import { products, costs } from '../../src/data/test-data';

test.describe('Category Name @tag', () => {
  // --- Positive Tests ---
  test('TC-XX-001: Verify valid scenario', async ({ pricingPage, page }) => {
    await test.step('Step 1: Navigate and set up', async () => {
      await pricingPage.goto();
      // ... actions
    });

    await test.step('Step 2: Verify expected result', async () => {
      // ... assertions using expect()
    });
  });

  // --- Negative Tests ---
  test('TC-XX-00X: Verify rejection of invalid input', async ({ pricingPage, page }) => {
    // ... negative scenario
  });

  // --- Edge Case Tests ---
  test('TC-XX-00X: Verify boundary condition', async ({ pricingPage, page }) => {
    // ... edge case scenario
  });
});
```

### 6.2 All 27 Test Categories

| # | Directory | Tag | Tests | BRD Area |
|---|---|---|---|---|
| 1 | `cost-plus-pricing/` | `@cost-plus` | 6 | Cost-Plus Pricing Model (Cost + Markup% + Adders) |
| 2 | `tiered-volume-pricing/` | `@tiered` | 5 | Volume-Based Pricing Tiers |
| 3 | `segment-channel-pricing/` | `@channel` | 8 | Customer Segment and Sales Channel Pricing |
| 4 | `lifecycle-pricing/` | `@lifecycle` | 6 | Product Lifecycle Stage Pricing (Launch to Clearance) |
| 5 | `price-adjustment-ordering/` | `@adjustments` | 5 | Waterfall Adjustment Sequencing |
| 6 | `margin-guardrails/` | `@margin` | 5 | Minimum Margin Enforcement and Alerts |
| 7 | `multi-currency-fx/` | `@fx` | 6 | Multi-Currency Conversion and FX Rate Handling |
| 8 | `commodity-pricing/` | `@commodity` | 5 | Index-Based Commodity Pricing |
| 9 | `perishables-markdown/` | `@perishables` | 6 | Shelf-Life Based Markdown for Perishables |
| 10 | `regulated-goods/` | `@regulated` | 5 | Regulatory Price Cap/Floor Enforcement |
| 11 | `configurable-assemblies/` | `@configurable` | 4 | BOM-Based Configurable Product Pricing |
| 12 | `oversized-bulky-items/` | `@oversized` | 4 | Dimensional Weight and Freight Surcharges |
| 13 | `mro-spare-parts/` | `@mro` | 4 | MRO/Spare Parts with Supersession and Criticality |
| 14 | `contract-pricing/` | `@contracts` | 6 | Contract Pricing with Escalators and Protection Windows |
| 15 | `rebate-programs/` | `@rebates` | 4 | Rebate Accrual, Settlement, and Floor Protection |
| 16 | `npi-pricing-workflow/` | `@npi` | 4 | New Product Introduction Pricing Approval |
| 17 | `price-change-workflow/` | `@price-change` | 5 | Price Change Submission and Approval Workflow |
| 18 | `deal-pricing-override/` | `@deals` | 4 | Deal Desk Override and Approval |
| 19 | `business-rules/` | `@rules` | 6 | Business Rule Validation (required fields, constraints) |
| 20 | `freight-incoterm-pricing/` | `@freight` | 5 | Freight Cost Calculation and Incoterm-Based Pricing |
| 21 | `data-quality/` | `@data-quality` | 5 | Data Quality Checks (orphan SKUs, duplicate detection) |
| 22 | `audit-compliance/` | `@audit` | 5 | Audit Trail and Compliance Logging |
| 23 | `integrations/` | `@integrations` | 5 | ERP/CRM/CPQ Integration Verification |
| 24 | `non-functional/` | `@nfr` | 6 | Performance, Security, and Scalability |
| 25 | `reporting-analytics/` | `@reporting` | 5 | Report Generation and Analytics Dashboard |
| 26 | `migration-cutover/` | `@migration` | 4 | Data Migration and Cutover Verification |
| 27 | `edge-cases/` | `@edge` | 8 | Cross-Cutting Boundary and Corner Cases |

### 6.3 Running Tests by Tag

You can also run tests by their tag using Playwright's grep feature:

```bash
# Run all cost-plus tests
npx playwright test --grep @cost-plus

# Run all contract-related tests
npx playwright test --grep @contracts

# Run all negative tests (if tagged)
npx playwright test --grep "Reject|Negative|Invalid"
```

---

## 7. Reports Directory (`reports/`)

This directory is **git-ignored** and created at runtime when tests are executed.

### 7.1 HTML Report (`reports/html/`)

Playwright's built-in HTML reporter. Provides an interactive test results viewer.

- **Generated by**: Playwright automatically during test execution
- **View**: `npx playwright show-report reports/html`
- **Features**: Test tree navigation, failure details, screenshots, traces, video playback

### 7.2 Allure Report (`reports/allure-results/` and `reports/allure-report/`)

Allure is an enterprise-grade test reporting framework.

- **Raw results**: Written to `reports/allure-results/` during test execution by `allure-playwright`
- **Generated report**: Created in `reports/allure-report/` by running `npm run report:allure:generate`
- **View**: `npm run report:allure:open` or `npm run report:allure` (generate + open)
- **Features**: Dashboard with graphs, test timelines, categories, suites, retries, history trends, `test.step()` visualization

### 7.3 Extent Report (`reports/extent/`)

Custom HTML report styled to resemble Extent Reports.

- **Input**: `reports/extent/test-results.json` (generated by Playwright's JSON reporter)
- **Output**: `reports/extent/extent-report.html` (generated by `npm run report:extent`)
- **Features**: Dashboard cards, progress bar, filterable test table, color-coded status badges, error details

### 7.4 Screenshots (`reports/screenshots/`)

Failure screenshots are automatically saved here when tests fail (configured via `screenshot: 'only-on-failure'` in `playwright.config.ts`).

### 7.5 Log File (`reports/test-execution.log`)

Winston structured log file. Contains timestamped entries for navigation events, field interactions, API responses, and errors.

---

## 8. CI/CD Pipeline (`.github/`)

### `.github/workflows/playwright.yml`

GitHub Actions workflow that runs on push and pull request to `main`/`master` branches.

**Pipeline steps:**

1. **Checkout** code
2. **Setup Node.js** 20
3. **Install dependencies** (`npm ci`)
4. **Install Playwright browsers** (`npx playwright install --with-deps`)
5. **Run lint** (`npm run lint`)
6. **Run typecheck** (`npm run typecheck`)
7. **Upload HTML report** as artifact (retained 30 days)
8. **Upload Allure results** as artifact (retained 30 days)

> Note: The workflow currently runs lint and typecheck only. To add test execution, add a step: `npx playwright test` before the report upload steps.

---

## 9. How to Run Tests

### Prerequisites

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps
```

### Running Tests

```bash
# Run all tests (all browsers)
npm run test

# Run all tests with visible browser
npm run test:headed

# Run in debug mode (step through with Inspector)
npm run test:debug

# Open Playwright UI mode (interactive)
npm run test:ui

# Run specific category
npm run test:cost-plus
npm run test:contract
npm run test:fx

# Run on a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Run with custom base URL
BASE_URL=https://staging.example.com npm run test
```

---

## 10. How to Generate Reports

### HTML Report (built-in)

```bash
# Reports are generated automatically when tests run
npm run test

# View the HTML report
npx playwright show-report reports/html
```

### Allure Report

```bash
# Step 1: Run tests (generates allure-results)
npm run test

# Step 2: Generate and open Allure report
npm run report:allure

# Or separately:
npm run report:allure:generate  # Generate HTML from results
npm run report:allure:open      # Open in browser
```

### Extent Report

```bash
# Step 1: Run tests (generates JSON results)
npm run test

# Step 2: Generate Extent HTML report
npm run report:extent

# Step 3: Open reports/extent/extent-report.html in browser
```

---

## 11. Adding New Tests

### Step 1: Create test directory

```bash
mkdir tests/my-new-category
```

### Step 2: Create test file

Create `tests/my-new-category/my-new-category.spec.ts`:

```typescript
import { test, expect } from '../../src/fixtures/pricing-fixtures';
import { PriceCalculator } from '../../src/utils/price-calculator';
import { products } from '../../src/data/test-data';

test.describe('My New Category @my-tag', () => {
  test('TC-XX-001: Verify positive scenario', async ({ pricingPage, page }) => {
    await test.step('Navigate to the page', async () => {
      await pricingPage.goto();
    });

    await test.step('Verify expected behavior', async () => {
      // assertions
    });
  });
});
```

### Step 3: Add npm script (optional)

Add to `package.json` scripts:

```json
"test:my-category": "npx playwright test tests/my-new-category/"
```

### Step 4: Run lint to verify

```bash
npm run lint
npm run typecheck
```

---

## 12. Adding New Page Objects

### Step 1: Create page file

Create `src/pages/my-new.page.ts`:

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class MyNewPage extends BasePage {
  readonly someElement: Locator;

  constructor(page: Page) {
    super(page);
    this.someElement = page.locator('[data-testid="some-element"]');
  }

  async goto(): Promise<void> {
    await this.navigateTo('/my-page');
  }

  async isLoaded(): Promise<boolean> {
    return this.someElement.isVisible();
  }

  async doSomething(): Promise<void> {
    await this.click(this.someElement);
  }
}
```

### Step 2: Add to barrel export

Update `src/pages/index.ts`:

```typescript
export { MyNewPage } from './my-new.page';
```

### Step 3: Add to fixtures

Update `src/fixtures/pricing-fixtures.ts`:

```typescript
import { MyNewPage } from '../pages/my-new.page';

type PricingFixtures = {
  // ... existing fixtures
  myNewPage: MyNewPage;
};

export const test = base.extend<PricingFixtures>({
  // ... existing fixtures
  myNewPage: async ({ page }, use) => {
    await use(new MyNewPage(page));
  },
});
```

### Step 4: Use in tests

```typescript
test('my test', async ({ myNewPage }) => {
  await myNewPage.goto();
  await myNewPage.doSomething();
});
```

---

## 13. Code Quality & Linting

### Run Checks

```bash
# Lint (must pass with 0 errors AND 0 warnings)
npm run lint

# Auto-fix fixable lint issues
npm run lint:fix

# Format code with Prettier
npm run format

# TypeScript type checking
npm run typecheck
```

### Common Lint Rules to Follow

1. **No unused variables**: Remove or prefix with `_` if intentionally unused
2. **No `any` type**: Use proper TypeScript types from `pricing.types.ts`
3. **No `.only()` in tests**: Will fail in CI
4. **No conditional expects**: Don't wrap `expect()` inside `if` statements
5. **Use `toBeHidden()`** instead of `expect(await el.isVisible()).toBe(false)`
6. **Use locator methods**: Prefer `page.locator('body').textContent()` over `page.textContent('body')`
7. **No `networkidle`**: Use `domcontentloaded` or `load` instead
8. **Every test needs assertions**: Tests without `expect()` will trigger a warning

---

## 14. Test Data Management

### Principles

1. **Single source of truth**: All test data lives in `src/data/test-data.ts`
2. **Typed data**: Every record uses TypeScript interfaces from `pricing.types.ts`
3. **Organized by category**: Products, customers, costs, tiers, etc.
4. **Invalid data included**: The `invalidData` export contains negative values, SQL injection, XSS, boundary values for negative testing

### Updating Test Data

To update test data for your environment:

1. Open `src/data/test-data.ts`
2. Modify the relevant export (e.g., `products`, `customers`)
3. Ensure the data matches the TypeScript interfaces
4. Run `npm run typecheck` to verify

### Adding New Test Data Categories

1. Define the interface in `src/types/pricing.types.ts`
2. Add the exported data in `src/data/test-data.ts`
3. Import in your test files

---

## 15. Troubleshooting

### Common Issues

| Issue | Solution |
|---|---|
| `Cannot find module '@playwright/test'` | Run `npm install` |
| `Browser not found` | Run `npx playwright install --with-deps` |
| Tests timeout immediately | Check `baseURL` in `playwright.config.ts` matches your app URL |
| Allure report empty | Ensure `reports/allure-results/` has data; run tests first |
| Extent report error | Ensure `reports/extent/test-results.json` exists; run tests first |
| Lint error: unused variable | Remove the import/variable or prefix with `_` |
| TypeScript error | Run `npm run typecheck` and check `tsconfig.json` |

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `BASE_URL` | `http://localhost:3000` | Application base URL |
| `API_BASE_URL` | `http://localhost:3000/api` | API base URL |
| `CI` | (not set) | Set automatically in CI; enables retries and single worker |
| `LOG_LEVEL` | `info` | Winston log level (debug, info, warn, error) |

---

*This playbook is part of the Pricing BRD Automation Framework. For questions or contributions, please refer to the PR and repository documentation.*
