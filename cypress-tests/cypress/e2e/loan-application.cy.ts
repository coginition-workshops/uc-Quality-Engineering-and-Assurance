/**
 * Loan Application Test Suite - Cypress
 * Converted from Playwright tests
 * Tests loan application submission and validation
 */

// Test data generators
const generateLoanData = (type: 'personal' | 'home' | 'auto') => ({
  loanType: type,
  amount: '15000',
  term: type === 'home' ? '360' : '36',
  purpose: `Test ${type} loan application`,
  monthlyIncome: '5000',
  employmentStatus: 'Employed',
  employer: 'Test Company Inc.',
});

describe('Loan Application - Applicant Flow', () => {
  beforeEach(() => {
    cy.clearBrowserState();
    cy.registerTestUser();
  });

  it('should navigate to new loan page from dashboard', () => {
    cy.visit('/dashboard');
    cy.contains('Loan Applications').click();
    cy.url().should('include', '/loans');
    cy.contains(/New Loan|Apply/i).click();
    cy.url().should('include', '/loans/new');
  });

  it('should display loan application form correctly', () => {
    cy.visit('/loans/new');
    cy.contains(/New Loan Application|Apply for a Loan/i).should('be.visible');
    // Loan type cards should be visible
    cy.contains('Personal Loan').should('be.visible');
    cy.contains('Home Loan').should('be.visible');
    cy.contains('Auto Loan').should('be.visible');
    cy.get('input[placeholder="Enter amount"]').should('be.visible');
    cy.get('textarea[placeholder*="Describe what you plan"]').should('be.visible');
  });

  it('should submit personal loan application successfully', () => {
    cy.applyForLoan(generateLoanData('personal'));
    cy.url().should('match', /\/loans\/[a-f0-9-]+$/);
    cy.contains(/Personal.*Loan|Loan Application/i).should('be.visible');
    cy.verifyStatus('submitted');
  });

  it('should submit home loan application successfully', () => {
    cy.applyForLoan(generateLoanData('home'));
    cy.url().should('match', /\/loans\/[a-f0-9-]+$/);
    cy.contains(/Home.*Loan|Loan Application/i).should('be.visible');
    cy.verifyStatus('submitted');
  });

  it('should submit auto loan application successfully', () => {
    cy.applyForLoan(generateLoanData('auto'));
    cy.url().should('match', /\/loans\/[a-f0-9-]+$/);
    cy.contains(/Auto.*Loan|Loan Application/i).should('be.visible');
    cy.verifyStatus('submitted');
  });

  it('should calculate and display monthly payment', () => {
    cy.visit('/loans/new');
    
    // Select personal loan by clicking the card
    cy.contains('div.cursor-pointer', 'Personal Loan').first().click();
    
    // Fill amount
    cy.get('input[placeholder="Enter amount"]').clear().type('10000');
    
    // Select term
    cy.get('[role="combobox"]').filter(':contains("Select term"), :contains("months")').first().click();
    cy.get('[role="option"]').contains(/^36 months/).click();
    
    // Monthly payment should be calculated and displayed
    cy.contains(/Monthly Payment|Estimated Monthly Payment/i).should('be.visible');
    cy.contains(/\$[\d,]+/).should('be.visible');
  });

  it('should view submitted loan in loan list', () => {
    cy.applyForLoan(generateLoanData('personal'));
    cy.visit('/loans');
    cy.get('table tbody tr').should('have.length.at.least', 1);
    cy.contains('$15,000').should('be.visible');
  });

  it('should view loan details from list', () => {
    cy.applyForLoan(generateLoanData('personal'));
    cy.visit('/loans');
    cy.get('table tbody tr').first().click();
    cy.url().should('match', /\/loans\/[a-f0-9-]+$/);
    cy.contains(/Loan Details|Loan Application/i).should('be.visible');
  });
});

describe('Loan Application - Validation', () => {
  beforeEach(() => {
    cy.clearBrowserState();
    cy.registerTestUser();
  });

  it('should require loan amount', () => {
    cy.visit('/loans/new');
    
    // Select loan type by clicking the card
    cy.contains('div.cursor-pointer', 'Personal Loan').first().click();
    
    // Select term
    cy.get('[role="combobox"]').filter(':contains("Select term"), :contains("months")').first().click();
    cy.get('[role="option"]').contains(/^36 months/).click();
    
    // Fill other fields but leave amount empty
    cy.get('textarea[placeholder*="Describe what you plan"]').type('Test purpose');
    cy.get('input[placeholder="Enter monthly income"]').type('5000');
    cy.get('[role="combobox"]').filter(':contains("Select status"), :contains("Employed")').click();
    cy.get('[role="option"]').contains(/^Employed$/i).click();
    cy.get('input[placeholder="Enter employer name"]').type('Test Company');
    
    // Try to submit
    cy.contains('button', 'Submit Application').click();
    
    // Should stay on form or show validation error
    cy.url().should('include', '/loans/new');
  });

  it('should require loan term selection', () => {
    cy.visit('/loans/new');
    
    // Select loan type by clicking the card
    cy.contains('div.cursor-pointer', 'Personal Loan').first().click();
    
    // Fill amount but skip term
    cy.get('input[placeholder="Enter amount"]').type('15000');
    cy.get('textarea[placeholder*="Describe what you plan"]').type('Test purpose');
    cy.get('input[placeholder="Enter monthly income"]').type('5000');
    cy.get('[role="combobox"]').filter(':contains("Select status"), :contains("Employed")').click();
    cy.get('[role="option"]').contains(/^Employed$/i).click();
    cy.get('input[placeholder="Enter employer name"]').type('Test Company');
    
    // Try to submit
    cy.contains('button', 'Submit Application').click();
    
    // Should stay on form or show validation error
    cy.url().should('include', '/loans/new');
  });
});

describe('Loan Application - Different Loan Types', () => {
  beforeEach(() => {
    cy.clearBrowserState();
    cy.registerTestUser();
  });

  it('should apply correct interest rate for personal loan (12.5%)', () => {
    cy.applyForLoan(generateLoanData('personal'));
    cy.contains('12.5%').should('be.visible');
  });

  it('should apply correct interest rate for home loan (7.5%)', () => {
    cy.applyForLoan(generateLoanData('home'));
    cy.contains('7.5%').should('be.visible');
  });

  it('should apply correct interest rate for auto loan (9.0%)', () => {
    cy.applyForLoan(generateLoanData('auto'));
    cy.contains(/9\.?0?%/).should('be.visible');
  });
});
