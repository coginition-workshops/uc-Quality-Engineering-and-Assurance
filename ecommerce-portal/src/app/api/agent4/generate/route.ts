import { NextResponse } from "next/server";

interface TestStep {
  step: string;
  expected: string;
}

interface TestCase {
  id: string;
  title: string;
  objective: string;
  type: "positive" | "negative" | "edge";
  priority: "high" | "medium" | "low";
  preconditions: string;
  steps: TestStep[];
  tags: string[];
}

const FEATURE_PATTERNS: Record<string, { keywords: string[]; domain: string }> = {
  login: { keywords: ["login", "sign in", "authenticate", "credentials", "password", "username", "email"], domain: "authentication" },
  registration: { keywords: ["register", "sign up", "create account", "new user", "onboard"], domain: "user-management" },
  search: { keywords: ["search", "find", "filter", "query", "lookup", "browse"], domain: "search" },
  cart: { keywords: ["cart", "add to cart", "basket", "shopping cart", "remove from cart", "update cart"], domain: "shopping-cart" },
  checkout: { keywords: ["checkout", "payment", "order", "purchase", "buy", "billing", "shipping"], domain: "checkout" },
  product: { keywords: ["product", "item", "catalog", "detail", "view product", "listing", "inventory"], domain: "product" },
  profile: { keywords: ["profile", "account", "settings", "preferences", "edit profile", "my account"], domain: "user-profile" },
  notification: { keywords: ["notification", "alert", "email", "sms", "push notification", "remind"], domain: "notifications" },
  admin: { keywords: ["admin", "dashboard", "manage", "moderate", "report", "analytics"], domain: "admin" },
  wishlist: { keywords: ["wishlist", "favorite", "save for later", "bookmark", "like"], domain: "wishlist" },
};

function detectFeatures(story: string): string[] {
  const lowerStory = story.toLowerCase();
  const detected: string[] = [];
  for (const [feature, config] of Object.entries(FEATURE_PATTERNS)) {
    if (config.keywords.some((kw) => lowerStory.includes(kw))) {
      detected.push(feature);
    }
  }
  return detected.length > 0 ? detected : ["general"];
}

function extractActorAndAction(story: string): { actor: string; action: string; benefit: string } {
  const asAMatch = story.match(/as\s+(?:a|an)\s+([^,]+),?\s*i\s+want\s+(?:to\s+)?(.+?)(?:\s+so\s+that\s+(.+))?$/i);
  if (asAMatch) {
    return {
      actor: asAMatch[1].trim(),
      action: asAMatch[2].trim().replace(/\s+so\s+that\s+.+$/i, ""),
      benefit: asAMatch[3]?.trim() || "",
    };
  }
  const iWantMatch = story.match(/i\s+want\s+(?:to\s+)?(.+?)(?:\s+so\s+that\s+(.+))?$/i);
  if (iWantMatch) {
    return {
      actor: "user",
      action: iWantMatch[1].trim().replace(/\s+so\s+that\s+.+$/i, ""),
      benefit: iWantMatch[2]?.trim() || "",
    };
  }
  return { actor: "user", action: story.trim(), benefit: "" };
}

