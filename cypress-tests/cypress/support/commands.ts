// Cypress Custom Commands - Converted from Playwright Page Objects

// Demo accounts
const DEMO_ACCOUNTS = {
  admin: { email: 'admin@loanapp.com', password: 'admin123' },
  officer: { email: 'officer@loanapp.com', password: 'officer123' },
};

// ==================== Authentication Commands ====================

Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('input[type="email"]').clear().type(email);
  cy.get('input[type="password"]').clear().type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard');
});

Cypress.Commands.add('loginAsAdmin', () => {
  cy.login(DEMO_ACCOUNTS.admin.email, DEMO_ACCOUNTS.admin.password);
});

Cypress.Commands.add('loginAsOfficer', () => {
  cy.login(DEMO_ACCOUNTS.officer.email, DEMO_ACCOUNTS.officer.password);
});

Cypress.Commands.add('logout', () => {
  cy.contains('button', 'Logout').should('be.visible').click();
  cy.url().should('include', '/login');
});

Cypress.Commands.add('register', (userData) => {
  cy.visit('/register');
  cy.get('input[name="firstName"]').type(userData.firstName);
  cy.get('input[name="lastName"]').type(userData.lastName);
  cy.get('input[name="email"]').type(userData.email);
  cy.get('input[name="password"]').type(userData.password);
  cy.get('input[name="confirmPassword"]').type(userData.password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard');
});

Cypress.Commands.add('registerTestUser', () => {
  const timestamp = Date.now();
  const userData = {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser${timestamp}@example.com`,
    password: 'Test123!@#',
  };
  cy.register(userData);
  return cy.wrap({ email: userData.email, password: userData.password });
});

// ==================== Loan Application Commands ====================

Cypress.Commands.add('applyForLoan', (loanData) => {
  cy.visit('/loans/new');
  
  // Select loan type by clicking on the card (not a dropdown)
  const loanTypeMap: Record<string, string> = {
    personal: 'Personal Loan',
    home: 'Home Loan',
    auto: 'Auto Loan',
  };
  cy.contains('div.cursor-pointer', loanTypeMap[loanData.loanType]).first().click();
  
  // Fill loan amount
  cy.get('input[placeholder="Enter amount"]').clear().type(loanData.amount);
  
  // Select loan term from dropdown
  cy.get('[role="combobox"]').filter(':contains("Select term"), :contains("months")').first().click();
  cy.get('[role="option"]').contains(new RegExp(`^${loanData.term} months`)).click();
  
  // Fill purpose
  cy.get('textarea[placeholder*="Describe what you plan"]').type(loanData.purpose);
  
  // Fill monthly income
  cy.get('input[placeholder="Enter monthly income"]').clear().type(loanData.monthlyIncome);
  
  // Select employment status
  cy.get('[role="combobox"]').filter(':contains("Select status"), :contains("Employed"), :contains("Self-Employed")').click();
  // Use exact match for employment status
  cy.get('[role="option"]').contains(new RegExp(`^${loanData.employmentStatus}$`, 'i')).click();
  
  // Fill employer
  cy.get('input[placeholder="Enter employer name"]').type(loanData.employer);
  
  // Submit
  cy.contains('button', 'Submit Application').click();
  
  // Wait for redirect to loan detail page
  cy.url().should('match', /\/loans\/[a-f0-9-]+$/, { timeout: 15000 });
});

// ==================== Loan Officer Commands ====================

Cypress.Commands.add('confirmDialog', () => {
  cy.get('button').contains('Confirm').should('be.visible').and('not.be.disabled').click();
  cy.wait(500);
});

Cypress.Commands.add('startReview', () => {
  cy.contains('button', 'Start Review').click();
  cy.confirmDialog();
});

Cypress.Commands.add('runCreditCheck', () => {
  cy.contains('button', 'Run Credit Check').click();
  cy.confirmDialog();
});

Cypress.Commands.add('approveLoan', (notes?: string) => {
  cy.contains('button', /Approve/).click();
  if (notes) {
    cy.get('textarea').first().type(notes);
  }
  cy.confirmDialog();
});

Cypress.Commands.add('rejectLoan', (reason = 'Loan application rejected due to insufficient documentation') => {
  cy.contains('button', /Reject/).click();
  // Fill required rejection reason
  cy.get('textarea').first().should('be.visible').type(reason);
  cy.confirmDialog();
});

Cypress.Commands.add('disburseLoan', () => {
  cy.contains('button', /Disburse|Mark as Disbursed/).click();
  cy.confirmDialog();
});

// ==================== Utility Commands ====================

Cypress.Commands.add('clearBrowserState', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});

Cypress.Commands.add('verifyStatus', (status: string) => {
  cy.contains(new RegExp(status, 'i')).should('be.visible');
});
