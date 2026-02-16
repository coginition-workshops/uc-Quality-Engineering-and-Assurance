Feature: Login functionality
  As a user of the Employee Management System
  I want to be able to login with valid credentials
  So that I can access the dashboard and manage employees

  Scenario: Successful login with valid credentials
    Given I navigate to login page
    When I enter valid username and password
    And I click on login button
    Then I should see the dashboard page

  Scenario: Invalid login with wrong credentials
    Given I navigate to login page
    When I enter invalid credentials
    And I click on login button
    Then I should see an error message

  Scenario: Login form validation - empty fields
    Given I navigate to login page
    When I click on login button without entering credentials
    Then I should see validation errors on login form

  Scenario: Login page displays correctly
    Given I navigate to login page
    Then I should see the login form with all elements