function generatePositiveTests(storyIndex: number, parsed: { actor: string; action: string; benefit: string }, features: string[]): TestCase[] {
  const tests: TestCase[] = [];
  const baseId = `TC-${storyIndex}`;

  tests.push({
    id: `${baseId}-P1`,
    title: `Verify ${parsed.actor} can ${parsed.action} successfully`,
    objective: `Validate that a ${parsed.actor} is able to ${parsed.action} under normal conditions${parsed.benefit ? ` so that ${parsed.benefit}` : ""}.`,
    type: "positive",
    priority: "high",
    preconditions: `${parsed.actor} has access to the application. All required data/services are available.`,
    steps: [
      { step: `Navigate to the relevant page for: ${parsed.action}`, expected: "Page loads successfully with all elements visible" },
      { step: `Perform the action: ${parsed.action} with valid inputs`, expected: "Action is accepted and processed without errors" },
      { step: "Verify the expected outcome", expected: `The ${parsed.action} completes successfully and the user sees confirmation` },
    ],
    tags: [...features, "positive", "smoke"],
  });

  if (features.includes("login") || features.includes("registration")) {
    tests.push({
      id: `${baseId}-P2`,
      title: `Verify ${parsed.action} with all required fields filled`,
      objective: `Ensure the form accepts valid data for all required fields during ${parsed.action}.`,
      type: "positive",
      priority: "high",
      preconditions: `${parsed.actor} is on the ${features[0]} page.`,
      steps: [
        { step: "Fill in all required fields with valid data", expected: "Fields accept the input without validation errors" },
        { step: "Submit the form", expected: "Form is submitted successfully" },
        { step: "Verify success message or redirect", expected: "User sees a success confirmation or is redirected to the expected page" },
      ],
      tags: [...features, "positive", "form-validation"],
    });
  }

  if (features.includes("search")) {
    tests.push({
      id: `${baseId}-P2`,
      title: `Verify search returns relevant results for valid query`,
      objective: `Ensure the search functionality returns accurate and relevant results when a valid search term is entered.`,
      type: "positive",
      priority: "high",
      preconditions: "Application has searchable data. User is on a page with search functionality.",
      steps: [
        { step: "Enter a valid search term that matches existing items", expected: "Search input accepts the text" },
        { step: "Execute the search (click search or press Enter)", expected: "Search results are displayed" },
        { step: "Verify the results contain items matching the search term", expected: "All displayed results are relevant to the search query" },
      ],
      tags: [...features, "positive", "functional"],
    });
  }

  if (features.includes("cart")) {
    tests.push({
      id: `${baseId}-P2`,
      title: `Verify item can be added to cart and cart updates correctly`,
      objective: `Ensure products can be added to the shopping cart and the cart count/total updates.`,
      type: "positive",
      priority: "high",
      preconditions: "User is browsing products. At least one product is available.",
      steps: [
        { step: "Select a product and click 'Add to Cart'", expected: "Item is added to the cart" },
        { step: "Verify cart icon/counter updates", expected: "Cart counter increments by 1" },
        { step: "Open the cart and verify the item appears", expected: "The added product appears in the cart with correct details and price" },
      ],
      tags: [...features, "positive", "functional"],
    });
  }

  if (features.includes("checkout")) {
    tests.push({
      id: `${baseId}-P2`,
      title: `Verify checkout completes with valid payment details`,
      objective: `Ensure the checkout flow completes successfully when valid shipping and payment details are provided.`,
      type: "positive",
      priority: "high",
      preconditions: "User has items in the cart. Payment gateway is available.",
      steps: [
        { step: "Navigate to checkout from the cart", expected: "Checkout page loads with order summary" },
        { step: "Fill in valid shipping information", expected: "Shipping form accepts the data" },
        { step: "Enter valid payment details and confirm order", expected: "Order is placed successfully with confirmation number" },
      ],
      tags: [...features, "positive", "e2e"],
    });
  }

  if (features.includes("product")) {
    tests.push({
      id: `${baseId}-P2`,
      title: `Verify product details are displayed correctly`,
      objective: `Ensure the product detail page shows all relevant information including name, price, description, and images.`,
      type: "positive",
      priority: "high",
      preconditions: "At least one product exists in the catalog.",
      steps: [
        { step: "Navigate to a product listing page", expected: "Products are displayed with thumbnails and basic info" },
        { step: "Click on a product to view details", expected: "Product detail page loads" },
        { step: "Verify all product information is displayed (name, price, description, image)", expected: "All fields are populated with correct data" },
      ],
      tags: [...features, "positive", "ui"],
    });
  }

  return tests;
}

