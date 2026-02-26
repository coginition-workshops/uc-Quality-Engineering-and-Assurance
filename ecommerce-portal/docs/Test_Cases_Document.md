# Detailed Test Cases Document

## ShopHub - Ecommerce Portal

| **Document Information** | |
|---|---|
| **Project Name** | ShopHub Ecommerce Portal |
| **Version** | 1.0 |
| **Date** | February 26, 2026 |
| **Reference** | Business Requirement Document v1.0 |
| **Test Types** | Positive, Negative, Edge Case |

---

## Table of Contents

1. [User Authentication Module](#1-user-authentication-module)
   - 1.1 [User Registration](#11-user-registration)
   - 1.2 [User Login](#12-user-login)
   - 1.3 [Auth Navigation](#13-auth-navigation)
2. [Product Catalog Module](#2-product-catalog-module)
   - 2.1 [Home Page & Featured Products](#21-home-page--featured-products)
   - 2.2 [Product Listing Page](#22-product-listing-page)
   - 2.3 [Product Search](#23-product-search)
   - 2.4 [Category Filtering](#24-category-filtering)
   - 2.5 [Product Sorting](#25-product-sorting)
   - 2.6 [Product Detail Page](#26-product-detail-page)
   - 2.7 [Products API](#27-products-api)
3. [Shopping Cart Module](#3-shopping-cart-module)
   - 3.1 [Add to Cart](#31-add-to-cart)
   - 3.2 [Cart Page Display](#32-cart-page-display)
   - 3.3 [Update Quantity](#33-update-quantity)
   - 3.4 [Remove from Cart](#34-remove-from-cart)
   - 3.5 [Clear Cart](#35-clear-cart)
   - 3.6 [Cart Summary & Pricing](#36-cart-summary--pricing)
   - 3.7 [Cart Badge (Header)](#37-cart-badge-header)
   - 3.8 [Cart API](#38-cart-api)
4. [Checkout & Order Module](#4-checkout--order-module)
   - 4.1 [Checkout Page Access](#41-checkout-page-access)
   - 4.2 [Shipping Address Form](#42-shipping-address-form)
   - 4.3 [Payment Information Form](#43-payment-information-form)
   - 4.4 [Order Submission](#44-order-submission)
   - 4.5 [Order Confirmation](#45-order-confirmation)
   - 4.6 [Orders API](#46-orders-api)
5. [Admin Testing Dashboard Module](#5-admin-testing-dashboard-module)
   - 5.1 [Dashboard Overview](#51-dashboard-overview)
   - 5.2 [Run All Tests](#52-run-all-tests)
   - 5.3 [Test Run History](#53-test-run-history)
   - 5.4 [Lint Error History](#54-lint-error-history)
6. [Multi-Agent Testing System](#6-multi-agent-testing-system)
   - 6.1 [Agents Overview](#61-agents-overview)
   - 6.2 [Agent 1: Semantic Code Analysis](#62-agent-1-semantic-code-analysis)
   - 6.3 [Agent 2: Failure Diagnosis](#63-agent-2-failure-diagnosis)
   - 6.4 [Agent 4: Test Case Generator](#64-agent-4-test-case-generator)
   - 6.5 [Jira Push Integration](#65-jira-push-integration)
7. [Navigation & Layout](#7-navigation--layout)
8. [Responsive Design](#8-responsive-design)

---

## 1. User Authentication Module

### 1.1 User Registration

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-REG-P001 | Register with valid credentials | 1. Navigate to `/register`<br>2. Enter Full Name<br>3. Enter Email<br>4. Enter Password (6+ chars)<br>5. Enter matching Confirm Password<br>6. Click "Create Account" | User is redirected to `/login` page. Success response 201 returned by API. | Name: `John Doe`, Email: `john@example.com`, Password: `Secure@123`, Confirm: `Secure@123` |
| TC-REG-P002 | Register with minimum password length | 1. Navigate to `/register`<br>2. Fill all fields with password exactly 6 characters<br>3. Click "Create Account" | Registration succeeds. User redirected to `/login`. | Name: `Jane Smith`, Email: `jane@example.com`, Password: `Pass12`, Confirm: `Pass12` |
| TC-REG-P003 | Register page displays all required fields | 1. Navigate to `/register` | Page displays: heading "Create Account", fields for Full Name, Email, Password, Confirm Password, and "Create Account" button. | N/A |
| TC-REG-P004 | Register page shows link to login | 1. Navigate to `/register`<br>2. Observe below the form | Text "Already have an account? Sign In" with clickable link to `/login` is displayed. | N/A |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-REG-N001 | Register with empty Full Name | 1. Navigate to `/register`<br>2. Leave Full Name empty<br>3. Fill Email, Password, Confirm Password<br>4. Click "Create Account" | HTML5 required validation prevents submission. Error displayed. | Name: ` `, Email: `test@mail.com`, Password: `Test1234`, Confirm: `Test1234` |
| TC-REG-N002 | Register with empty Email | 1. Navigate to `/register`<br>2. Fill Name, Password, Confirm Password<br>3. Leave Email empty<br>4. Click "Create Account" | HTML5 required validation prevents submission. | Name: `Test User`, Email: ` `, Password: `Test1234`, Confirm: `Test1234` |
| TC-REG-N003 | Register with empty Password | 1. Navigate to `/register`<br>2. Fill Name, Email, Confirm Password<br>3. Leave Password empty<br>4. Click "Create Account" | HTML5 required validation prevents submission. | Name: `Test User`, Email: `test@mail.com`, Password: ` `, Confirm: `Test1234` |
| TC-REG-N004 | Register with password less than 6 characters | 1. Navigate to `/register`<br>2. Fill all fields with password < 6 chars<br>3. Click "Create Account" | API returns 400 error: "Password must be at least 6 characters". Error message displayed on screen. | Name: `Test User`, Email: `short@mail.com`, Password: `Ab1`, Confirm: `Ab1` |
| TC-REG-N005 | Register with mismatched passwords | 1. Navigate to `/register`<br>2. Enter different values in Password and Confirm Password<br>3. Click "Create Account" | Client-side validation displays error: "Passwords do not match". API is not called. | Name: `Test User`, Email: `mismatch@mail.com`, Password: `Password1`, Confirm: `Password2` |
| TC-REG-N006 | Register with already registered email | 1. Register a user with email `demo@shophub.com`<br>2. Navigate to `/register` again<br>3. Attempt to register with same email<br>4. Click "Create Account" | API returns 409 error: "Email already registered". Error message displayed. | Name: `Demo User`, Email: `demo@shophub.com`, Password: `NewPass123`, Confirm: `NewPass123` |
| TC-REG-N007 | Register with invalid email format | 1. Navigate to `/register`<br>2. Enter invalid email format<br>3. Fill other fields<br>4. Click "Create Account" | HTML5 email validation prevents submission. | Name: `Test User`, Email: `notanemail`, Password: `Test1234`, Confirm: `Test1234` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-REG-E001 | Register with exactly 6 character password | 1. Navigate to `/register`<br>2. Enter password of exactly 6 characters<br>3. Match Confirm Password<br>4. Click "Create Account" | Registration succeeds (boundary condition met). | Name: `Edge User`, Email: `edge1@mail.com`, Password: `123456`, Confirm: `123456` |
| TC-REG-E002 | Register with very long name | 1. Navigate to `/register`<br>2. Enter a name with 200+ characters<br>3. Fill other fields<br>4. Click "Create Account" | Registration should succeed; system should handle long names. | Name: `A` repeated 200 times, Email: `long@mail.com`, Password: `LongName1`, Confirm: `LongName1` |
| TC-REG-E003 | Register with special characters in name | 1. Navigate to `/register`<br>2. Enter name with special characters<br>3. Fill other fields<br>4. Click "Create Account" | Registration should succeed; special characters accepted. | Name: `O'Brien-Smith Jr.`, Email: `special@mail.com`, Password: `Spec@123`, Confirm: `Spec@123` |
| TC-REG-E004 | Register with email containing subdomains | 1. Navigate to `/register`<br>2. Enter email with subdomain<br>3. Fill other fields<br>4. Click "Create Account" | Registration succeeds. | Name: `Sub User`, Email: `user@sub.domain.com`, Password: `SubDom1`, Confirm: `SubDom1` |
| TC-REG-E005 | Double-click "Create Account" button | 1. Fill valid registration form<br>2. Rapidly double-click "Create Account" | Button becomes disabled with "Creating Account..." text after first click. Only one API call is made. No duplicate registration. | Name: `Double Click`, Email: `double@mail.com`, Password: `Double1`, Confirm: `Double1` |
| TC-REG-E006 | Register with password exactly 5 characters | 1. Navigate to `/register`<br>2. Enter password of exactly 5 characters<br>3. Click "Create Account" | HTML5 minLength validation or API 400 error prevents registration. | Name: `Short Pass`, Email: `short5@mail.com`, Password: `12345`, Confirm: `12345` |

---

### 1.2 User Login

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-LOGIN-P001 | Login with pre-seeded demo credentials | 1. Navigate to `/login`<br>2. Enter demo email<br>3. Enter demo password<br>4. Click "Sign In" | User is redirected to Home page (`/`). API returns 200 with user object. | Email: `demo@shophub.com`, Password: `password123` |
| TC-LOGIN-P002 | Login with newly registered credentials | 1. Register a new user via `/register`<br>2. Navigate to `/login`<br>3. Enter registered email and password<br>4. Click "Sign In" | User is redirected to Home page. | Email: `newuser@test.com`, Password: `NewUser1` |
| TC-LOGIN-P003 | Login page displays all required elements | 1. Navigate to `/login` | Page shows: heading "Sign In", Email field, Password field, "Sign In" button, and link to Register page. | N/A |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-LOGIN-N001 | Login with empty email | 1. Navigate to `/login`<br>2. Leave Email empty<br>3. Enter Password<br>4. Click "Sign In" | HTML5 required validation prevents submission. | Email: ` `, Password: `password123` |
| TC-LOGIN-N002 | Login with empty password | 1. Navigate to `/login`<br>2. Enter Email<br>3. Leave Password empty<br>4. Click "Sign In" | HTML5 required validation prevents submission. | Email: `demo@shophub.com`, Password: ` ` |
| TC-LOGIN-N003 | Login with wrong password | 1. Navigate to `/login`<br>2. Enter valid email with incorrect password<br>3. Click "Sign In" | Error message displayed: "Invalid email or password". API returns 401. | Email: `demo@shophub.com`, Password: `wrongpassword` |
| TC-LOGIN-N004 | Login with unregistered email | 1. Navigate to `/login`<br>2. Enter an email that is not registered<br>3. Enter any password<br>4. Click "Sign In" | Error message displayed: "Invalid email or password". API returns 401. | Email: `unknown@test.com`, Password: `anypassword` |
| TC-LOGIN-N005 | Login with invalid email format | 1. Navigate to `/login`<br>2. Enter invalid email format<br>3. Enter Password<br>4. Click "Sign In" | HTML5 email validation prevents submission. | Email: `not-an-email`, Password: `password123` |
| TC-LOGIN-N006 | Login with both fields empty | 1. Navigate to `/login`<br>2. Leave both Email and Password empty<br>3. Click "Sign In" | HTML5 required validation prevents submission for Email field. | Email: ` `, Password: ` ` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-LOGIN-E001 | Login with email in different case | 1. Navigate to `/login`<br>2. Enter demo email in uppercase<br>3. Enter correct password<br>4. Click "Sign In" | Login fails (401) since email lookup in Map is case-sensitive. | Email: `DEMO@SHOPHUB.COM`, Password: `password123` |
| TC-LOGIN-E002 | Login with leading/trailing spaces in email | 1. Navigate to `/login`<br>2. Enter email with spaces<br>3. Enter correct password<br>4. Click "Sign In" | Login likely fails since no trimming is applied. | Email: ` demo@shophub.com `, Password: `password123` |
| TC-LOGIN-E003 | Double-click "Sign In" button | 1. Fill valid login form<br>2. Rapidly double-click "Sign In" | Button becomes disabled with "Signing in..." text. Only one API call is made. | Email: `demo@shophub.com`, Password: `password123` |
| TC-LOGIN-E004 | Server error during login | 1. Navigate to `/login`<br>2. Simulate server error (e.g., malformed request)<br>3. Observe behavior | Error message displayed: "An error occurred. Please try again." | N/A |

---

### 1.3 Auth Navigation

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-NAV-P001 | Navigate from Login to Register | 1. Navigate to `/login`<br>2. Click "Register" link | User is navigated to `/register` page. "Create Account" heading visible. | N/A |
| TC-NAV-P002 | Navigate from Register to Login | 1. Navigate to `/register`<br>2. Click "Sign In" link | User is navigated to `/login` page. "Sign In" heading visible. | N/A |
| TC-NAV-P003 | Navigate to Login from Header | 1. On any page, click "Login" in header | User is navigated to `/login`. | N/A |
| TC-NAV-P004 | Navigate to Register from Header | 1. On any page, click "Register" button in header | User is navigated to `/register`. | N/A |

---

## 2. Product Catalog Module

### 2.1 Home Page & Featured Products

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-HOME-P001 | Home page loads with hero section | 1. Navigate to `/` | Hero section displays "Welcome to ShopHub" title, description text, and "Shop Now" button. | N/A |
| TC-HOME-P002 | Home page displays value propositions | 1. Navigate to `/` | Three value propositions displayed: "Free Shipping" (on orders over $50), "Easy Returns" (30-day), "Secure Payment" (100% secure). | N/A |
| TC-HOME-P003 | Featured products section displays 4 products | 1. Navigate to `/` | "Featured Products" section shows exactly 4 products: Wireless Bluetooth Headphones ($79.99), Organic Cotton T-Shirt ($29.99), Stainless Steel Water Bottle ($24.99), Smart Fitness Watch ($199.99). | N/A |
| TC-HOME-P004 | Featured product links to detail page | 1. Navigate to `/`<br>2. Click on first featured product | User is navigated to `/products/1` (Wireless Bluetooth Headphones detail page). | N/A |
| TC-HOME-P005 | "Shop Now" button navigates to products | 1. Navigate to `/`<br>2. Click "Shop Now" in hero | User is navigated to `/products`. | N/A |
| TC-HOME-P006 | "View All Products" button works | 1. Navigate to `/`<br>2. Scroll to featured products<br>3. Click "View All Products" | User is navigated to `/products`. | N/A |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-HOME-E001 | Featured products display correct prices | 1. Navigate to `/`<br>2. Verify each featured product price | Prices display with 2 decimal places: $79.99, $29.99, $24.99, $199.99. | N/A |

---

### 2.2 Product Listing Page

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PLIST-P001 | Product listing page loads all products | 1. Navigate to `/products` | Page title "All Products" displayed. 12 products shown. Count text "12 products found". | N/A |
| TC-PLIST-P002 | Product card displays all required info | 1. Navigate to `/products`<br>2. Observe any product card | Card shows: product image, name, category, star rating, price, and "Add to Cart" button. | Product: Wireless Bluetooth Headphones - Electronics, 4.5 stars, $79.99 |
| TC-PLIST-P003 | Product card links to product detail | 1. Navigate to `/products`<br>2. Click on product name or image | User navigated to `/products/{id}` detail page. | Click on "Wireless Bluetooth Headphones" -> `/products/1` |

---

### 2.3 Product Search

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SRCH-P001 | Search by product name | 1. Navigate to `/products`<br>2. Type product name in search box | Only matching products displayed. Count updates. | Search: `Headphones` -> Shows "Wireless Bluetooth Headphones" (1 product found) |
| TC-SRCH-P002 | Search by product description keyword | 1. Navigate to `/products`<br>2. Type description keyword | Products with matching descriptions displayed. | Search: `noise-canceling` -> Shows "Wireless Bluetooth Headphones" |
| TC-SRCH-P003 | Case-insensitive search | 1. Navigate to `/products`<br>2. Type search in mixed case | Results match regardless of case. | Search: `YOGA` -> Shows "Yoga Mat Premium" |
| TC-SRCH-P004 | Partial match search | 1. Navigate to `/products`<br>2. Type partial product name | Products with matching substrings displayed. | Search: `Blue` -> Shows "Wireless Bluetooth Headphones" and "Portable Bluetooth Speaker" |
| TC-SRCH-P005 | Search updates product count | 1. Navigate to `/products`<br>2. Type a search term<br>3. Observe count text | Count text updates to reflect filtered results: "N product(s) found". | Search: `keyboard` -> "1 product found" |
| TC-SRCH-P006 | Clear search shows all products | 1. Navigate to `/products`<br>2. Type a search term<br>3. Clear the search input | All 12 products re-displayed. Count shows "12 products found". | Search: `yoga` then clear -> 12 products |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SRCH-N001 | Search with no matching results | 1. Navigate to `/products`<br>2. Type a term that matches no product | "No products found matching your criteria" message displayed. Count: "0 products found". | Search: `xyznonexistent` |
| TC-SRCH-N002 | Search with special characters only | 1. Navigate to `/products`<br>2. Type only special characters | No products match. Empty state message displayed. | Search: `@#$%^&*` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SRCH-E001 | Search with single character | 1. Navigate to `/products`<br>2. Type a single character | All products containing that character in name or description are shown. | Search: `a` -> Shows multiple products |
| TC-SRCH-E002 | Search with leading/trailing spaces | 1. Navigate to `/products`<br>2. Type search term with surrounding spaces | Search should still match (spaces in input compared via includes). | Search: ` keyboard ` |
| TC-SRCH-E003 | Very long search query | 1. Navigate to `/products`<br>2. Type a very long string (200+ chars) | No matching products. Empty state displayed. No errors. | Search: `a` repeated 200 times |
| TC-SRCH-E004 | Search combined with category filter | 1. Navigate to `/products`<br>2. Select "Electronics" category<br>3. Type "Bluetooth" in search | Only Electronics products with "Bluetooth" shown: Headphones and Speaker. "2 products found". | Category: `Electronics`, Search: `Bluetooth` |

---

### 2.4 Category Filtering

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CAT-P001 | Filter by Electronics category | 1. Navigate to `/products`<br>2. Select "Electronics" from category dropdown | 4 products displayed: Headphones, Watch, Speaker, Keyboard. Count: "4 products found". | Category: `Electronics` |
| TC-CAT-P002 | Filter by Clothing category | 1. Navigate to `/products`<br>2. Select "Clothing" | 2 products: Organic Cotton T-Shirt, Running Shoes Pro. | Category: `Clothing` |
| TC-CAT-P003 | Filter by Kitchen category | 1. Navigate to `/products`<br>2. Select "Kitchen" | 2 products: Stainless Steel Water Bottle, Coffee Maker Deluxe. | Category: `Kitchen` |
| TC-CAT-P004 | Filter by Furniture category | 1. Navigate to `/products`<br>2. Select "Furniture" | 2 products: Ergonomic Office Chair, LED Desk Lamp. | Category: `Furniture` |
| TC-CAT-P005 | Filter by Sports category | 1. Navigate to `/products`<br>2. Select "Sports" | 1 product: Yoga Mat Premium. "1 product found". | Category: `Sports` |
| TC-CAT-P006 | Filter by Accessories category | 1. Navigate to `/products`<br>2. Select "Accessories" | 1 product: Laptop Backpack. | Category: `Accessories` |
| TC-CAT-P007 | Reset filter to "All" | 1. Navigate to `/products`<br>2. Select "Electronics"<br>3. Select "All" | All 12 products displayed again. | Category: `All` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CAT-E001 | Category filter combined with sort | 1. Select "Electronics"<br>2. Sort by "Price: Low to High" | 4 electronics products sorted: Speaker ($49.99), Headphones ($79.99), Keyboard ($89.99), Watch ($199.99). | Category: `Electronics`, Sort: `price-low` |
| TC-CAT-E002 | Category filter + search with no overlap | 1. Select "Sports"<br>2. Search "Headphones" | 0 products found. Empty state message. | Category: `Sports`, Search: `Headphones` |

---

### 2.5 Product Sorting

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SORT-P001 | Sort by Name (default) | 1. Navigate to `/products`<br>2. Select "Sort by Name" | Products sorted alphabetically A-Z. First: Coffee Maker Deluxe, Last: Yoga Mat Premium. | Sort: `name` |
| TC-SORT-P002 | Sort by Price: Low to High | 1. Navigate to `/products`<br>2. Select "Price: Low to High" | Products sorted by ascending price. First: Stainless Steel Water Bottle ($24.99), Last: Ergonomic Office Chair ($349.99). | Sort: `price-low` |
| TC-SORT-P003 | Sort by Price: High to Low | 1. Navigate to `/products`<br>2. Select "Price: High to Low" | Products sorted by descending price. First: Ergonomic Office Chair ($349.99), Last: Stainless Steel Water Bottle ($24.99). | Sort: `price-high` |
| TC-SORT-P004 | Sort by Highest Rated | 1. Navigate to `/products`<br>2. Select "Highest Rated" | Products sorted by rating descending. First: Running Shoes Pro (4.8), then products with 4.7, 4.6, etc. | Sort: `rating` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SORT-E001 | Sort products with same rating | 1. Navigate to `/products`<br>2. Sort by "Highest Rated"<br>3. Observe products with same rating | Products with identical ratings (e.g., 4.5: Headphones, Keyboard, LED Desk Lamp) maintain consistent order. | Sort: `rating` |
| TC-SORT-E002 | Switch sort options multiple times | 1. Sort by "Price: Low to High"<br>2. Sort by "Highest Rated"<br>3. Sort by "Sort by Name" | Each sort correctly reorders the full list. Final order is alphabetical. | Sequential sorts |

---

### 2.6 Product Detail Page

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PDET-P001 | View product detail page | 1. Navigate to `/products/1` | Page displays: product image, category ("Electronics"), name ("Wireless Bluetooth Headphones"), star rating (4.5/5), price ($79.99), description, stock status ("In Stock (150 available)"), "Add to Cart" button. | Product ID: `1` |
| TC-PDET-P002 | Star rating visual display | 1. Navigate to `/products/7` | Running Shoes Pro shows 4 filled yellow stars and 1 gray star (rating 4.8, floor = 4). | Product ID: `7`, Rating: 4.8 |
| TC-PDET-P003 | Stock status in-stock display | 1. Navigate to `/products/2` | Green badge showing "In Stock (300 available)". | Product ID: `2`, Stock: 300 |
| TC-PDET-P004 | Add to Cart from detail page | 1. Navigate to `/products/3`<br>2. Click "Add to Cart" | Product added to cart. Cart badge in header updates to show count. | Product ID: `3` (Stainless Steel Water Bottle) |
| TC-PDET-P005 | "Back to Products" navigation | 1. Navigate to `/products/5`<br>2. Click "Back to Products" | User navigated back to `/products`. | N/A |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PDET-N001 | Navigate to non-existent product | 1. Navigate to `/products/999` | "Product Not Found" message displayed with "Back to Products" link. | Product ID: `999` |
| TC-PDET-N002 | Navigate to product with non-numeric ID | 1. Navigate to `/products/abc` | "Product Not Found" message displayed. | Product ID: `abc` |
| TC-PDET-N003 | Navigate to product with empty ID | 1. Navigate to `/products/` | Either 404 page or redirects to products list. | Product ID: ` ` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PDET-E001 | Product with stock = 0 (out of stock) | 1. Navigate to a product page with stock = 0 | Red "Out of Stock" badge displayed. "Add to Cart" button is disabled and grayed out. | Product with stock: `0` |
| TC-PDET-E002 | Product with highest price | 1. Navigate to `/products/5` | Price displays correctly as $349.99. | Product ID: `5` (Ergonomic Office Chair, $349.99) |
| TC-PDET-E003 | Product with lowest price | 1. Navigate to `/products/3` | Price displays correctly as $24.99. | Product ID: `3` (Stainless Steel Water Bottle, $24.99) |
| TC-PDET-E004 | Negative product ID | 1. Navigate to `/products/-1` | "Product Not Found" message displayed. | Product ID: `-1` |

---

### 2.7 Products API

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PAPI-P001 | GET all products | 1. Send `GET /api/products` | 200 response. Body: `{ products: [...], total: 12 }`. Array contains 12 product objects. | N/A |
| TC-PAPI-P002 | GET products filtered by category | 1. Send `GET /api/products?category=Electronics` | 200 response. 4 products returned, all with category "Electronics". | Query: `category=Electronics` |
| TC-PAPI-P003 | GET products with search query | 1. Send `GET /api/products?search=yoga` | 200 response. 1 product: Yoga Mat Premium. | Query: `search=yoga` |
| TC-PAPI-P004 | GET products sorted by price low | 1. Send `GET /api/products?sort=price-low` | 200 response. Products sorted ascending by price. First product: $24.99. | Query: `sort=price-low` |
| TC-PAPI-P005 | GET single product by ID | 1. Send `GET /api/products/1` | 200 response. Product object with id "1", name "Wireless Bluetooth Headphones". | Path: `/api/products/1` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PAPI-N001 | GET product with non-existent ID | 1. Send `GET /api/products/999` | 404 response: `{ error: "Product not found" }`. | Path: `/api/products/999` |
| TC-PAPI-N002 | GET products with non-existent category | 1. Send `GET /api/products?category=NonExistent` | 200 response. `{ products: [], total: 0 }`. Empty array. | Query: `category=NonExistent` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PAPI-E001 | GET products with multiple filters combined | 1. Send `GET /api/products?category=Electronics&search=bluetooth&sort=price-low` | Returns electronics with "bluetooth" in name/description, sorted by price ascending. 2 products: Speaker ($49.99), Headphones ($79.99). | Query: `category=Electronics&search=bluetooth&sort=price-low` |
| TC-PAPI-E002 | GET products with category "All" | 1. Send `GET /api/products?category=All` | Returns all 12 products (All is treated as no filter). | Query: `category=All` |
| TC-PAPI-E003 | GET products with empty search | 1. Send `GET /api/products?search=` | Returns all 12 products (empty search matches everything). | Query: `search=` |

---

## 3. Shopping Cart Module

### 3.1 Add to Cart

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-ATC-P001 | Add product from product listing | 1. Navigate to `/products`<br>2. Click "Add to Cart" on any product card | Product added to cart with quantity 1. Cart badge appears/updates in header. | Product: Wireless Bluetooth Headphones (ID: 1) |
| TC-ATC-P002 | Add product from product detail page | 1. Navigate to `/products/3`<br>2. Click "Add to Cart" | Product added to cart with quantity 1. Cart badge updates. | Product: Stainless Steel Water Bottle (ID: 3) |
| TC-ATC-P003 | Add same product multiple times | 1. Navigate to `/products`<br>2. Click "Add to Cart" on same product 3 times | Product appears once in cart with quantity 3. Cart badge shows total items count. | Product: Yoga Mat Premium (ID: 9), click 3x |
| TC-ATC-P004 | Add multiple different products | 1. Add Product ID 1 to cart<br>2. Add Product ID 3 to cart<br>3. Add Product ID 7 to cart | Cart contains 3 distinct items, each with quantity 1. Cart badge shows 3. | Products: IDs 1, 3, 7 |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-ATC-N001 | Add to cart button disabled for out-of-stock product | 1. Navigate to product detail for item with stock = 0 | "Add to Cart" button is disabled (gray, `cursor-not-allowed`). Clicking does nothing. | Product with stock: `0` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-ATC-E001 | Add product with highest price to cart | 1. Navigate to `/products/5`<br>2. Click "Add to Cart" | Ergonomic Office Chair ($349.99) added. Cart total reflects $349.99. | Product ID: `5`, Price: $349.99 |
| TC-ATC-E002 | Add product with lowest price to cart | 1. Navigate to `/products/3`<br>2. Click "Add to Cart" | Stainless Steel Water Bottle ($24.99) added. Cart total reflects $24.99. | Product ID: `3`, Price: $24.99 |
| TC-ATC-E003 | Add same product many times rapidly | 1. Rapidly click "Add to Cart" 10 times on same product | Product quantity in cart should be 10. No race conditions. | Product ID: `1`, Clicks: 10 |

---

### 3.2 Cart Page Display

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CART-P001 | Cart page shows added items | 1. Add 2 products to cart<br>2. Navigate to `/cart` | Cart page displays "Shopping Cart" title. Both items shown with image, name, category, unit price, quantity, and line total. | Products: ID 1 ($79.99) and ID 9 ($39.99) |
| TC-CART-P002 | Cart item row displays correctly | 1. Add Product ID 1, qty 2<br>2. Navigate to `/cart` | Row shows: product image, name, category, unit price ($79.99), quantity (2), total ($159.98), and Remove button. | Product: Wireless Bluetooth Headphones, Qty: 2 |

---

### 3.3 Update Quantity

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-QTY-P001 | Increase item quantity | 1. Add product to cart<br>2. Navigate to `/cart`<br>3. Click "+" button | Quantity increases from 1 to 2. Line total updates (price x 2). Cart badge updates. | Product ID: 1, Initial qty: 1, After: 2 |
| TC-QTY-P002 | Decrease item quantity | 1. Add product to cart twice<br>2. Navigate to `/cart`<br>3. Click "-" button | Quantity decreases from 2 to 1. Line total updates. | Product ID: 1, Initial qty: 2, After: 1 |
| TC-QTY-P003 | Multiple quantity increases | 1. Add product to cart<br>2. Click "+" button 5 times | Quantity shows 6. Line total = price x 6. | Product ID: 3, Price: $24.99, Qty: 6, Total: $149.94 |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-QTY-N001 | Decrease quantity to zero removes item | 1. Add product to cart (qty 1)<br>2. Navigate to `/cart`<br>3. Click "-" button | Item is removed from cart. If last item, empty cart state displayed. | Product ID: 1, Qty: 1, Click "-" |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-QTY-E001 | Increase quantity beyond stock level | 1. Add product (stock: 45) to cart<br>2. Click "+" until quantity exceeds 45 | System allows quantity to exceed stock (no client-side stock validation). Quantity can go to 46+. | Product ID: 5 (stock: 45), Qty: 50 |
| TC-QTY-E002 | Rapidly click "+" button | 1. Rapidly click "+" 20 times | Quantity should be 21 (initial 1 + 20 increments). No race conditions. | Product ID: 1, Clicks: 20 |
| TC-QTY-E003 | Cart total updates after quantity change | 1. Add Product ID 1 ($79.99, qty 1)<br>2. Click "+" twice | Subtotal: $239.97 (3 x $79.99). Shipping, tax, total all recalculated. | Product: $79.99, Qty: 3 |

---

### 3.4 Remove from Cart

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-REM-P001 | Remove single item from cart | 1. Add 2 different products<br>2. Navigate to `/cart`<br>3. Click "Remove" on first item | First item removed. Second item remains. Cart badge decreases. | Add IDs 1 and 3; Remove ID 1 |
| TC-REM-P002 | Remove item with quantity > 1 | 1. Add product 3 times (qty 3)<br>2. Click "Remove" | Item completely removed regardless of quantity. | Product ID: 1, Qty: 3, Remove entirely |
| TC-REM-P003 | Remove last item from cart | 1. Add 1 product<br>2. Navigate to `/cart`<br>3. Click "Remove" | Cart becomes empty. Empty cart state displayed with "Your Cart is Empty" and "Start Shopping" button. | Product ID: 1, Remove last item |

---

### 3.5 Clear Cart

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CLR-P001 | Clear cart with multiple items | 1. Add 3 different products<br>2. Navigate to `/cart`<br>3. Click "Clear Cart" | All items removed. Empty cart state displayed. Cart badge disappears from header. | Products: IDs 1, 3, 7 |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CLR-E001 | Clear cart with single item | 1. Add 1 product<br>2. Click "Clear Cart" | Cart empty. Empty state displayed. | Product ID: 1 |
| TC-CLR-E002 | Clear cart with high quantity items | 1. Add product with qty 100<br>2. Click "Clear Cart" | All items and quantities removed. | Product ID: 1, Qty: 100 |

---

### 3.6 Cart Summary & Pricing

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PRC-P001 | Subtotal calculation with single item | 1. Add Product ID 1 ($79.99) to cart<br>2. Navigate to `/cart` | Subtotal: $79.99. | Product: $79.99, Qty: 1 |
| TC-PRC-P002 | Subtotal calculation with multiple items | 1. Add Product ID 1 ($79.99) and Product ID 3 ($24.99)<br>2. Navigate to `/cart` | Subtotal: $104.98. | Products: $79.99 + $24.99 = $104.98 |
| TC-PRC-P003 | Free shipping for orders over $50 | 1. Add Product ID 1 ($79.99) to cart<br>2. Navigate to `/cart` | Subtotal: $79.99. Shipping: "Free". Tax: $6.40 (8%). Total: $86.39. | Subtotal > $50, Shipping: Free |
| TC-PRC-P004 | Shipping charge for orders $50 or under | 1. Add Product ID 3 ($24.99) to cart<br>2. Navigate to `/cart` | Subtotal: $24.99. Shipping: $9.99. Tax: $2.00. Total: $36.98. | Subtotal: $24.99, Shipping: $9.99 |
| TC-PRC-P005 | Tax calculation at 8% | 1. Add Product ID 4 ($199.99) to cart<br>2. Navigate to `/cart` | Tax: $16.00 (199.99 x 0.08 = 15.9992, rounded to $16.00). | Subtotal: $199.99, Tax: $16.00 |
| TC-PRC-P006 | "Proceed to Checkout" button navigates | 1. Add items to cart<br>2. Navigate to `/cart`<br>3. Click "Proceed to Checkout" | User navigated to `/checkout`. | N/A |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PRC-E001 | Subtotal exactly $50.00 | 1. Add items totaling exactly $50.00 to cart | Shipping: $9.99 (not free, since condition is > $50, not >=). Tax: $4.00. Total: $63.99. | Subtotal: $50.00, Shipping: $9.99 |
| TC-PRC-E002 | Subtotal at $50.01 (just over free shipping) | 1. Add items totaling $50.01 | Shipping: Free. Tax: $4.00. Total: $54.01. | Subtotal: $50.01, Shipping: Free |
| TC-PRC-E003 | High value cart total | 1. Add Ergonomic Office Chair ($349.99) qty 10 | Subtotal: $3,499.90. Shipping: Free. Tax: $279.99. Total: $3,779.89. | Product: $349.99, Qty: 10 |
| TC-PRC-E004 | Subtotal with many decimal operations | 1. Add Product ID 3 ($24.99, qty 3) | Subtotal: $74.97. Shipping: Free. Tax: $6.00. Total: $80.97. | Price: $24.99 x 3 = $74.97 |

---

### 3.7 Cart Badge (Header)

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-BADGE-P001 | Badge appears when item added | 1. Cart is empty (no badge)<br>2. Add 1 product to cart | Cart badge appears with number "1". | Add 1 item |
| TC-BADGE-P002 | Badge updates on multiple additions | 1. Add Product A (qty 1)<br>2. Add Product B (qty 1)<br>3. Add Product A again | Badge shows "3" (total items across products). | 2 products, total qty: 3 |
| TC-BADGE-P003 | Badge disappears when cart empty | 1. Add 1 product<br>2. Remove it from cart | Badge disappears from header. | Add then remove 1 item |

---

### 3.8 Cart API

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CAPI-P001 | GET empty cart | 1. Send `GET /api/cart` with header `x-user-id: testuser` | 200 response. `{ items: [], total: 0 }`. | Header: `x-user-id: testuser` |
| TC-CAPI-P002 | POST add item to cart | 1. Send `POST /api/cart` with `{ productId: "1", quantity: 2 }` and header `x-user-id: testuser` | 200 response. `{ message: "Item added to cart", cart: [...] }`. | Body: `{ productId: "1", quantity: 2 }` |
| TC-CAPI-P003 | DELETE item from cart | 1. Add item via POST<br>2. Send `DELETE /api/cart` with `{ productId: "1" }` | 200 response. `{ message: "Item removed from cart", cart: [] }`. | Body: `{ productId: "1" }` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CAPI-N001 | POST with non-existent product | 1. Send `POST /api/cart` with `{ productId: "999" }` | 404 response: `{ error: "Product not found" }`. | Body: `{ productId: "999" }` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CAPI-E001 | GET cart without x-user-id header | 1. Send `GET /api/cart` with no `x-user-id` | Returns cart for "anonymous" user. 200 response. | No header |
| TC-CAPI-E002 | POST same product twice | 1. POST `{ productId: "1", quantity: 1 }`<br>2. POST `{ productId: "1", quantity: 1 }` again | Quantity for product 1 incremented to 2. | Body: `{ productId: "1" }` x2 |

---

## 4. Checkout & Order Module

### 4.1 Checkout Page Access

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CHK-P001 | Access checkout with items in cart | 1. Add items to cart<br>2. Navigate to `/checkout` | Checkout page loads with "Checkout" title, shipping form, payment form, and order summary with item details. | Cart: Product ID 1 ($79.99) |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CHK-N001 | Access checkout with empty cart | 1. Ensure cart is empty<br>2. Navigate to `/checkout` | Message "Your cart is empty" with link "Go to Products". | Empty cart |

---

### 4.2 Shipping Address Form

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SHIP-P001 | Fill shipping form with valid data | 1. Navigate to `/checkout`<br>2. Fill all shipping fields with valid data | All fields accept input. Form validation passes. | Full Name: `John Doe`, Email: `john@test.com`, Address: `123 Main St`, City: `New York`, State: `NY`, ZIP: `10001`, Country: `USA` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SHIP-N001 | Submit with empty Full Name | 1. Leave Full Name empty, fill other fields<br>2. Click "Place Order" | HTML5 required validation prevents submission. | Full Name: ` `, all others filled |
| TC-SHIP-N002 | Submit with empty Email | 1. Leave Email empty, fill other fields<br>2. Click "Place Order" | HTML5 required validation prevents submission. | Email: ` `, all others filled |
| TC-SHIP-N003 | Submit with empty Address | 1. Leave Address empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | Address: ` `, all others filled |
| TC-SHIP-N004 | Submit with empty City | 1. Leave City empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | City: ` `, all others filled |
| TC-SHIP-N005 | Submit with empty State | 1. Leave State empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | State: ` `, all others filled |
| TC-SHIP-N006 | Submit with empty ZIP Code | 1. Leave ZIP Code empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | ZIP Code: ` `, all others filled |
| TC-SHIP-N007 | Submit with empty Country | 1. Leave Country empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | Country: ` `, all others filled |
| TC-SHIP-N008 | Submit with invalid email format | 1. Enter invalid email<br>2. Click "Place Order" | HTML5 email validation prevents submission. | Email: `notvalid` |
| TC-SHIP-N009 | Submit with all shipping fields empty | 1. Leave all shipping fields empty<br>2. Click "Place Order" | HTML5 required validation prevents submission on first empty required field. | All fields empty |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-SHIP-E001 | Fill shipping with very long address | 1. Enter address with 500+ characters | Field accepts input. No character limit enforced. | Address: 500-char string |
| TC-SHIP-E002 | Fill shipping with special characters | 1. Enter special characters in name and address | Accepted. No sanitization/rejection. | Full Name: `O'Brien-Smith`, Address: `123 Main St., Apt #4B` |
| TC-SHIP-E003 | Fill shipping with numeric ZIP code | 1. Enter numeric ZIP | Accepted (field type is "text", no pattern validation). | ZIP: `10001` |
| TC-SHIP-E004 | Fill shipping with alphanumeric ZIP | 1. Enter alphanumeric ZIP (e.g., Canadian) | Accepted (no pattern validation). | ZIP: `K1A 0B1` |

---

### 4.3 Payment Information Form

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PAY-P001 | Fill payment form with valid data | 1. Enter Card Number, Expiry, CVV | All fields accept input. | Card: `4111111111111111`, Expiry: `12/28`, CVV: `123` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PAY-N001 | Submit with empty Card Number | 1. Leave Card Number empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | Card: ` ` |
| TC-PAY-N002 | Submit with empty Expiry | 1. Leave Expiry empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | Expiry: ` ` |
| TC-PAY-N003 | Submit with empty CVV | 1. Leave CVV empty<br>2. Click "Place Order" | HTML5 required validation prevents submission. | CVV: ` ` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-PAY-E001 | Card number with non-numeric characters | 1. Enter letters in Card Number<br>2. Fill other fields<br>3. Click "Place Order" | Form submits (no format validation on card number field - type is "text"). Order placed. | Card: `abcd-efgh-ijkl-mnop` |
| TC-PAY-E002 | Invalid expiry format | 1. Enter arbitrary text in Expiry<br>2. Fill other fields<br>3. Click "Place Order" | Form submits (no format validation - type is "text"). | Expiry: `99/99` |
| TC-PAY-E003 | CVV with more than 3 digits | 1. Enter 5-digit CVV<br>2. Fill other fields<br>3. Click "Place Order" | Form submits (no length validation). | CVV: `12345` |
| TC-PAY-E004 | CVV with letters | 1. Enter letters in CVV field<br>2. Click "Place Order" | Form submits (no format validation). | CVV: `abc` |

---

### 4.4 Order Submission

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-ORD-P001 | Place order successfully | 1. Add product to cart<br>2. Navigate to `/checkout`<br>3. Fill all shipping and payment fields<br>4. Click "Place Order" | Button shows "Processing..." and disables. After 1.5s, order confirmation page displays. Cart is cleared. | Full valid checkout data |
| TC-ORD-P002 | Order summary shows correct items | 1. Add 2 products (different quantities)<br>2. Navigate to `/checkout` | Order summary panel shows each item with "name x quantity" and line total. Subtotal, shipping, tax, and grand total calculated correctly. | Product 1: $79.99 x2, Product 3: $24.99 x1. Subtotal: $184.97, Shipping: Free, Tax: $14.80, Total: $199.77 |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-ORD-E001 | Double-click "Place Order" | 1. Fill all checkout fields<br>2. Rapidly double-click "Place Order" | Button disabled after first click ("Processing..."). Only one order processed. | N/A |
| TC-ORD-E002 | Order with high-value cart | 1. Add Ergonomic Office Chair x10<br>2. Complete checkout | Order placed successfully. Total: $3,779.89 (subtotal $3,499.90 + $0 shipping + $279.99 tax). | Product: $349.99 x 10 |

---

### 4.5 Order Confirmation

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-CONF-P001 | Order confirmation displays | 1. Complete a successful order | Green checkmark icon, "Order Placed Successfully!" heading, "Thank you for your purchase..." message, "Continue Shopping" button. | N/A |
| TC-CONF-P002 | "Continue Shopping" navigates to products | 1. On order confirmation page<br>2. Click "Continue Shopping" | User navigated to `/products`. | N/A |
| TC-CONF-P003 | Cart cleared after order | 1. Complete order<br>2. Check cart badge in header | Cart badge no longer visible (0 items). Navigating to `/cart` shows empty state. | N/A |

---

### 4.6 Orders API

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-OAPI-P001 | GET all orders (empty) | 1. Send `GET /api/orders` | 200 response. `{ orders: [] }`. | N/A |
| TC-OAPI-P002 | POST create new order | 1. Send `POST /api/orders` with items and shipping data | 201 response. Order with auto-generated ID (format: `ORD-{timestamp}`), status "pending", createdAt timestamp. | Body: `{ items: [...], total: 104.98, shippingAddress: { fullName: "John Doe", ... } }` |
| TC-OAPI-P003 | GET orders after creation | 1. Create order via POST<br>2. Send `GET /api/orders` | Returns array with newly created order. | N/A |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-OAPI-E001 | POST order with empty items array | 1. Send `POST /api/orders` with `{ items: [], total: 0 }` | 201 response. Order created with empty items and total 0. | Body: `{ items: [], total: 0 }` |
| TC-OAPI-E002 | POST order with missing shippingAddress | 1. Send `POST /api/orders` without shippingAddress | 201 response. Order created with empty shippingAddress object. | Body: `{ items: [...], total: 100 }` |
| TC-OAPI-E003 | Multiple orders created sequentially | 1. POST order 1<br>2. POST order 2<br>3. GET all orders | Returns both orders with unique IDs. | Two POST requests |

---

## 5. Admin Testing Dashboard Module

### 5.1 Dashboard Overview

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-DASH-P001 | Dashboard loads with correct stats | 1. Navigate to `/admin` | Displays: "Testing Dashboard" title, stat cards - Total Tests: 24, Passed: 18, Failed: 4, Pass Rate: 75%. | N/A |
| TC-DASH-P002 | Agent status panel shows all agents | 1. Navigate to `/admin` | 4 agents listed: Agent 1 (active), Agent 2 (active), Agent 3 (idle), Agent 4 (active). Each with green/gray status dot and last run time. | N/A |
| TC-DASH-P003 | Quick actions links work | 1. Navigate to `/admin`<br>2. Click "Code Analysis" quick action | User navigated to `/admin/agents/agent-1`. | N/A |
| TC-DASH-P004 | Recent test results table displays | 1. Navigate to `/admin` | Table shows 5 recent test results with columns: Test Name, Agent, Status (passed/failed badge), Duration, Time. | N/A |
| TC-DASH-P005 | Admin sidebar navigation | 1. Navigate to `/admin`<br>2. Click each sidebar item | Each link navigates to correct page. Active page is highlighted. | N/A |

---

### 5.2 Run All Tests

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-RUN-P001 | Run all tests execution | 1. Navigate to `/admin`<br>2. Click "Run All Tests" | Button changes to "Running Tests..." (disabled). After ~3s: Total increases by 5, Passed increases by 4, Failed increases by 1. Button re-enables. | Initial: Total 24 -> 29, Passed 18 -> 22, Failed 4 -> 5 |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-RUN-E001 | Click "Run All Tests" while already running | 1. Click "Run All Tests"<br>2. Immediately try clicking again | Button is disabled during execution. Second click has no effect. | N/A |
| TC-RUN-E002 | Run tests multiple times | 1. Click "Run All Tests"<br>2. Wait for completion<br>3. Click again | Stats increment each time: +5 total, +4 passed, +1 failed per run. Pass rate recalculates. | Run 1: 29 total. Run 2: 34 total. |

---

### 5.3 Test Run History

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-TRUN-P001 | Test runs page loads with data | 1. Navigate to `/admin/test-runs` | "Test Run History" title. Stats: Total Runs 10, Passed 8, Failed 2, Pass Rate 80%. Table with 10 test runs. | N/A |
| TC-TRUN-P002 | Filter test runs by "Passed" | 1. Navigate to `/admin/test-runs`<br>2. Click "Passed" filter | Only 8 passed tests displayed in table. | Filter: `passed` |
| TC-TRUN-P003 | Filter test runs by "Failed" | 1. Click "Failed" filter | Only 2 failed tests shown: "Add to Cart Flow" and "Cart Quantity Update". | Filter: `failed` |
| TC-TRUN-P004 | View test run details | 1. Click on test run "TR-003" | Detail panel shows: ID (TR-003), Name (Add to Cart Flow), Status (failed badge), Agent (Agent 3), Duration (3.5s), Details ("Timeout waiting for cart update animation..."). | Test Run: TR-003 |
| TC-TRUN-P005 | Reset filter to "All" | 1. Click any filter<br>2. Click "All" | All 10 test runs displayed. | Filter: `all` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-TRUN-E001 | Filter by "Running" (no running tests) | 1. Click "Running" filter | No test runs displayed. Empty table. | Filter: `running` |
| TC-TRUN-E002 | Click same test run twice | 1. Click TR-001<br>2. Click TR-001 again | Detail panel stays on TR-001. No errors. | N/A |

---

### 5.4 Lint Error History

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-LINT-P001 | Lint history page loads | 1. Navigate to `/admin/lint-history` | "Lint Error History" title. Stats: Total Issues 8, Errors 4 (red), Warnings 4 (yellow). | N/A |
| TC-LINT-P002 | Filter lint errors by "Error" | 1. Click "Error" filter | Only 4 error-severity items shown (no-explicit-any x3, alt-text x1). | Filter: `error` |
| TC-LINT-P003 | Filter lint errors by "Warning" | 1. Click "Warning" filter | Only 4 warning-severity items shown (exhaustive-deps x2, return-type x1, anchor-is-valid x1). | Filter: `warning` |
| TC-LINT-P004 | Common mistakes display | 1. Navigate to `/admin/lint-history` | 5 common mistakes listed with rule, count, description, and progress bar. Top: no-explicit-any (3 occurrences). | N/A |
| TC-LINT-P005 | Error detail shows file location | 1. Observe any lint error entry | Shows `file:line:column` format, error message, rule name, and severity badge. | Example: `src/app/products/page.tsx:42:10` |

---

## 6. Multi-Agent Testing System

### 6.1 Agents Overview

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AGOV-P001 | Agents overview page loads | 1. Navigate to `/admin/agents` | "Multi-Agent Testing System" heading. 4 agent cards displayed with name, description, status badge, and capabilities. | N/A |
| TC-AGOV-P002 | Agent card shows correct capabilities | 1. View Agent 1 card | Shows: "Agent 1: Semantic Code Analysis", status "active", capabilities: TF-IDF Indexing, Semantic Search, Code Section Analysis, Multi-file Search. | N/A |
| TC-AGOV-P003 | Agent cards link to correct pages | 1. Click Agent 4 card | User navigated to `/admin/agents/agent-4`. | N/A |
| TC-AGOV-P004 | Agent 3 links to test runs | 1. Click Agent 3 card | User navigated to `/admin/test-runs` (Agent 3 has no dedicated page). | N/A |

---

### 6.2 Agent 1: Semantic Code Analysis

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG1-P001 | Run semantic analysis with query | 1. Navigate to `/admin/agents/agent-1`<br>2. Enter search query<br>3. Click "Run Semantic Analysis" | Results panel shows: documents indexed count (10), query text, ranked list of files with relevance scores and matched terms. | Query: `cart state management hooks` |
| TC-AG1-P002 | Run analysis with query and source code | 1. Enter query<br>2. Paste source code in optional field<br>3. Click "Run Semantic Analysis" | Results include both search results and "Code Section Analysis" with relevant sections identified by line number. | Query: `addToCart`, Source: CartContext.tsx content |
| TC-AG1-P003 | Analysis results show relevance scores | 1. Run analysis with query "authentication login" | Results include files like `auth/login/route.ts` with high relevance score and matched terms like "authentication", "login". | Query: `authentication login` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG1-N001 | Run analysis with empty query | 1. Leave query empty<br>2. Click "Run Semantic Analysis" | Button is disabled (query.trim() check). No API call made. | Query: ` ` |
| TC-AG1-N002 | Run analysis with non-matching query | 1. Enter query with no matching terms | Results show "No matching documents found." | Query: `xyzrandomterm` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG1-E001 | Run analysis with whitespace-only query | 1. Enter spaces in query field<br>2. Observe button state | Button remains disabled (query.trim() returns empty). | Query: `   ` |
| TC-AG1-E002 | Run analysis with very long query | 1. Enter a 500+ character query | Analysis returns results (or empty). No errors. | Query: 500+ character text |

---

### 6.3 Agent 2: Failure Diagnosis

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG2-P001 | Diagnose TypeError | 1. Navigate to `/admin/agents/agent-2`<br>2. Click "TypeError" sample error button<br>3. Click "Run Failure Diagnosis" | Report shows: severity "high", diagnosis "Type mismatch detected", suggestions include "Check variable types...", related source files listed. | Sample: TypeError |
| TC-AG2-P002 | Diagnose Timeout error | 1. Click "Timeout" sample error button<br>2. Click "Run Failure Diagnosis" | Report shows: diagnosis "Operation timeout detected", suggestions include "Check for infinite loops...". | Sample: Timeout |
| TC-AG2-P003 | Diagnose Import error | 1. Click "Import Error" sample button<br>2. Click "Run Failure Diagnosis" | Report shows: diagnosis "Module import issue detected", suggestions include "Verify module paths...". | Sample: Import Error |
| TC-AG2-P004 | Diagnose with custom error log | 1. Enter custom error text<br>2. Enter optional test name<br>3. Click "Run Failure Diagnosis" | Diagnosis report generated with severity, root cause, suggestions, and related files. | Error: `ReferenceError: cart is undefined at CartPage`, Test: `cart.spec.ts` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG2-N001 | Diagnose with empty error log | 1. Leave error log empty<br>2. Click "Run Failure Diagnosis" | Button is disabled. No API call. | Error Log: ` ` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG2-E001 | Error log with multiple error patterns | 1. Enter log containing both "TypeError" and "import" terms<br>2. Run diagnosis | Report detects both patterns. Multiple suggestions provided. | Error: `TypeError: Cannot resolve import @/lib/utils` |
| TC-AG2-E002 | Error log with no recognized patterns | 1. Enter generic text with no error keywords | Diagnosis: "General failure detected". Default suggestions: "Review the error stack trace...", "Check recent code changes...". | Error: `Something went wrong in the application` |
| TC-AG2-E003 | Diagnosis without test name | 1. Leave test name empty<br>2. Enter error log<br>3. Run diagnosis | Report shows test name as "Unknown Test". | Test Name: empty, Error: `TypeError...` |

---

### 6.4 Agent 4: Test Case Generator

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG4-P001 | Generate test cases from user story | 1. Navigate to `/admin/agents/agent-4`<br>2. Enter title and description<br>3. Click "Generate Test Cases" | Generated test cases displayed: at minimum a "Happy Path" test case with priority "high", steps, and expected result. | Title: `User can view products`, Description: `As a user, I want to browse products` |
| TC-AG4-P002 | Generate with acceptance criteria | 1. Enter title, description<br>2. Enter 3 acceptance criteria (one per line)<br>3. Click "Generate Test Cases" | Generated: 1 happy path + 3 criteria-based test cases (4 total minimum). First criterion: high priority. Others: medium. | Title: `Add to cart`, Description: `As a user, I want to add products to cart`, Criteria: `Click Add to Cart\nCart shows item\nQuantity updates` |
| TC-AG4-P003 | Load sample user story | 1. Click "Load Sample" button | Fields auto-filled: Title: "User can add products to shopping cart", Description about cart flow, Criteria with 5 acceptance criteria. | N/A |
| TC-AG4-P004 | Generate with cart-related description | 1. Enter description containing "cart" keyword<br>2. Generate | Generates additional "Boundary Conditions" test case checking min/max quantities. | Description: `...shopping cart...` |
| TC-AG4-P005 | Generate with auth-related description | 1. Enter description containing "login" keyword<br>2. Generate | Generates additional "Security Validation" test case with high priority. | Description: `...user login authentication...` |
| TC-AG4-P006 | Generate with form-related description | 1. Enter description containing "form" keyword<br>2. Generate | Generates additional "Empty Required Fields" and "Invalid Input Data" test cases. | Description: `...fill out a form...` |

#### Negative Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG4-N001 | Generate with empty title | 1. Leave title empty<br>2. Fill description<br>3. Click "Generate Test Cases" | Button is disabled. No API call. | Title: ` `, Description: `Some description` |
| TC-AG4-N002 | Generate with empty description | 1. Fill title<br>2. Leave description empty<br>3. Click "Generate Test Cases" | Button is disabled. | Title: `Some title`, Description: ` ` |
| TC-AG4-N003 | Generate with both empty | 1. Leave title and description empty | Button is disabled. | Both empty |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-AG4-E001 | Generate with empty acceptance criteria | 1. Enter title and description<br>2. Leave criteria empty<br>3. Generate | Only happy path test case generated. | Criteria: empty |
| TC-AG4-E002 | Generate with many acceptance criteria | 1. Enter 20 acceptance criteria (one per line)<br>2. Generate | 21+ test cases generated (1 happy path + 20 criteria + contextual). | 20 lines of criteria |
| TC-AG4-E003 | Double-click generate button | 1. Fill form<br>2. Double-click "Generate Test Cases" | Button disabled after first click. Only one API call. | N/A |

---

### 6.5 Jira Push Integration

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-JIRA-P001 | Push test cases to Jira | 1. Generate test cases via Agent 4<br>2. Enter project key<br>3. Click "Push to Jira" | Success message: "Successfully prepared N test cases for Jira project ECOM". Jira issues listed with keys (ECOM-1000, ECOM-1001, ...), summaries, priorities. | Project Key: `ECOM` |
| TC-JIRA-P002 | Push with custom project key | 1. Generate test cases<br>2. Change project key to "SHOP"<br>3. Click "Push to Jira" | Jira keys use custom project: SHOP-1000, SHOP-1001, etc. | Project Key: `SHOP` |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-JIRA-E001 | Push to Jira without generating tests first | 1. On Agent 4 page without generating<br>2. Observe | Jira push section not visible (only appears after generation). | N/A |
| TC-JIRA-E002 | Push with empty project key | 1. Generate tests<br>2. Clear project key field<br>3. Click "Push to Jira" | API defaults to "ECOM" project key. | Project Key: empty |
| TC-JIRA-E003 | Double-click "Push to Jira" | 1. Click "Push to Jira" twice rapidly | Button disabled after first click ("Pushing..."). One API call made. | N/A |

---

## 7. Navigation & Layout

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-LAYOUT-P001 | Header displays on all pages | 1. Navigate to `/`, `/products`, `/cart`, `/checkout`, `/login`, `/register`, `/admin` | Sticky header visible on every page with ShopHub logo, nav links (Home, Products, Admin Dashboard), cart icon, Login, Register. | N/A |
| TC-LAYOUT-P002 | Footer displays on all pages | 1. Navigate to any page<br>2. Scroll to bottom | Footer shows 4 columns: ShopHub brand, Quick Links, Support, Legal. Copyright: "2026 ShopHub. All rights reserved." | N/A |
| TC-LAYOUT-P003 | ShopHub logo navigates to home | 1. On any page, click "ShopHub" logo in header | User navigated to `/` (Home page). | N/A |
| TC-LAYOUT-P004 | Header nav links work | 1. Click "Home" -> `/`<br>2. Click "Products" -> `/products`<br>3. Click "Admin Dashboard" -> `/admin` | Each link navigates to correct page. | N/A |
| TC-LAYOUT-P005 | Footer quick links work | 1. Click "Products" in footer -> `/products`<br>2. Click "Cart" -> `/cart`<br>3. Click "Admin" -> `/admin` | Each link navigates correctly. | N/A |

---

## 8. Responsive Design

#### Positive Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-RESP-P001 | Desktop layout (1280px+) | 1. View `/products` at desktop width | Product grid: 4 columns. Header nav fully visible. Sidebar visible in admin. | Viewport: 1280px |
| TC-RESP-P002 | Tablet layout (768px) | 1. View `/products` at tablet width | Product grid: 2 columns. Featured products: 2 columns. | Viewport: 768px |
| TC-RESP-P003 | Mobile layout (375px) | 1. View `/products` at mobile width | Product grid: 1 column. Featured products: 1 column. Cart/checkout forms stack vertically. | Viewport: 375px |
| TC-RESP-P004 | Checkout responsive layout | 1. View `/checkout` on mobile | Shipping form, payment form, and order summary stack vertically (single column). | Viewport: 375px |
| TC-RESP-P005 | Cart page responsive layout | 1. View `/cart` on mobile | Cart items and order summary stack vertically. | Viewport: 375px |

#### Edge Case Test Cases

| **Test Case ID** | **Description** | **Test Steps** | **Expected Result** | **Sample Test Data** |
|---|---|---|---|---|
| TC-RESP-E001 | Very narrow viewport | 1. Set viewport to 320px width<br>2. Navigate through app | Content does not overflow. All elements remain usable. | Viewport: 320px |
| TC-RESP-E002 | Very wide viewport | 1. Set viewport to 2560px<br>2. Navigate through app | Content constrained by max-width (7xl). Centered on page. | Viewport: 2560px |

---

## Test Case Summary

| **Module** | **Positive** | **Negative** | **Edge Case** | **Total** |
|---|---|---|---|---|
| User Registration | 4 | 7 | 6 | 17 |
| User Login | 3 | 6 | 4 | 13 |
| Auth Navigation | 4 | 0 | 0 | 4 |
| Home Page & Featured Products | 6 | 0 | 1 | 7 |
| Product Listing | 3 | 0 | 0 | 3 |
| Product Search | 6 | 2 | 4 | 12 |
| Category Filtering | 7 | 0 | 2 | 9 |
| Product Sorting | 4 | 0 | 2 | 6 |
| Product Detail | 5 | 3 | 4 | 12 |
| Products API | 5 | 2 | 3 | 10 |
| Add to Cart | 4 | 1 | 3 | 8 |
| Cart Page Display | 2 | 0 | 0 | 2 |
| Update Quantity | 3 | 1 | 3 | 7 |
| Remove from Cart | 3 | 0 | 0 | 3 |
| Clear Cart | 1 | 0 | 2 | 3 |
| Cart Summary & Pricing | 6 | 0 | 4 | 10 |
| Cart Badge | 3 | 0 | 0 | 3 |
| Cart API | 3 | 1 | 2 | 6 |
| Checkout Access | 1 | 1 | 0 | 2 |
| Shipping Address | 1 | 9 | 4 | 14 |
| Payment Information | 1 | 3 | 4 | 8 |
| Order Submission | 2 | 0 | 2 | 4 |
| Order Confirmation | 3 | 0 | 0 | 3 |
| Orders API | 3 | 0 | 3 | 6 |
| Dashboard Overview | 5 | 0 | 0 | 5 |
| Run All Tests | 1 | 0 | 2 | 3 |
| Test Run History | 5 | 0 | 2 | 7 |
| Lint Error History | 5 | 0 | 0 | 5 |
| Agents Overview | 4 | 0 | 0 | 4 |
| Agent 1: Code Analysis | 3 | 2 | 2 | 7 |
| Agent 2: Failure Diagnosis | 4 | 1 | 3 | 8 |
| Agent 4: Test Generator | 6 | 3 | 3 | 12 |
| Jira Push | 2 | 0 | 3 | 5 |
| Navigation & Layout | 5 | 0 | 0 | 5 |
| Responsive Design | 5 | 0 | 2 | 7 |
| **GRAND TOTAL** | ****127**** | ****42**** | ****70**** | ****239**** |

---

*Document generated based on the ShopHub Ecommerce Portal Business Requirement Document v1.0.*
