@PROJ-104 @regression @search
Feature: Search Functionality
  As a logged-in user
  I want to search for content within the application
  So that I can quickly find the information I need

  Background:
    Given the user is logged in with email "testuser@example.com" and password "SecureP@ss123"

  @smoke
  Scenario: Search bar is visible on the dashboard
    Then the search bar should be visible on the dashboard

  @positive @regression
  Scenario: Search with valid query returns results
    When the user enters "transactions" in the search bar
    And the user clicks the search button
    Then the search results page should be displayed
    And the search results should contain items matching "transactions"
    And the search result count should be displayed

  @negative
  Scenario: Search with no matching results
    When the user enters "xyznonexistent123" in the search bar
    And the user clicks the search button
    Then a no results message should be displayed
    And the no results message should contain "No results found"

  @negative
  Scenario: Search with empty query
    When the user leaves the search bar empty
    And the user clicks the search button
    Then a search validation message should be displayed
    And the search validation message should contain "Please enter a search term"

  @regression
  Scenario: Search results can be cleared
    When the user enters "transactions" in the search bar
    And the user clicks the search button
    And the search results are displayed
    When the user clicks the search clear button
    Then the search results should be cleared
    And the user should be on the dashboard

  @security
  Scenario: Search input is sanitized against XSS
    When the user enters "<script>alert('xss')</script>" in the search bar
    And the user clicks the search button
    Then the search input should be sanitized
    And no script execution should occur
