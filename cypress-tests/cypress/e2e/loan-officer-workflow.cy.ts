/**
 * Loan Officer Workflow Test Suite - Cypress
 * Converted from Playwright tests
 * Tests loan review, approval, and rejection workflows
 */

// Test data generator
const generateLoanData = (type: 'personal' | 'home' | 'auto') => ({
  loanType: type,
  amount: '15000',
  term: type === 'home' ? '360' : '36',
  purpose: `Test ${type} loan application`,
  monthlyIncome: '5000',
  employmentStatus: 'Employed',
  employer: 'Test Company Inc.',
});

describe('Loan Officer - View and Review Loans', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should see all loan applications as loan officer', () => {
    // First, create a loan as applicant
    cy.registerTestUser();
    cy.applyForLoan(generateLoanData('personal'));
    cy.logout();

    // Login as loan officer
    cy.loginAsOfficer();
    cy.visit('/loans');
    cy.get('table tbody tr').should('have.length.at.least', 1);
  });

  it('should view loan details and see action buttons', () => {
    // Create a loan as applicant
    cy.registerTestUser();
    cy.applyForLoan(generateLoanData('personal'));
    
    // Get the loan URL
    cy.url().then((url) => {
      const loanId = url.split('/').pop();
      cy.logout();

      // Login as loan officer
      cy.loginAsOfficer();
      cy.visit(`/loans/${loanId}`);
      
      // Verify action buttons are visible
      cy.contains('button', 'Start Review').should('be.visible');
    });
  });
});

describe('Loan Officer - Approval Workflow', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should complete full approval workflow: submitted -> under_review -> credit_check -> approved', () => {
    // Create a loan as applicant
    cy.registerTestUser();
    cy.applyForLoan(generateLoanData('personal'));
    
    cy.url().then((url) => {
      const loanId = url.split('/').pop();
      
      // Verify initial status
      cy.verifyStatus('submitted');
      cy.logout();

      // Login as loan officer
      cy.loginAsOfficer();
      cy.visit(`/loans/${loanId}`);

      // Step 1: Start Review
      cy.startReview();
      cy.verifyStatus('under review');

      // Step 2: Run Credit Check
      cy.runCreditCheck();
      cy.verifyStatus('credit check');

      // Step 3: Approve Loan
      cy.approveLoan();
      cy.verifyStatus('approved');
    });
  });

  it('should disburse approved loan', () => {
    // Create a loan as applicant
    cy.registerTestUser();
    cy.applyForLoan(generateLoanData('personal'));
    
    cy.url().then((url) => {
      const loanId = url.split('/').pop();
      cy.logout();

      // Login as officer and process loan
      cy.loginAsOfficer();
      cy.visit(`/loans/${loanId}`);

      // Process through workflow
      cy.startReview();
      cy.runCreditCheck();
      cy.approveLoan();

      // Disburse
      cy.disburseLoan();
      cy.verifyStatus('disbursed');
    });
  });
});

describe('Loan Officer - Rejection Workflow', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should reject loan application', () => {
    // Create a loan as applicant
    cy.registerTestUser();
    cy.applyForLoan(generateLoanData('personal'));
    
    cy.url().then((url) => {
      const loanId = url.split('/').pop();
      cy.logout();

      // Login as loan officer
      cy.loginAsOfficer();
      cy.visit(`/loans/${loanId}`);

      // Reject the loan
      cy.rejectLoan();
      cy.verifyStatus('rejected');
    });
  });

  it('should reject loan after review', () => {
    // Create a loan
    cy.registerTestUser();
    cy.applyForLoan(generateLoanData('personal'));
    
    cy.url().then((url) => {
      const loanId = url.split('/').pop();
      cy.logout();

      // Login as officer
      cy.loginAsOfficer();
      cy.visit(`/loans/${loanId}`);

      // Start review then reject
      cy.startReview();
      cy.rejectLoan();
      cy.verifyStatus('rejected');
    });
  });
});

describe('Loan Officer - Dashboard Statistics', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should display loan statistics on dashboard', () => {
    cy.loginAsOfficer();
    cy.visit('/dashboard');
    
    // Verify statistics cards are visible
    cy.contains('Total Applications').should('be.visible');
    cy.contains('Pending Review').should('be.visible');
    cy.contains('Total Loan Amount').should('be.visible');
    cy.contains('Approved Amount').should('be.visible');
  });

  it('should access reports page', () => {
    cy.loginAsOfficer();
    cy.contains('Reports').click();
    cy.url().should('include', '/reports');
  });
});