function generateNegativeTests(storyIndex: number, parsed: { actor: string; action: string; benefit: string }, features: string[]): TestCase[] {
  const tests: TestCase[] = [];
  const baseId = `TC-${storyIndex}`;

  tests.push({
    id: `${baseId}-N1`,
    title: `Verify error handling when ${parsed.action} with invalid data`,
    objective: `Validate that the system properly handles and displays errors when invalid data is provided during ${parsed.action}.`,
    type: "negative",
    priority: "high",
    preconditions: `${parsed.actor} is on the relevant page for ${parsed.action}.`,
    steps: [
      { step: "Attempt the action with empty/missing required fields", expected: "Validation errors are displayed for missing fields" },
      { step: "Attempt the action with invalid format data", expected: "Appropriate error messages indicate the invalid fields" },
      { step: "Verify the system does not proceed with invalid data", expected: "No partial or corrupted data is saved/processed" },
    ],
    tags: [...features, "negative", "validation"],
  });

  if (features.includes("login")) {
    tests.push({
      id: `${baseId}-N2`,
      title: `Verify login fails with incorrect credentials`,
      objective: `Ensure the system rejects login attempts with wrong username/password combinations.`,
      type: "negative",
      priority: "high",
      preconditions: "User is on the login page. A valid account exists.",
      steps: [
        { step: "Enter a valid username with an incorrect password", expected: "Login fails with an error message" },
        { step: "Enter an invalid username with any password", expected: "Login fails with an error message" },
        { step: "Verify the error message does not reveal which field is incorrect", expected: "Generic error message like 'Invalid credentials' is shown" },
      ],
      tags: [...features, "negative", "security"],
    });
  }

  if (features.includes("search")) {
    tests.push({
      id: `${baseId}-N2`,
      title: `Verify search handles no results gracefully`,
      objective: `Ensure the search displays a user-friendly message when no matching results are found.`,
      type: "negative",
      priority: "medium",
      preconditions: "User is on a page with search functionality.",
      steps: [
        { step: "Enter a search term that matches no items (e.g., random string)", expected: "Search executes without error" },
        { step: "Verify 'no results' message is displayed", expected: "A friendly message indicates no matching items were found" },
        { step: "Verify search suggestions or alternatives are offered", expected: "The page suggests trying different keywords or shows related items" },
      ],
      tags: [...features, "negative", "ux"],
    });
  }

  if (features.includes("checkout")) {
    tests.push({
      id: `${baseId}-N2`,
      title: `Verify checkout fails with invalid payment information`,
      objective: `Ensure the system rejects checkout when invalid card numbers, expired cards, or incomplete payment data is entered.`,
      type: "negative",
      priority: "high",
      preconditions: "User has items in cart and is on the checkout page.",
      steps: [
        { step: "Enter an invalid credit card number (e.g., 0000-0000-0000-0000)", expected: "Card validation error is shown" },
        { step: "Enter an expired card date", expected: "Expiry date validation error is shown" },
        { step: "Submit with missing CVV", expected: "CVV is required error is shown and order is not placed" },
      ],
      tags: [...features, "negative", "payment"],
    });
  }

  if (features.includes("cart")) {
    tests.push({
      id: `${baseId}-N2`,
      title: `Verify checkout is blocked with an empty cart`,
      objective: `Ensure users cannot proceed to checkout without having items in their shopping cart.`,
      type: "negative",
      priority: "medium",
      preconditions: "User is logged in. Cart is empty.",
      steps: [
        { step: "Navigate to the cart page with no items", expected: "Cart page shows empty state message" },
        { step: "Attempt to click checkout/proceed button", expected: "Checkout button is disabled or clicking it shows a warning" },
        { step: "Verify no order can be placed", expected: "User cannot reach the payment page without cart items" },
      ],
      tags: [...features, "negative", "cart-validation"],
    });
  }

  return tests;
}

