@PROJ-105 @smoke @regression @transactions
Feature: Transaction History
  As a logged-in user
  I want to view my transaction history
  So that I can track my past activities and financial records

  Background:
    Given the user is logged in with email "testuser@example.com" and password "SecureP@ss123"

  @positive @smoke
  Scenario: User navigates to the Transaction History page
    When the user clicks "Transaction History" in the navigation menu
    Then the transaction history page should be displayed
    And the transaction history page title should contain "Transaction History"

  @positive @smoke
  Scenario: Transaction list displays correct columns
    Given the user is on the transaction history page
    Then the transaction table should be displayed
    And the transaction table should contain column "Date"
    And the transaction table should contain column "Description"
    And the transaction table should contain column "Amount"
    And the transaction table should contain column "Status"

  @positive @regression
  Scenario: User filters transactions by date range
    Given the user is on the transaction history page
    When the user selects start date "2025-01-01"
    And the user selects end date "2025-12-31"
    And the user clicks the "Apply Filter" button on transactions
    Then only transactions within the selected date range should be displayed

  @positive @regression
  Scenario: User filters transactions by status
    Given the user is on the transaction history page
    When the user selects status filter "Completed"
    Then only transactions with status "Completed" should be displayed

  @negative
  Scenario: No transactions found for applied filters
    Given the user is on the transaction history page
    When the user selects start date "2020-01-01"
    And the user selects end date "2020-01-02"
    And the user clicks the "Apply Filter" button on transactions
    Then a no transactions message should be displayed
    And the no transactions message should contain "No transactions found"

  @positive @regression
  Scenario: User views transaction details
    Given the user is on the transaction history page
    When the user clicks on the first transaction row
    Then the transaction detail should be displayed
    And the transaction detail should show the date
    And the transaction detail should show the description
    And the transaction detail should show the amount
    And the transaction detail should show the status
    And the transaction detail should show the reference number

  @regression
  Scenario: Pagination is displayed when more than 10 transactions exist
    Given the user is on the transaction history page
    And there are more than 10 transactions
    Then the pagination controls should be displayed
    When the user clicks the "Next" page button
    Then the next page of transactions should be displayed
