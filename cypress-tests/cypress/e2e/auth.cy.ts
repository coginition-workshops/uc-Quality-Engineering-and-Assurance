/**
 * Authentication Test Suite - Cypress
 * Converted from Playwright tests
 * Tests login, registration, and logout functionality
 */

describe('Authentication - Login', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should display login page correctly', () => {
    cy.visit('/login');
    cy.contains('Welcome Back').should('be.visible');
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible');
  });

  it('should login successfully as admin', () => {
    cy.loginAsAdmin();
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });

  it('should login successfully as loan officer', () => {
    cy.loginAsOfficer();
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });

  it('should show error for invalid credentials', () => {
    cy.visit('/login');
    cy.get('input[type="email"]').type('invalid@example.com');
    cy.get('input[type="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();
    cy.contains(/invalid|error|incorrect/i).should('be.visible');
  });

  it('should show error for empty email', () => {
    cy.visit('/login');
    cy.get('input[type="password"]').type('somepassword');
    cy.get('button[type="submit"]').click();
    // Form validation should prevent submission or show error
    cy.url().should('include', '/login');
  });

  it('should navigate to registration page', () => {
    cy.visit('/login');
    cy.contains('Register here').click();
    cy.url().should('include', '/register');
  });

  it('should redirect authenticated user to dashboard', () => {
    cy.loginAsOfficer();
    cy.visit('/login');
    cy.url().should('include', '/dashboard');
  });
});

describe('Authentication - Registration', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should display registration page correctly', () => {
    cy.visit('/register');
    cy.contains(/Create.*Account|Register/i).should('be.visible');
    cy.get('input[name="firstName"]').should('be.visible');
    cy.get('input[name="lastName"]').should('be.visible');
    cy.get('input[name="email"]').should('be.visible');
    cy.get('input[name="password"]').should('be.visible');
    cy.get('input[name="confirmPassword"]').should('be.visible');
  });

  it('should register new user successfully', () => {
    cy.registerTestUser();
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });

  it('should show error for mismatched passwords', () => {
    cy.visit('/register');
    cy.get('input[name="firstName"]').type('Test');
    cy.get('input[name="lastName"]').type('User');
    cy.get('input[name="email"]').type(`test${Date.now()}@example.com`);
    cy.get('input[name="password"]').type('Password123!');
    cy.get('input[name="confirmPassword"]').type('DifferentPassword123!');
    cy.get('button[type="submit"]').click();
    cy.contains(/match|mismatch/i).should('be.visible');
  });

  it('should show error for duplicate email', () => {
    // First register a user
    const email = `duplicate${Date.now()}@example.com`;
    cy.register({
      firstName: 'Test',
      lastName: 'User',
      email: email,
      password: 'Test123!@#',
    });
    
    // Logout and try to register with same email
    cy.logout();
    cy.visit('/register');
    cy.get('input[name="firstName"]').type('Another');
    cy.get('input[name="lastName"]').type('User');
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type('Test123!@#');
    cy.get('input[name="confirmPassword"]').type('Test123!@#');
    cy.get('button[type="submit"]').click();
    cy.contains(/exists|already|duplicate/i).should('be.visible');
  });

  it('should navigate to login page', () => {
    cy.visit('/register');
    cy.contains(/Sign in|Login here/i).click();
    cy.url().should('include', '/login');
  });
});

describe('Authentication - Logout', () => {
  beforeEach(() => {
    cy.clearBrowserState();
  });

  it('should logout successfully', () => {
    cy.loginAsOfficer();
    cy.logout();
    cy.url().should('include', '/login');
  });

  it('should clear session after logout', () => {
    cy.loginAsOfficer();
    cy.logout();
    // Try to access protected route
    cy.visit('/dashboard');
    cy.url().should('include', '/login');
  });
});
