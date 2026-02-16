Feature: Dashboard functionality
  As a logged in user
  I want to see the dashboard with system overview
  So that I can monitor employee statistics

  Scenario: Dashboard displays welcome message
    Given I am logged in as admin
    When I am on the dashboard page
    Then I should see a welcome message with my username

  Scenario: Dashboard shows employee statistics
    Given I am logged in as admin
    When I am on the dashboard page
    Then I should see total employees count
    And I should see total departments count

  Scenario: Navigate to employee list from dashboard
    Given I am logged in as admin
    When I am on the dashboard page
    And I click on view employees button
    Then I should see the employee list page

  Scenario: Logout from dashboard
    Given I am logged in as admin
    When I am on the dashboard page
    And I click on logout button
    Then I should be redirected to login page
