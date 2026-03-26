package com.company.qa.stepdefs;

import com.company.qa.pages.ChangePasswordPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import org.testng.Assert;

/**
 * Step definitions for PROJ-103_change_password.feature
 */
public class ChangePasswordStepDefs {

    private final ChangePasswordPage changePasswordPage;

    public ChangePasswordStepDefs() {
        this.changePasswordPage = new ChangePasswordPage(DriverFactory.getDriver());
    }

    @When("the user navigates to account settings")
    public void theUserNavigatesToAccountSettings() {
        changePasswordPage.navigateToSettings();
    }

    @When("the user clicks on {string}")
    public void theUserClicksOn(String linkText) {
        if ("Change Password".equals(linkText)) {
            changePasswordPage.clickChangePasswordLink();
        }
    }

    @Then("the change password form should be displayed")
    public void theChangePasswordFormShouldBeDisplayed() {
        Assert.assertTrue(changePasswordPage.isChangePasswordFormDisplayed(),
                "Change password form is not displayed");
    }

    @Then("the change password form should contain current password field")
    public void theChangePasswordFormShouldContainCurrentPasswordField() {
        Assert.assertTrue(changePasswordPage.isCurrentPasswordFieldDisplayed(),
                "Current password field is not displayed");
    }

    @Then("the change password form should contain new password field")
    public void theChangePasswordFormShouldContainNewPasswordField() {
        Assert.assertTrue(changePasswordPage.isNewPasswordFieldDisplayed(),
                "New password field is not displayed");
    }

    @Then("the change password form should contain confirm new password field")
    public void theChangePasswordFormShouldContainConfirmNewPasswordField() {
        Assert.assertTrue(changePasswordPage.isConfirmNewPasswordFieldDisplayed(),
                "Confirm new password field is not displayed");
    }

    @Given("the user is on the change password form")
    public void theUserIsOnTheChangePasswordForm() {
        changePasswordPage.navigateToSettings();
        changePasswordPage.clickChangePasswordLink();
        Assert.assertTrue(changePasswordPage.isChangePasswordFormDisplayed(),
                "Change password form did not load");
    }

    @When("the user enters current password {string} in change password form")
    public void theUserEntersCurrentPasswordInChangePasswordForm(String password) {
        changePasswordPage.enterCurrentPassword(password);
    }

    @When("the user enters new password {string} in change password form")
    public void theUserEntersNewPasswordInChangePasswordForm(String password) {
        changePasswordPage.enterNewPassword(password);
    }

    @When("the user enters confirm new password {string}")
    public void theUserEntersConfirmNewPassword(String password) {
        changePasswordPage.enterConfirmNewPassword(password);
    }

    @When("the user clicks the \"Update Password\" button")
    public void theUserClicksTheUpdatePasswordButton() {
        changePasswordPage.clickUpdatePassword();
    }

    @Then("a change password success message should be displayed")
    public void aChangePasswordSuccessMessageShouldBeDisplayed() {
        Assert.assertTrue(changePasswordPage.isSuccessMessageDisplayed(),
                "Change password success message is not displayed");
    }

    @Then("the change password success message should contain {string}")
    public void theChangePasswordSuccessMessageShouldContain(String expectedText) {
        String actual = changePasswordPage.getSuccessMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Success message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @Then("a change password error message should be displayed")
    public void aChangePasswordErrorMessageShouldBeDisplayed() {
        Assert.assertTrue(changePasswordPage.isErrorMessageDisplayed(),
                "Change password error message is not displayed");
    }

    @Then("the change password error message should contain {string}")
    public void theChangePasswordErrorMessageShouldContain(String expectedText) {
        String actual = changePasswordPage.getErrorMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Error message '" + actual + "' does not contain '" + expectedText + "'");
    }
}
