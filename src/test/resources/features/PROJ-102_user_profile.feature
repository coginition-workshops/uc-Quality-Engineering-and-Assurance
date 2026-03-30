@PROJ-102 @regression @profile
Feature: User Profile Management
  As a logged-in user
  I want to view and update my profile information
  So that I can keep my personal details accurate and up to date

  Background:
    Given the user is logged in with email "testuser@example.com" and password "SecureP@ss123"

  @positive @smoke
  Scenario: User navigates to the profile page
    When the user clicks on "My Profile" in the navigation menu
    Then the profile page should be displayed
    And the profile display name field should be pre-populated
    And the profile email field should be pre-populated
    And the profile phone field should be visible

  @positive @regression
  Scenario: User updates display name successfully
    Given the user is on the profile page
    When the user updates the display name to "Updated User"
    And the user clicks the "Save Changes" button on profile
    Then a profile success message should be displayed
    And the profile success message should contain "Profile updated successfully"

  @positive @regression
  Scenario: User updates phone number successfully
    Given the user is on the profile page
    When the user updates the phone number to "555-123-4567"
    And the user clicks the "Save Changes" button on profile
    Then a profile success message should be displayed
    And the profile success message should contain "Profile updated successfully"

  @negative
  Scenario Outline: Profile update fails with invalid phone number
    Given the user is on the profile page
    When the user updates the phone number to "<phone>"
    And the user clicks the "Save Changes" button on profile
    Then a profile error message should be displayed
    And the profile error message should contain "Please enter a valid phone number"

    Examples:
      | phone        |
      | abc          |
      | 12           |
      | 555-abc-defg |

  @negative
  Scenario: Profile update fails with empty display name
    Given the user is on the profile page
    When the user clears the display name field
    And the user clicks the "Save Changes" button on profile
    Then a profile error message should be displayed
    And the profile error message should contain "Display name is required"

  @regression
  Scenario: Email field is read-only on profile page
    Given the user is on the profile page
    Then the profile email field should not be editable

  @regression
  Scenario: User cancels profile changes
    Given the user is on the profile page
    When the user updates the display name to "Temporary Name"
    And the user clicks the "Cancel" button on profile
    Then the profile fields should revert to original values
