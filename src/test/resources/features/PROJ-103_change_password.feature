@PROJ-103 @smoke @security @change-password
Feature: Change Password
  As a logged-in user
  I want to change my password from the account settings
  So that I can maintain the security of my account

  Background:
    Given the user is logged in with email "testuser@example.com" and password "SecureP@ss123"

  @positive @smoke
  Scenario: User navigates to the Change Password form
    When the user navigates to account settings
    And the user clicks on "Change Password"
    Then the change password form should be displayed
    And the change password form should contain current password field
    And the change password form should contain new password field
    And the change password form should contain confirm new password field

  @positive @smoke
  Scenario: Successful password change with valid inputs
    Given the user is on the change password form
    When the user enters current password "SecureP@ss123" in change password form
    And the user enters new password "NewSecureP@ss456" in change password form
    And the user enters confirm new password "NewSecureP@ss456"
    And the user clicks the "Update Password" button
    Then a change password success message should be displayed
    And the change password success message should contain "Password changed successfully"

  @negative
  Scenario: Password change fails with incorrect current password
    Given the user is on the change password form
    When the user enters current password "WrongPassword" in change password form
    And the user enters new password "NewSecureP@ss456" in change password form
    And the user enters confirm new password "NewSecureP@ss456"
    And the user clicks the "Update Password" button
    Then a change password error message should be displayed
    And the change password error message should contain "Current password is incorrect"

  @negative
  Scenario: Password change fails when new passwords do not match
    Given the user is on the change password form
    When the user enters current password "SecureP@ss123" in change password form
    And the user enters new password "NewSecureP@ss456" in change password form
    And the user enters confirm new password "DifferentP@ss789"
    And the user clicks the "Update Password" button
    Then a change password error message should be displayed
    And the change password error message should contain "New passwords do not match"

  @negative
  Scenario Outline: Password change fails with weak new password
    Given the user is on the change password form
    When the user enters current password "SecureP@ss123" in change password form
    And the user enters new password "<weak_password>" in change password form
    And the user enters confirm new password "<weak_password>"
    And the user clicks the "Update Password" button
    Then a change password error message should be displayed
    And the change password error message should contain "Password must be at least 8 characters"

    Examples:
      | weak_password |
      | 123           |
      | password      |
      | abc           |

  @negative
  Scenario: Password change fails when new password is same as current
    Given the user is on the change password form
    When the user enters current password "SecureP@ss123" in change password form
    And the user enters new password "SecureP@ss123" in change password form
    And the user enters confirm new password "SecureP@ss123"
    And the user clicks the "Update Password" button
    Then a change password error message should be displayed
    And the change password error message should contain "New password must be different from current password"
