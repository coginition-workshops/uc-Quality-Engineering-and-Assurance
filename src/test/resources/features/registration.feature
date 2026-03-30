@smoke @registration
Feature: User Registration
  As a new user
  I want to register for an account
  So that I can use the application

  Background:
    Given the user is on the registration page

  @positive @smoke
  Scenario: Successful registration with valid data
    When the user enters username "newuser"
    And the user enters registration email "newuser@example.com"
    And the user enters registration password "SecureP@ss123"
    And the user enters confirm password "SecureP@ss123"
    And the user clicks the register button
    Then a success message should be displayed
    And the success message should contain "Registration successful"

  @negative
  Scenario: Registration fails with duplicate email
    When the user enters username "duplicateuser"
    And the user enters registration email "existing@example.com"
    And the user enters registration password "SecureP@ss123"
    And the user enters confirm password "SecureP@ss123"
    And the user clicks the register button
    Then a registration error should be displayed
    And the registration error should contain "Email already exists"

  @negative
  Scenario: Registration fails with password mismatch
    When the user enters username "testuser2"
    And the user enters registration email "testuser2@example.com"
    And the user enters registration password "SecureP@ss123"
    And the user enters confirm password "DifferentP@ss"
    And the user clicks the register button
    Then a registration error should be displayed
    And the registration error should contain "Passwords do not match"

  @negative
  Scenario: Registration fails with weak password
    When the user enters username "testuser3"
    And the user enters registration email "testuser3@example.com"
    And the user enters registration password "123"
    And the user enters confirm password "123"
    And the user clicks the register button
    Then a registration error should be displayed
    And the registration error should contain "Password must be at least"

  @negative
  Scenario Outline: Registration fails with missing required fields
    When the user enters username "<username>"
    And the user enters registration email "<email>"
    And the user enters registration password "<password>"
    And the user enters confirm password "<confirm>"
    And the user clicks the register button
    Then a registration error should be displayed

    Examples:
      | username | email              | password      | confirm       |
      |          | test@example.com   | SecureP@ss123 | SecureP@ss123 |
      | user1    |                    | SecureP@ss123 | SecureP@ss123 |
      | user1    | test@example.com   |               | SecureP@ss123 |
      | user1    | test@example.com   | SecureP@ss123 |               |
