Feature: Employee CRUD Operations
  As a logged in user
  I want to manage employee records
  So that I can add, view, edit, and delete employees

  Scenario: View employee list
    Given I am logged in as admin
    When I navigate to the employee list page
    Then I should see the employee table with records

  Scenario: Add a new employee
    Given I am logged in as admin
    And I navigate to the add employee page
    When I fill in the employee form with valid data
    And I submit the employee form
    Then I should see the new employee in the list

  Scenario: Edit an existing employee
    Given I am logged in as admin
    And I navigate to the employee list page
    When I click edit on the first employee
    And I update the employee name
    And I submit the employee form
    Then I should see the updated employee in the list

  Scenario: Delete an employee
    Given I am logged in as admin
    And I navigate to the employee list page
    When I delete the first employee
    Then the employee count should decrease by one

  Scenario: Form validation - empty required fields
    Given I am logged in as admin
    And I navigate to the add employee page
    When I submit the employee form without filling required fields
    Then I should see form validation errors
