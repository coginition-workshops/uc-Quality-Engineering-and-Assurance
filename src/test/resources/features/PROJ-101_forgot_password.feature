@PROJ-101 @smoke @security @forgot-password
Feature: Forgot Password / Password Reset
  As a registered user who has forgotten their password
  I want to request a password reset via email
  So that I can regain access to my account securely

  @positive @smoke
  Scenario: User navigates to Forgot Password page from Login page
    Given the user is on the login page
    When the user clicks the "Forgot Password?" link
    Then the user should be redirected to the forgot password page
    And the forgot password form should be displayed

  @positive @smoke
  Scenario: Successful password reset request with valid registered email
    Given the user is on the forgot password page
    When the user enters forgot password email "testuser@example.com"
    And the user clicks the "Send Reset Link" button
    Then a forgot password success message should be displayed
    And the forgot password success message should contain "Password reset link has been sent to your email"

  @negative
  Scenario: Password reset request with unregistered email
    Given the user is on the forgot password page
    When the user enters forgot password email "unknown@example.com"
    And the user clicks the "Send Reset Link" button
    Then a forgot password error message should be displayed
    And the forgot password error message should contain "No account found with this email"

  @negative
  Scenario: Password reset request with empty email
    Given the user is on the forgot password page
    When the user enters forgot password email ""
    And the user clicks the "Send Reset Link" button
    Then a forgot password error message should be displayed
    And the forgot password error message should contain "Email is required"

  @negative
  Scenario Outline: Password reset request with invalid email format
    Given the user is on the forgot password page
    When the user enters forgot password email "<email>"
    And the user clicks the "Send Reset Link" button
    Then a forgot password error message should be displayed
    And the forgot password error message should contain "Please enter a valid email address"

    Examples:
      | email           |
      | not-an-email    |
      | @nodomain       |
      | user@           |

  @positive
  Scenario: User navigates back to Login from Forgot Password page
    Given the user is on the forgot password page
    When the user clicks the "Back to Login" link
    Then the user should be redirected to the login page
