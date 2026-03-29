@regression @dashboard
Feature: Dashboard
  As a logged-in user
  I want to see my dashboard
  So that I can access application features and view my data

  Background:
    Given the user is logged in with email "testuser@example.com" and password "SecureP@ss123"

  @smoke
  Scenario: Dashboard loads successfully after login
    Then the dashboard should be displayed
    And the navigation menu should be visible
    And the dashboard header should contain "Dashboard"

  @regression
  Scenario: User can logout from dashboard
    When the user clicks the logout button
    Then the user should be redirected to the login page

  @regression
  Scenario: User name is displayed on dashboard
    Then the user name should be displayed
    And the user name should contain "testuser"
