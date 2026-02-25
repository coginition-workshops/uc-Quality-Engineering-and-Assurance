// Cypress E2E Support File
import './commands';

// Prevent TypeScript errors for custom commands
declare global {
  namespace Cypress {
    interface Chainable {
      // Authentication commands
      login(email: string, password: string): Chainable<void>;
      loginAsAdmin(): Chainable<void>;
      loginAsOfficer(): Chainable<void>;
      logout(): Chainable<void>;
      register(userData: {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
      }): Chainable<void>;
      registerTestUser(): Chainable<{ email: string; password: string }>;
      
      // Loan application commands
      applyForLoan(loanData: {
        loanType: 'personal' | 'home' | 'auto';
        amount: string;
        term: string;
        purpose: string;
        monthlyIncome: string;
        employmentStatus: string;
        employer: string;
      }): Chainable<void>;
      
      // Loan officer commands
      startReview(): Chainable<void>;
      runCreditCheck(): Chainable<void>;
      approveLoan(notes?: string): Chainable<void>;
      rejectLoan(reason?: string): Chainable<void>;
      disburseLoan(): Chainable<void>;
      confirmDialog(): Chainable<void>;
      
      // Utility commands
      clearBrowserState(): Chainable<void>;
      verifyStatus(status: string): Chainable<void>;
    }
  }
}

// Hide fetch/XHR requests from command log for cleaner output
const app = window.top;
if (app && !app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}
