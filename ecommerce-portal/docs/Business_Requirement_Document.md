# Business Requirement Document (BRD)

## ShopHub - Ecommerce Portal

| **Document Information** | |
|---|---|
| **Project Name** | ShopHub Ecommerce Portal |
| **Version** | 1.0 |
| **Date** | February 26, 2026 |
| **Application Type** | Full-Stack Web Application |
| **Technology Stack** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **Repository** | Cognition-Partner-Workshops/uc-Quality-Engineering-and-Assurance |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Business Objectives](#2-business-objectives)
3. [Scope](#3-scope)
4. [Stakeholders](#4-stakeholders)
5. [Functional Requirements](#5-functional-requirements)
   - 5.1 [User Authentication Module](#51-user-authentication-module)
   - 5.2 [Product Catalog Module](#52-product-catalog-module)
   - 5.3 [Shopping Cart Module](#53-shopping-cart-module)
   - 5.4 [Checkout & Order Module](#54-checkout--order-module)
   - 5.5 [Admin Testing Dashboard Module](#55-admin-testing-dashboard-module)
   - 5.6 [Multi-Agent Testing System](#56-multi-agent-testing-system)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Data Models & Schema](#7-data-models--schema)
8. [API Specifications](#8-api-specifications)
9. [User Interface Requirements](#9-user-interface-requirements)
10. [User Flows](#10-user-flows)
11. [Business Rules](#11-business-rules)
12. [Integration Points](#12-integration-points)
13. [Testing Requirements](#13-testing-requirements)
14. [Assumptions & Constraints](#14-assumptions--constraints)
15. [Glossary](#15-glossary)

---

## 1. Executive Summary

ShopHub is a modern, full-stack ecommerce web application built on Next.js 15 with React 19. The application serves a dual purpose:

1. **Customer-Facing Storefront**: A complete online shopping experience allowing users to browse products, manage a shopping cart, and complete purchases through a checkout flow with shipping and payment information.

2. **Admin Quality Engineering Dashboard**: A multi-agent testing control center that provides tools for semantic code analysis (TF-IDF based), failure diagnosis, automated test execution tracking, test case generation from user stories, and Jira integration for test management.

The portal targets both end consumers seeking an intuitive ecommerce experience and quality engineering teams needing comprehensive testing and code analysis tooling.

---

## 2. Business Objectives

| **ID** | **Objective** | **Success Metric** |
|---|---|---|
| BO-01 | Provide a seamless online shopping experience for customers | Users can complete a purchase within 5 steps (browse, select, cart, checkout, confirm) |
| BO-02 | Enable product discovery through search, filtering, and sorting | Users can locate products using text search, category filters, and multiple sort options |
| BO-03 | Support user registration and authentication | Users can create accounts and sign in securely |
| BO-04 | Deliver a multi-agent testing dashboard for quality engineering | QE teams can run, monitor, and analyze E2E tests from a centralized dashboard |
| BO-05 | Enable intelligent code analysis using TF-IDF based search | Developers can semantically search the codebase using natural language queries |
| BO-06 | Automate failure diagnosis for test errors | QE teams receive root cause analysis and actionable fix suggestions for test failures |
| BO-07 | Generate test cases from user stories | QE teams can auto-generate prioritized test cases from acceptance criteria |
| BO-08 | Integrate with Jira for test case management | Generated test cases can be pushed directly to Jira project boards |

---

## 3. Scope

### 3.1 In Scope

| **Area** | **Description** |
|---|---|
| Product Catalog | Display, search, filter, and sort 12 products across 6 categories |
| Shopping Cart | Client-side cart with add, remove, quantity update, and clear functionality |
| Checkout | Multi-step checkout with shipping address and payment information collection |
| User Authentication | Registration with validation and login with credential verification |
| Admin Dashboard | Testing statistics, agent status monitoring, and test run history |
| Agent 1 | Semantic Code Analysis using TF-IDF RAG engine |
| Agent 2 | Intelligent Failure Diagnosis with error pattern matching |
| Agent 3 | E2E Test Runner (Playwright) - orchestration and result tracking |
| Agent 4 | Test Case Generator with Jira push integration |
| Lint History | Compilation error tracking and common mistake analysis |
| E2E Testing | Playwright-based end-to-end test suites |

### 3.2 Out of Scope

| **Area** | **Rationale** |
|---|---|
| Payment Processing | No real payment gateway integration; checkout is simulated |
| Persistent Database | Data stored in-memory (Map stores); no database connectivity |
| User Session Management | No JWT/session token persistence; login is stateless |
| Inventory Management | No real-time stock deduction on purchase |
| Order Tracking | No post-purchase order tracking or shipment updates |
| Email Notifications | No transactional email system |
| Multi-currency / Internationalization | USD only, English only |
| Mobile Native App | Web-only application |

---

## 4. Stakeholders

| **Role** | **Responsibilities** |
|---|---|
| End Customers | Browse products, manage cart, complete checkout |
| Quality Engineers | Use the admin dashboard to run tests, analyze failures, and generate test cases |
| Developers | Use the code analysis agent for semantic codebase search |
| Product Owners | Define user stories for test case generation |
| Project Managers | Monitor test pass rates and lint history for code quality |

---

## 5. Functional Requirements

### 5.1 User Authentication Module

#### FR-AUTH-001: User Registration

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to create a new account by providing their full name, email address, and password |
| **Input Fields** | Full Name (text, required), Email (email, required), Password (password, required, min 6 chars), Confirm Password (password, required, min 6 chars) |
| **Validation Rules** | All fields are required; Password must be at least 6 characters; Password and Confirm Password must match; Email must not already be registered |
| **Success Behavior** | User is redirected to the Login page upon successful registration |
| **Error Handling** | Display inline error messages for validation failures (passwords don't match, email already registered, missing fields) |
| **API Endpoint** | `POST /api/auth/register` |
| **Response Codes** | 201 (success), 400 (validation error), 409 (email conflict) |

#### FR-AUTH-002: User Login

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to sign in using their registered email and password |
| **Input Fields** | Email (email, required), Password (password, required) |
| **Validation Rules** | Both fields required; Credentials must match a registered user |
| **Success Behavior** | User is redirected to the Home page upon successful login |
| **Error Handling** | Display error message for invalid credentials or server errors |
| **API Endpoint** | `POST /api/auth/login` |
| **Response Codes** | 200 (success), 400 (missing fields), 401 (invalid credentials) |
| **Pre-seeded User** | `demo@shophub.com` / `password123` (Demo User) |

#### FR-AUTH-003: Navigation Between Auth Pages

| **Attribute** | **Detail** |
|---|---|
| **Description** | Login page provides a link to Registration and vice versa |
| **Login Page Link** | "Don't have an account? Register" links to `/register` |
| **Register Page Link** | "Already have an account? Sign In" links to `/login` |

---

### 5.2 Product Catalog Module

#### FR-PROD-001: Product Data Model

| **Attribute** | **Type** | **Description** |
|---|---|---|
| id | string | Unique product identifier |
| name | string | Product display name |
| description | string | Detailed product description |
| price | number | Product price in USD |
| image | string | Product image URL (via picsum.photos) |
| category | string | Product category classification |
| rating | number | Product rating (out of 5) |
| stock | number | Available inventory count |

#### FR-PROD-002: Product Catalog

| **Attribute** | **Detail** |
|---|---|
| **Description** | The system shall display a catalog of 12 products across 6 categories |
| **Categories** | Electronics (4 products), Clothing (2 products), Kitchen (2 products), Furniture (2 products), Sports (1 product), Accessories (1 product) |
| **Price Range** | $24.99 (Stainless Steel Water Bottle) to $349.99 (Ergonomic Office Chair) |
| **Display Format** | Responsive grid: 1 column (mobile), 2 columns (tablet), 3-4 columns (desktop) |

**Full Product Inventory:**

| **ID** | **Product** | **Category** | **Price** | **Rating** | **Stock** |
|---|---|---|---|---|---|
| 1 | Wireless Bluetooth Headphones | Electronics | $79.99 | 4.5 | 150 |
| 2 | Organic Cotton T-Shirt | Clothing | $29.99 | 4.2 | 300 |
| 3 | Stainless Steel Water Bottle | Kitchen | $24.99 | 4.7 | 200 |
| 4 | Smart Fitness Watch | Electronics | $199.99 | 4.6 | 80 |
| 5 | Ergonomic Office Chair | Furniture | $349.99 | 4.4 | 45 |
| 6 | Portable Bluetooth Speaker | Electronics | $49.99 | 4.3 | 120 |
| 7 | Running Shoes Pro | Clothing | $129.99 | 4.8 | 90 |
| 8 | Mechanical Keyboard | Electronics | $89.99 | 4.5 | 110 |
| 9 | Yoga Mat Premium | Sports | $39.99 | 4.6 | 170 |
| 10 | Coffee Maker Deluxe | Kitchen | $159.99 | 4.4 | 60 |
| 11 | Laptop Backpack | Accessories | $59.99 | 4.3 | 140 |
| 12 | LED Desk Lamp | Furniture | $34.99 | 4.5 | 190 |

#### FR-PROD-003: Product Search

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to search products by name or description using a text input field |
| **Search Behavior** | Case-insensitive substring matching against both product name and description |
| **Real-time** | Results update as the user types (client-side filtering) |
| **Empty Results** | Display "No products found matching your criteria" message |

#### FR-PROD-004: Category Filtering

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to filter products by category using a dropdown selector |
| **Filter Options** | All (default), Electronics, Clothing, Kitchen, Furniture, Sports, Accessories |
| **Behavior** | Selecting a category immediately filters the displayed products |
| **Combination** | Category filter works in conjunction with search and sort |

#### FR-PROD-005: Product Sorting

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to sort the product listing using a dropdown selector |
| **Sort Options** | Sort by Name (default, A-Z), Price: Low to High, Price: High to Low, Highest Rated |
| **Behavior** | Sorting applies after search and category filtering |

#### FR-PROD-006: Product Count Display

| **Attribute** | **Detail** |
|---|---|
| **Description** | The system shall display the count of products matching the current filter/search criteria |
| **Format** | "N product(s) found" with proper singular/plural handling |

#### FR-PROD-007: Product Detail Page

| **Attribute** | **Detail** |
|---|---|
| **Description** | Each product shall have a dedicated detail page accessible via `/products/{id}` |
| **Displayed Information** | Category label, Product name, Star rating (visual 5-star display), Price, Description, Stock status (In Stock/Out of Stock with count), Add to Cart button |
| **Navigation** | Back to Products link at the top |
| **Not Found** | Display "Product Not Found" with link back to products for invalid IDs |
| **Stock Status** | Green badge for in-stock items showing count; Red badge for out-of-stock |

#### FR-PROD-008: Featured Products (Home Page)

| **Attribute** | **Detail** |
|---|---|
| **Description** | The home page shall display the first 4 products as featured items |
| **Layout** | 4-column grid on desktop, 2-column on tablet, single column on mobile |
| **Information** | Product image, name, and price |
| **Interaction** | Each featured product links to its detail page |

#### FR-PROD-009: Products API

| **Attribute** | **Detail** |
|---|---|
| **Endpoint** | `GET /api/products` |
| **Query Parameters** | `category` (filter by category), `search` (text search), `sort` (price-low, price-high, rating) |
| **Response** | JSON object with `products` array and `total` count |

#### FR-PROD-010: Single Product API

| **Attribute** | **Detail** |
|---|---|
| **Endpoint** | `GET /api/products/{id}` |
| **Success Response** | 200 with product JSON object |
| **Error Response** | 404 with `{ error: "Product not found" }` |

---

### 5.3 Shopping Cart Module

#### FR-CART-001: Cart Context (State Management)

| **Attribute** | **Detail** |
|---|---|
| **Description** | The shopping cart shall be managed via React Context API, providing global state across the application |
| **State** | Array of CartItem objects (product + quantity) |
| **Provider** | CartProvider wrapping the entire application layout |
| **Hook** | `useCart()` custom hook for consuming cart state and actions |

#### FR-CART-002: Add to Cart

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to add products to the cart from the Product Card component and the Product Detail page |
| **Behavior** | If product already exists in cart, increment quantity by 1; Otherwise, add product with quantity 1 |
| **Disabled State** | Add to Cart button is disabled when product stock is 0 |
| **Locations** | Product listing page (ProductCard component), Product detail page |

#### FR-CART-003: Remove from Cart

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to remove individual items from the cart |
| **Trigger** | "Remove" button on each cart item row |
| **Behavior** | Completely removes the item from the cart regardless of quantity |

#### FR-CART-004: Update Quantity

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to increase or decrease item quantities in the cart |
| **Controls** | Minus (-) and Plus (+) buttons flanking a quantity display |
| **Minimum Quantity** | When quantity reaches 0, the item is automatically removed from the cart |
| **No Maximum Limit** | No upper bound validation against stock (client-side) |

#### FR-CART-005: Clear Cart

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to clear all items from the cart at once |
| **Trigger** | "Clear Cart" button below the cart items list |
| **Behavior** | Removes all items, returning to the empty cart state |

#### FR-CART-006: Cart Summary (Order Summary)

| **Attribute** | **Detail** |
|---|---|
| **Description** | The cart page shall display an order summary with pricing breakdown |
| **Subtotal** | Sum of (product price x quantity) for all items |
| **Shipping** | Free for orders over $50; $9.99 otherwise |
| **Tax** | 8% of subtotal |
| **Total** | Subtotal + Shipping + Tax |
| **Proceed to Checkout** | Link button navigating to `/checkout` |

#### FR-CART-007: Empty Cart State

| **Attribute** | **Detail** |
|---|---|
| **Description** | When the cart is empty, display a dedicated empty state with shopping cart icon, message, and CTA |
| **Message** | "Your Cart is Empty" with "Looks like you haven't added any items yet." |
| **CTA** | "Start Shopping" button linking to `/products` |

#### FR-CART-008: Cart Badge (Header)

| **Attribute** | **Detail** |
|---|---|
| **Description** | The header shall display a cart icon with a badge showing the total number of items |
| **Badge** | Circular red badge with white text showing total item count |
| **Visibility** | Badge only appears when totalItems > 0 |

#### FR-CART-009: Cart API (Server-Side)

| **Attribute** | **Detail** |
|---|---|
| **GET Endpoint** | `GET /api/cart` - Retrieve cart items for a user (identified via `x-user-id` header) |
| **POST Endpoint** | `POST /api/cart` - Add item to cart (body: `{ productId, quantity }`) |
| **DELETE Endpoint** | `DELETE /api/cart` - Remove item from cart (body: `{ productId }`) |
| **Storage** | In-memory Map store keyed by user ID |
| **Default User** | Falls back to "anonymous" if no `x-user-id` header provided |

---

### 5.4 Checkout & Order Module

#### FR-CHK-001: Checkout Page

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to complete a purchase by filling out shipping and payment forms |
| **Access** | Via "Proceed to Checkout" from cart page |
| **Prerequisites** | Cart must have at least one item |
| **Empty Cart Redirect** | If cart is empty, display message with link to products |

#### FR-CHK-002: Shipping Address Form

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall provide a complete shipping address |
| **Fields** | Full Name (text, required), Email (email, required), Address (text, required), City (text, required), State (text, required), ZIP Code (text, required), Country (text, required) |
| **Validation** | HTML5 required attribute validation on all fields |

#### FR-CHK-003: Payment Information Form

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall provide payment card details |
| **Fields** | Card Number (text, required, placeholder: "1234 5678 9012 3456"), Expiry Date (text, required, placeholder: "MM/YY"), CVV (text, required, placeholder: "123") |
| **Note** | No real payment processing; data is collected but not transmitted to any payment gateway |

#### FR-CHK-004: Checkout Order Summary

| **Attribute** | **Detail** |
|---|---|
| **Description** | The checkout page shall display a detailed order summary alongside the forms |
| **Item Details** | Product name, quantity, and line total for each item |
| **Pricing** | Subtotal, Shipping (Free if > $50, else $9.99), Tax (8%), Grand Total |

#### FR-CHK-005: Order Submission

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to submit their order by clicking "Place Order" |
| **Processing** | Simulated 1.5-second processing delay |
| **Button States** | "Place Order" (default), "Processing..." (during submission, disabled) |
| **On Success** | Cart is cleared; Order success confirmation is displayed |

#### FR-CHK-006: Order Confirmation

| **Attribute** | **Detail** |
|---|---|
| **Description** | After successful order placement, a confirmation screen is displayed |
| **Content** | Green checkmark icon, "Order Placed Successfully!" heading, "Thank you for your purchase. You will receive a confirmation email shortly." message |
| **CTA** | "Continue Shopping" button redirecting to `/products` |

#### FR-CHK-007: Orders API

| **Attribute** | **Detail** |
|---|---|
| **GET Endpoint** | `GET /api/orders` - Retrieve all orders |
| **POST Endpoint** | `POST /api/orders` - Create new order |
| **Order ID Format** | `ORD-{timestamp}` |
| **Order Statuses** | pending, processing, shipped, delivered |
| **Default Status** | pending |
| **Storage** | In-memory array |

---

### 5.5 Admin Testing Dashboard Module

#### FR-ADMIN-001: Dashboard Overview

| **Attribute** | **Detail** |
|---|---|
| **Description** | The admin dashboard shall provide an at-a-glance overview of testing metrics and agent statuses |
| **Statistics Cards** | Total Tests, Passed (green), Failed (red), Pass Rate (percentage) |
| **Default Values** | Total: 24, Passed: 18, Failed: 4, Running: 2 |
| **Agent Status Panel** | Lists all 4 agents with name, active/idle status indicator, and last run time |
| **Quick Actions** | Grid of 4 action cards linking to Code Analysis, Failure Diagnosis, Test Generator, and Test Runs |
| **Recent Test Results** | Table showing test name, agent, status (passed/failed badge), duration, and time |

#### FR-ADMIN-002: Run All Tests

| **Attribute** | **Detail** |
|---|---|
| **Description** | Admin users shall be able to trigger a full test suite execution |
| **Trigger** | "Run All Tests" button |
| **Behavior** | Simulated: Adds 5 to running count, after 3 seconds adds 4 passed + 1 failed |
| **Button States** | "Run All Tests" (default), "Running Tests..." (during execution, disabled) |

#### FR-ADMIN-003: Agent Status Auto-Refresh

| **Attribute** | **Detail** |
|---|---|
| **Description** | Active agent "last run" timestamps shall auto-refresh periodically |
| **Interval** | Every 30 seconds |
| **Scope** | Only agents with "active" status get updated |

#### FR-ADMIN-004: Admin Navigation Sidebar

| **Attribute** | **Detail** |
|---|---|
| **Description** | The admin section shall have a persistent left sidebar navigation |
| **Menu Items** | Dashboard, Agents Overview, Agent 1: Code Analysis, Agent 2: Failure Diagnosis, Agent 4: Test Generation, Test Runs, Lint History |
| **Active State** | Current page highlighted with primary color background |
| **Style** | Dark sidebar (gray-900) with icon + label for each nav item |

#### FR-ADMIN-005: Test Run History Page

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to view a history of all E2E test executions |
| **Statistics** | Total Runs, Passed, Failed, Pass Rate |
| **Filters** | All, Passed, Failed, Running |
| **Test Run Table** | ID, Test Name, Status (badge), Duration |
| **Detail Panel** | Click a test run to view: ID, Name, Status, Agent, Duration, Details |
| **Sample Data** | 10 pre-populated test runs (8 passed, 2 failed) |

#### FR-ADMIN-006: Lint Error History Page

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to view lint errors across compilation history |
| **Statistics** | Total Issues, Errors (red), Warnings (yellow) |
| **Filters** | All, Error, Warning |
| **Error Details** | File path:line:column, message, rule, severity badge |
| **Common Mistakes** | Rule name, occurrence count, description, progress bar |
| **Sample Data** | 8 lint errors, 5 common mistake patterns |

---

### 5.6 Multi-Agent Testing System

#### FR-AGENT-001: Agents Overview Page

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall view a summary of all 4 testing agents with their capabilities and status |
| **Agent Cards** | Colored cards with agent name, description, status badge (active/idle), and capability tags |
| **Interaction** | Each card links to its respective agent page |

#### FR-AGENT-002: Agent 1 - Semantic Code Analysis

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to perform TF-IDF based semantic search across the codebase |
| **Input** | Search query (required textarea), Source code for section analysis (optional textarea) |
| **Processing** | TF-IDF indexing across 10 sample code documents, Term frequency and inverse document frequency scoring |
| **Output** | Ranked list of relevant files with relevance scores and matched terms; If source code provided: identified relevant code sections with line numbers |
| **API Endpoint** | `POST /api/agents/code-analysis` |

#### FR-AGENT-003: Agent 2 - Intelligent Failure Diagnosis

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to diagnose test failures by pasting error logs for automated analysis |
| **Input** | Test Name (optional text input), Error Log/Stack Trace (required textarea) |
| **Sample Errors** | 3 pre-loaded sample errors: TypeError, Timeout, Import Error |
| **Error Pattern Matching** | Recognizes: TypeError, ReferenceError, SyntaxError, Timeout, Null access, Import issues |
| **Output** | Severity level (high/medium), Root cause diagnosis, Actionable suggestions list, Related source files with relevance scores |
| **API Endpoint** | `POST /api/agents/failure-diagnosis` |

#### FR-AGENT-004: Agent 3 - E2E Test Runner

| **Attribute** | **Detail** |
|---|---|
| **Description** | Orchestrates Playwright E2E test execution (represented through the Test Runs page) |
| **Capabilities** | Playwright integration, Parallel execution, Screenshot capture, Report generation |
| **Status** | Idle (no direct UI page; results viewable in Test Runs) |

#### FR-AGENT-005: Agent 4 - Test Case Generator

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to generate comprehensive test cases from user stories |
| **Input** | Title (required text), Description (required textarea), Acceptance Criteria (optional, one per line) |
| **Sample User Story** | Pre-loadable sample about adding products to shopping cart |
| **Generation Logic** | Happy path test case (always generated); One test case per acceptance criterion; Additional test cases based on keywords: form/input (empty fields + invalid data), cart/product/shop (boundary conditions), login/auth/register (security validation) |
| **Priority Assignment** | Happy path: high; First criterion: high; Remaining criteria: medium; Additional cases: high (security/validation), medium (edge cases) |
| **Output** | List of generated test cases with: title, priority badge, numbered steps, expected result |
| **API Endpoint** | `POST /api/agents/test-generation` |

#### FR-AGENT-006: Jira Push Integration

| **Attribute** | **Detail** |
|---|---|
| **Description** | Users shall be able to push generated test cases to a Jira project |
| **Input** | Project Key (text, default: "ECOM"), Generated test cases from Agent 4 |
| **Output** | Simulated Jira issue keys (`{PROJECT}-1000`, `{PROJECT}-1001`, etc.), Issue summary, priority, and status ("To Do") |
| **Labels** | automated-test, e2e, story-{userStoryId} |
| **API Endpoint** | `POST /api/agents/jira-push` |
| **Note** | Simulated integration - does not connect to a real Jira instance |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| **ID** | **Requirement** | **Target** |
|---|---|---|
| NFR-PERF-001 | Page Load Time | Home page and product listings shall render within 2 seconds |
| NFR-PERF-002 | Client-Side Filtering | Product search, category filter, and sort operations shall execute instantly (< 100ms) as they operate on pre-loaded client-side data |
| NFR-PERF-003 | Cart Operations | Add, remove, and update cart operations shall reflect instantly in the UI |
| NFR-PERF-004 | Agent API Response | Code analysis and failure diagnosis API calls shall return within 3 seconds |

### 6.2 Usability

| **ID** | **Requirement** |
|---|---|
| NFR-USE-001 | Responsive Design: Application shall be fully responsive across mobile, tablet, and desktop viewports |
| NFR-USE-002 | Consistent Navigation: Header with logo, nav links, cart badge, and auth links on every page |
| NFR-USE-003 | Visual Feedback: Loading states for async operations (login, register, checkout, agent analyses) |
| NFR-USE-004 | Error Messaging: Clear, user-friendly error messages for all validation and server errors |
| NFR-USE-005 | Empty States: Meaningful empty state displays for empty cart and no search results |
| NFR-USE-006 | Data Test IDs: All interactive elements shall have `data-testid` attributes for automated testing |

### 6.3 Accessibility

| **ID** | **Requirement** |
|---|---|
| NFR-ACC-001 | Semantic HTML: Use of appropriate HTML5 semantic elements (header, main, footer, nav, form) |
| NFR-ACC-002 | Image Alt Text: All product images shall have descriptive alt attributes |
| NFR-ACC-003 | Form Labels: All form inputs shall have associated label elements |
| NFR-ACC-004 | Color Contrast: Text shall maintain WCAG AA compliant contrast ratios |
| NFR-ACC-005 | Keyboard Navigation: All interactive elements shall be keyboard accessible |

### 6.4 Security

| **ID** | **Requirement** |
|---|---|
| NFR-SEC-001 | Password Minimum Length: Passwords must be at least 6 characters |
| NFR-SEC-002 | Password Storage: Passwords stored in-memory (for demo; production would require hashing) |
| NFR-SEC-003 | Input Validation: Server-side validation for all API endpoints |
| NFR-SEC-004 | Error Information: Error responses shall not expose internal implementation details |

### 6.5 Maintainability

| **ID** | **Requirement** |
|---|---|
| NFR-MNT-001 | TypeScript: Entire codebase written in TypeScript with strict type definitions |
| NFR-MNT-002 | Component Architecture: Modular React component structure with separation of concerns |
| NFR-MNT-003 | Centralized Types: All interfaces defined in `src/lib/types.ts` |
| NFR-MNT-004 | Centralized Data: Product catalog defined in `src/lib/products-data.ts` |
| NFR-MNT-005 | ESLint Configuration: Linting enforced via Next.js ESLint config |

### 6.6 Technology Standards

| **ID** | **Requirement** |
|---|---|
| NFR-TECH-001 | Framework: Next.js 15 with App Router |
| NFR-TECH-002 | UI Library: React 19 with Server and Client Components |
| NFR-TECH-003 | Language: TypeScript 5.7+ |
| NFR-TECH-004 | Styling: Tailwind CSS 3.4 with custom primary color theme |
| NFR-TECH-005 | Testing: Playwright for E2E testing |
| NFR-TECH-006 | Build Tool: Next.js built-in bundler |

---

## 7. Data Models & Schema

### 7.1 Product

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  stock: number;
}
```

### 7.2 CartItem

```typescript
interface CartItem {
  product: Product;
  quantity: number;
}
```

### 7.3 Order

```typescript
interface Order {
  id: string;                    // Format: "ORD-{timestamp}"
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: string;             // ISO 8601 datetime
  shippingAddress: ShippingAddress;
}
```

### 7.4 ShippingAddress

```typescript
interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
```

### 7.5 User

```typescript
interface User {
  id: string;
  email: string;
  name: string;
}
```

### 7.6 TestRun

```typescript
interface TestRun {
  id: string;                    // Format: "TR-{nnn}"
  name: string;
  status: "passed" | "failed" | "running" | "pending";
  duration: number;              // In seconds
  timestamp: string;             // ISO 8601 datetime
  agent: string;
  details: string;
}
```

### 7.7 GeneratedTestCase

```typescript
interface GeneratedTestCase {
  id: string;                    // Format: "TC-{timestamp}-{index}"
  title: string;
  steps: string[];
  expectedResult: string;
  priority: "high" | "medium" | "low";
  userStoryId: string;
}
```

### 7.8 LintError

```typescript
interface LintError {
  file: string;
  line: number;
  column: number;
  message: string;
  rule: string;
  severity: "error" | "warning";
  timestamp: string;
}
```

### 7.9 TF-IDF Document

```typescript
interface TfIdfDocument {
  id: string;
  content: string;
  filePath: string;
  type: "source" | "test" | "config";
}
```

---

## 8. API Specifications

### 8.1 Authentication APIs

| **Method** | **Endpoint** | **Request Body** | **Success Response** | **Error Responses** |
|---|---|---|---|---|
| POST | `/api/auth/register` | `{ name, email, password }` | 201: `{ message, user: { name, email } }` | 400: Missing fields / Short password; 409: Email exists |
| POST | `/api/auth/login` | `{ email, password }` | 200: `{ message, user: { name, email } }` | 400: Missing fields; 401: Invalid credentials |

### 8.2 Product APIs

| **Method** | **Endpoint** | **Parameters** | **Response** |
|---|---|---|---|
| GET | `/api/products` | Query: `category`, `search`, `sort` | 200: `{ products: Product[], total: number }` |
| GET | `/api/products/{id}` | Path: `id` | 200: `Product` / 404: `{ error }` |

### 8.3 Cart APIs

| **Method** | **Endpoint** | **Headers** | **Request Body** | **Response** |
|---|---|---|---|---|
| GET | `/api/cart` | `x-user-id` | - | 200: `{ items, total }` |
| POST | `/api/cart` | `x-user-id` | `{ productId, quantity }` | 200: `{ message, cart }` |
| DELETE | `/api/cart` | `x-user-id` | `{ productId }` | 200: `{ message, cart }` |

### 8.4 Order APIs

| **Method** | **Endpoint** | **Request Body** | **Response** |
|---|---|---|---|
| GET | `/api/orders` | - | 200: `{ orders: Order[] }` |
| POST | `/api/orders` | `{ items, total, shippingAddress }` | 201: `{ message, order }` |

### 8.5 Agent APIs

| **Method** | **Endpoint** | **Request Body** | **Response** |
|---|---|---|---|
| POST | `/api/agents/code-analysis` | `{ query, sourceCode? }` | 200: `{ agent, query, results[], codeAnalysis?, totalDocumentsIndexed, timestamp }` |
| POST | `/api/agents/failure-diagnosis` | `{ errorLog, testName? }` | 200: `{ agent, testName, errorLog, diagnosis, suggestions[], relatedFiles[], severity, timestamp }` |
| POST | `/api/agents/test-generation` | `{ title, description, acceptanceCriteria? }` | 200: `{ agent, userStory, testCases[], totalGenerated, timestamp }` |
| POST | `/api/agents/jira-push` | `{ testCases[], projectKey?, jiraConfig? }` | 201: `{ agent, projectKey, pushedIssues[], totalPushed, jiraBaseUrl, timestamp, message }` |

---

## 9. User Interface Requirements

### 9.1 Global Layout

| **Component** | **Description** |
|---|---|
| **Header** | Sticky top navigation bar with: ShopHub logo (links to home), Navigation links (Home, Products, Admin Dashboard), Cart icon with badge, Login and Register buttons |
| **Main Content** | Flexible content area between header and footer |
| **Footer** | 4-column footer: Brand description, Quick Links (Products, Cart, Admin), Support (Help Center, Returns, Contact Us), Legal (Privacy Policy, Terms of Service). Copyright line at bottom. |

### 9.2 Page Inventory

| **Route** | **Page** | **Type** | **Description** |
|---|---|---|---|
| `/` | Home | Server Component | Hero banner, value propositions, featured products |
| `/products` | Product Listing | Client Component | Searchable, filterable, sortable product grid |
| `/products/{id}` | Product Detail | Client Component | Individual product view with add to cart |
| `/cart` | Shopping Cart | Client Component | Cart items with quantity controls and order summary |
| `/checkout` | Checkout | Client Component | Shipping + payment forms with order summary |
| `/login` | Sign In | Client Component | Email/password login form |
| `/register` | Create Account | Client Component | Registration form with validation |
| `/admin` | Admin Dashboard | Client Component | Testing metrics, agent status, recent results |
| `/admin/agents` | Agents Overview | Client Component | All 4 agent cards with capabilities |
| `/admin/agents/agent-1` | Code Analysis | Client Component | TF-IDF semantic search interface |
| `/admin/agents/agent-2` | Failure Diagnosis | Client Component | Error log analysis interface |
| `/admin/agents/agent-4` | Test Generator | Client Component | User story to test case generator |
| `/admin/test-runs` | Test Runs | Client Component | Test execution history with detail panel |
| `/admin/lint-history` | Lint History | Client Component | Lint error tracking and common mistakes |

### 9.3 Component Inventory

| **Component** | **Location** | **Props** | **Description** |
|---|---|---|---|
| Header | `src/components/Header.tsx` | None (uses CartContext) | Global navigation header with cart badge |
| Footer | `src/components/Footer.tsx` | None | Global footer with links and copyright |
| ProductCard | `src/components/ProductCard.tsx` | `{ product: Product }` | Product grid card with image, details, and add to cart |
| CartItemRow | `src/components/CartItemRow.tsx` | `{ item: CartItem }` | Cart item with image, details, quantity controls, and remove |
| CartProvider | `src/context/CartContext.tsx` | `{ children }` | React Context provider for global cart state |

### 9.4 Design System

| **Aspect** | **Specification** |
|---|---|
| **Primary Color** | Custom `primary` palette (configured in Tailwind) |
| **Background** | `bg-gray-50` for page body |
| **Cards** | White background, rounded-xl, shadow-sm, border border-gray-200 |
| **Buttons (Primary)** | `bg-primary-600`, white text, rounded-lg, hover: `bg-primary-700` |
| **Buttons (Danger)** | Red text for destructive actions (remove, clear cart) |
| **Form Inputs** | Border gray-300, rounded-lg, focus ring primary-500 |
| **Badges** | Rounded-full, color-coded (green: success, red: failure, yellow: warning) |
| **Typography** | Default system fonts, bold headings, gray-500 for secondary text |

---

## 10. User Flows

### 10.1 Product Purchase Flow

```
Home Page
  |-- Click "Shop Now" or "View All Products"
  |
Products Page
  |-- Search / Filter / Sort products
  |-- Click product card or "Add to Cart"
  |
Product Detail Page (optional)
  |-- View full details
  |-- Click "Add to Cart"
  |
Cart Page
  |-- Adjust quantities (+/-)
  |-- Review order summary
  |-- Click "Proceed to Checkout"
  |
Checkout Page
  |-- Fill shipping address
  |-- Fill payment information
  |-- Click "Place Order"
  |
Order Confirmation
  |-- View success message
  |-- Click "Continue Shopping" -> Products Page
```

### 10.2 User Registration & Login Flow

```
Header -> Click "Register"
  |
Register Page
  |-- Fill name, email, password, confirm password
  |-- Click "Create Account"
  |-- On success -> Login Page
  |
Login Page
  |-- Fill email, password
  |-- Click "Sign In"
  |-- On success -> Home Page
```

### 10.3 Admin Testing Workflow

```
Header -> Click "Admin Dashboard"
  |
Admin Dashboard
  |-- View statistics overview
  |-- Click "Run All Tests" -> Simulated execution
  |-- Click Quick Action card
  |
Agent Pages
  |-- Agent 1: Enter query -> Run Analysis -> View results
  |-- Agent 2: Paste error log -> Run Diagnosis -> View report
  |-- Agent 4: Enter user story -> Generate Tests -> Push to Jira
  |
Test Runs Page
  |-- Filter by status
  |-- Click test run -> View details
  |
Lint History Page
  |-- Filter by severity
  |-- Review common mistakes
```

---

## 11. Business Rules

### 11.1 Pricing Rules

| **Rule ID** | **Rule** | **Details** |
|---|---|---|
| BR-PRICE-001 | Shipping Fee | Free for orders with subtotal > $50.00; $9.99 otherwise |
| BR-PRICE-002 | Tax Rate | 8% of subtotal |
| BR-PRICE-003 | Total Calculation | Total = Subtotal + Shipping + Tax |
| BR-PRICE-004 | Currency | All prices in USD with 2 decimal places |

### 11.2 Cart Rules

| **Rule ID** | **Rule** | **Details** |
|---|---|---|
| BR-CART-001 | Duplicate Items | Adding an existing product increments quantity by 1 |
| BR-CART-002 | Zero Quantity | Setting quantity to 0 or below removes the item |
| BR-CART-003 | Out of Stock | "Add to Cart" button disabled for products with stock = 0 |
| BR-CART-004 | Cart Persistence | Cart state exists only in client memory (React state); lost on page refresh |

### 11.3 Authentication Rules

| **Rule ID** | **Rule** | **Details** |
|---|---|---|
| BR-AUTH-001 | Password Validation | Minimum 6 characters |
| BR-AUTH-002 | Password Match | Password and Confirm Password must match on registration |
| BR-AUTH-003 | Unique Email | Cannot register with an already-registered email |
| BR-AUTH-004 | Demo Account | Pre-seeded account: demo@shophub.com / password123 |

### 11.4 Test Generation Rules

| **Rule ID** | **Rule** | **Details** |
|---|---|---|
| BR-TEST-001 | Happy Path | Always generated as first test case with priority "high" |
| BR-TEST-002 | Criteria Tests | One test case per acceptance criterion |
| BR-TEST-003 | Context-Aware | Additional tests generated for form/input, cart/product, and auth/login scenarios |
| BR-TEST-004 | Priority | First criterion: high; subsequent: medium |

---

## 12. Integration Points

| **Integration** | **Type** | **Status** | **Details** |
|---|---|---|---|
| Jira | Test case push | Simulated | Generates mock Jira issue keys; no actual Jira API call |
| Picsum Photos | Product images | Active | External image service for placeholder product photos |
| Playwright | E2E Testing | Active | Comprehensive E2E test suite with 8 spec files |
| ESLint | Code Quality | Active | Next.js ESLint configuration for code linting |

---

## 13. Testing Requirements

### 13.1 E2E Test Suite (Playwright)

| **Spec File** | **Coverage Area** |
|---|---|
| `tests/e2e/home.spec.ts` | Home page rendering, hero section, featured products, navigation |
| `tests/e2e/products.spec.ts` | Product listing, search, category filter, sorting |
| `tests/e2e/product-detail.spec.ts` | Product detail page, product info, stock status, add to cart |
| `tests/e2e/cart.spec.ts` | Cart functionality, add/remove items, quantity update, order summary |
| `tests/e2e/checkout.spec.ts` | Checkout flow, form fields, order placement, confirmation |
| `tests/e2e/auth.spec.ts` | Login, registration, validation, error handling |
| `tests/e2e/api.spec.ts` | API endpoint testing for products, cart, orders, auth |
| `tests/e2e/admin-dashboard.spec.ts` | Admin dashboard, agents, test runs, lint history |

### 13.2 Test Execution

| **Attribute** | **Detail** |
|---|---|
| **Framework** | Playwright ^1.49.0 |
| **Commands** | `npm run test` (headless), `npm run test:ui` (interactive UI) |
| **Configuration** | `playwright.config.ts` |

---

## 14. Assumptions & Constraints

### 14.1 Assumptions

| **ID** | **Assumption** |
|---|---|
| A-001 | Users have a modern web browser supporting ES2020+ features |
| A-002 | The application operates as a demonstration/prototype; not intended for production ecommerce |
| A-003 | In-memory data stores are acceptable (data resets on server restart) |
| A-004 | All 12 products are pre-defined and cannot be dynamically added/edited by users |
| A-005 | No real payment processing is required |
| A-006 | The TF-IDF engine operates on pre-defined sample documents, not live codebase indexing |
| A-007 | Jira integration is simulated and does not require actual Jira credentials |

### 14.2 Constraints

| **ID** | **Constraint** |
|---|---|
| C-001 | No persistent database; all data stored in-memory |
| C-002 | No user session management; login status not persisted |
| C-003 | No real payment gateway integration |
| C-004 | Cart state lost on page refresh (client-side only, no localStorage) |
| C-005 | Single language support (English only) |
| C-006 | Single currency support (USD only) |
| C-007 | Fixed product catalog (no CRUD operations for products) |

---

## 15. Glossary

| **Term** | **Definition** |
|---|---|
| **BRD** | Business Requirement Document |
| **E2E** | End-to-End (testing) |
| **TF-IDF** | Term Frequency - Inverse Document Frequency; a statistical measure for text relevance |
| **RAG** | Retrieval-Augmented Generation; a pattern combining information retrieval with content generation |
| **Playwright** | An end-to-end testing framework for web applications |
| **Jira** | Atlassian's project management and issue tracking tool |
| **SPA** | Single Page Application |
| **SSR** | Server-Side Rendering |
| **App Router** | Next.js routing system using file-system based routing in the `app/` directory |
| **CartContext** | React Context providing global shopping cart state management |
| **Agent** | An automated software component performing a specific testing or analysis task |

---

*Document generated by analysis of the ShopHub Ecommerce Portal source code in the `uc-Quality-Engineering-and-Assurance` repository.*
