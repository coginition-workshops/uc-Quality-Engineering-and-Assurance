import { Page } from '@playwright/test';

/**
 * Test Helper Utilities
 * Common functions used across test suites
 */

/**
 * Generate unique email for test user
 */
export function generateTestEmail(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(7);
  return `testuser_${timestamp}_${random}@example.com`;
}

/**
 * Generate test user data
 */
export function generateTestUser() {
  return {
    firstName: 'Test',
    lastName: 'User',
    email: generateTestEmail(),
    phone: '+1 555 123 4567',
    address: '123 Test Street, Test City',
    password: 'testpass123',
    confirmPassword: 'testpass123',
  };
}

/**
 * Generate loan application data
 */
export function generateLoanData(type: 'personal' | 'home' | 'auto' = 'personal') {
  const amounts = {
    personal: '15000',
    home: '250000',
    auto: '35000',
  };

  const terms = {
    personal: '36',
    home: '360',
    auto: '60',
  };

  return {
    type,
    amount: amounts[type],
    termMonths: terms[type],
    purpose: `Test ${type} loan application`,
    monthlyIncome: '5000',
    employmentStatus: 'Employed',
    employerName: 'Test Company Inc.',
  };
}

/**
 * Wait for API response
 */
export async function waitForApiResponse(page: Page, urlPattern: string | RegExp): Promise<void> {
  await page.waitForResponse(
    (response) => {
      const url = response.url();
      if (typeof urlPattern === 'string') {
        return url.includes(urlPattern);
      }
      return urlPattern.test(url);
    },
    { timeout: 10000 }
  );
}

/**
 * Clear local storage and cookies
 */
export async function clearBrowserState(page: Page): Promise<void> {
  // Navigate to the app first to have access to localStorage
  await page.goto('http://localhost:5173/login');
  await page.waitForLoadState('domcontentloaded');
  
  // Clear storage
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
  await page.context().clearCookies();
}

/**
 * Demo account credentials
 */
export const DEMO_ACCOUNTS = {
  admin: {
    email: 'admin@loanapp.com',
    password: 'admin123',
  },
  officer: {
    email: 'officer@loanapp.com',
    password: 'officer123',
  },
};

/**
 * Loan status workflow
 */
export const LOAN_STATUSES = {
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  CREDIT_CHECK: 'credit_check',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  DISBURSED: 'disbursed',
};

/**
 * Interest rates by loan type
 */
export const INTEREST_RATES = {
  personal: 12.5,
  home: 7.5,
  auto: 9.0,
};