function generateEdgeTests(storyIndex: number, parsed: { actor: string; action: string; benefit: string }, features: string[]): TestCase[] {
  const tests: TestCase[] = [];
  const baseId = `TC-${storyIndex}`;

  tests.push({
    id: `${baseId}-E1`,
    title: `Verify ${parsed.action} behavior under boundary conditions`,
    objective: `Validate system behavior when ${parsed.action} is attempted with boundary/extreme values.`,
    type: "edge",
    priority: "medium",
    preconditions: `${parsed.actor} has access to the application.`,
    steps: [
      { step: "Attempt the action with minimum allowed input values", expected: "System accepts minimum valid input" },
      { step: "Attempt the action with maximum allowed input values", expected: "System accepts maximum valid input or shows appropriate limit message" },
      { step: "Attempt the action with special characters in text fields", expected: "Special characters are handled properly (escaped or rejected with message)" },
    ],
    tags: [...features, "edge", "boundary"],
  });

  if (features.includes("search")) {
    tests.push({
      id: `${baseId}-E2`,
      title: `Verify search with special characters and very long queries`,
      objective: `Ensure search handles edge cases like SQL injection attempts, XSS payloads, and extremely long search strings.`,
      type: "edge",
      priority: "medium",
      preconditions: "User is on a page with search functionality.",
      steps: [
        { step: "Enter special characters in search: <script>alert('xss')</script>", expected: "Input is sanitized; no script execution occurs" },
        { step: "Enter a very long search string (500+ characters)", expected: "Search handles gracefully (truncates or shows max length error)" },
        { step: "Enter SQL-like syntax: ' OR 1=1 --", expected: "Input is sanitized; no database errors occur" },
      ],
      tags: [...features, "edge", "security"],
    });
  }

  if (features.includes("cart")) {
    tests.push({
      id: `${baseId}-E2`,
      title: `Verify cart behavior with maximum quantity and concurrent modifications`,
      objective: `Ensure the cart handles extreme quantities and simultaneous updates correctly.`,
      type: "edge",
      priority: "medium",
      preconditions: "User has access to the cart. Products are available.",
      steps: [
        { step: "Add the same product multiple times rapidly", expected: "Cart quantity updates correctly without duplicates" },
        { step: "Set quantity to maximum allowed value (e.g., 999)", expected: "System enforces max quantity limit or accepts it" },
        { step: "Set quantity to 0", expected: "Item is removed from cart or minimum of 1 is enforced" },
      ],
      tags: [...features, "edge", "cart-limits"],
    });
  }

  if (features.includes("login") || features.includes("registration")) {
    tests.push({
      id: `${baseId}-E2`,
      title: `Verify ${features[0]} with boundary-length credentials`,
      objective: `Ensure the system handles very short and very long usernames/passwords correctly.`,
      type: "edge",
      priority: "medium",
      preconditions: `User is on the ${features[0]} page.`,
      steps: [
        { step: "Enter a 1-character username/email", expected: "Validation error for minimum length" },
        { step: "Enter a 255-character username/email", expected: "System either accepts or shows max length error" },
        { step: "Enter a password with only spaces", expected: "Validation rejects whitespace-only passwords" },
      ],
      tags: [...features, "edge", "boundary", "security"],
    });
  }

  return tests;
}

function generateTestCases(userStories: string): TestCase[] {
  const stories = userStories
    .split(/\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const allTests: TestCase[] = [];

  for (let i = 0; i < stories.length; i++) {
    const story = stories[i];
    const features = detectFeatures(story);
    const parsed = extractActorAndAction(story);
    const storyIdx = i + 1;

    const positiveTests = generatePositiveTests(storyIdx, parsed, features);
    const negativeTests = generateNegativeTests(storyIdx, parsed, features);
    const edgeTests = generateEdgeTests(storyIdx, parsed, features);

    allTests.push(...positiveTests, ...negativeTests, ...edgeTests);
  }

  const uniqueIds = new Set<string>();
  return allTests.map((tc, idx) => {
    if (uniqueIds.has(tc.id)) {
      tc.id = `${tc.id}-${idx}`;
    }
    uniqueIds.add(tc.id);
    return tc;
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userStories } = body as { userStories: string };

    if (!userStories || userStories.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "User stories are required" },
        { status: 400 }
      );
    }

    const testCases = generateTestCases(userStories);

    const storyLines = userStories.split(/\n/).filter((s: string) => s.trim().length > 0);

    return NextResponse.json({
      success: true,
      testCases,
      summary: {
        totalStories: storyLines.length,
        totalTestCases: testCases.length,
        positive: testCases.filter((tc) => tc.type === "positive").length,
        negative: testCases.filter((tc) => tc.type === "negative").length,
        edge: testCases.filter((tc) => tc.type === "edge").length,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to generate test cases" },
      { status: 500 }
    );
  }
}
