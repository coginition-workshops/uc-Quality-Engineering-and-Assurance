/**
 * Test data for Salesforce Banking Customer Onboarding.
 * Mapped from Tosca TestStepValue entries in TestCase ID: 1000.
 */

export interface CustomerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  kycDocumentPath: string;
  accountType: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

/**
 * Login credentials from Tosca TestStep ID: 1001
 * Credentials MUST be provided via environment variables (SF_USERNAME, SF_PASSWORD).
 * See .env.example for the required variables.
 */
export const loginCredentials: LoginCredentials = {
  username: process.env.SF_USERNAME ?? '',
  password: process.env.SF_PASSWORD ?? '',
};

/**
 * Customer details from Tosca TestSteps ID: 1003, 1004, 1005
 */
export const customerData: CustomerData = {
  firstName: 'Michael',
  lastName: 'Dawson',
  email: 'michael.dawson@example.com',
  phone: '9876543210',
  address: '45 Riverdale Street, Austin, TX',
  dateOfBirth: '1990-11-22',
  kycDocumentPath: 'test-data/fixtures/M_Dawson_ID.png',
  accountType: 'Savings Account',
};

/**
 * Expected confirmation message from Tosca TestStep ID: 1006
 */
export const expectedConfirmationMessage = 'Customer onboarding completed successfully';
