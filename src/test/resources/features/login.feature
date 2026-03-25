@smoke @login
Feature: User Login
  As a registered user
  I want to log in to the application
  So that I can access my dashboard and account features

  Background:
    Given the user is on the login page

  @positive @smoke
  Scenario: Successful login with valid credentials
    When the user enters email "testuser@example.com"
    And the user enters password "SecureP@ss123"
    And the user clicks the login button
    Then the user should be redirected to the dashboard
    And the welcome message should contain "testuser"

  @negative
  Scenario: Login fails with invalid password
    When the user enters email "testuser@example.com"
    And the user enters password "WrongPassword"
    And the user clicks the login button
    Then an error message should be displayed
    And the error message should contain "Invalid credentials"

  @negative
  Scenario: Login fails with empty email
    When the user enters email ""
    And the user enters password "SecureP@ss123"
    And the user clicks the login button
    Then an error message should be displayed
    And the error message should contain "Email is required"

  @negative
  Scenario: Login fails with empty password
    When the user enters email "testuser@example.com"
    And the user enters password ""
    And the user clicks the login button
    Then an error message should be displayed
    And the error message should contain "Password is required"

  @negative
  Scenario Outline: Login fails with invalid email format
    When the user enters email "<email>"
    And the user enters password "SecureP@ss123"
    And the user clicks the login button
    Then an error message should be displayed

    Examples:
      | email           |
      | not-an-email    |
      | @no-local.com   |
      | user@           |
      | user @domain.com|

  @security
  Scenario: Account locked after multiple failed attempts
    When the user enters email "testuser@example.com"
    And the user enters password "Wrong1" and clicks login
    And the user enters password "Wrong2" and clicks login
    And the user enters password "Wrong3" and clicks login
    And the user enters password "Wrong4" and clicks login
    And the user enters password "Wrong5" and clicks login
    Then the account locked message should be displayed
    And the account locked message should contain "locked"
