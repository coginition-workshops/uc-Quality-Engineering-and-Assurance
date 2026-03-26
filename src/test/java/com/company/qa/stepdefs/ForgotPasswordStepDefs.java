package com.company.qa.stepdefs;

import com.company.qa.pages.ForgotPasswordPage;
import com.company.qa.pages.LoginPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import org.testng.Assert;

/**
 * Step definitions for PROJ-101_forgot_password.feature
 */
public class ForgotPasswordStepDefs {

    private final ForgotPasswordPage forgotPasswordPage;
    private final LoginPage loginPage;

    public ForgotPasswordStepDefs() {
        this.forgotPasswordPage = new ForgotPasswordPage(DriverFactory.getDriver());
        this.loginPage = new LoginPage(DriverFactory.getDriver());
    }

    @When("the user clicks the {string} link")
    public void theUserClicksTheLink(String linkText) {
        if ("Forgot Password?".equals(linkText)) {
            forgotPasswordPage.clickForgotPasswordLink();
        } else if ("Back to Login".equals(linkText)) {
            forgotPasswordPage.clickBackToLogin();
        }
    }

    @Then("the user should be redirected to the forgot password page")
    public void theUserShouldBeRedirectedToTheForgotPasswordPage() {
        Assert.assertTrue(forgotPasswordPage.isPageLoaded(),
                "User was not redirected to the forgot password page");
    }

    @Then("the forgot password form should be displayed")
    public void theForgotPasswordFormShouldBeDisplayed() {
        Assert.assertTrue(forgotPasswordPage.isFormDisplayed(),
                "Forgot password form is not displayed");
    }

    @Given("the user is on the forgot password page")
    public void theUserIsOnTheForgotPasswordPage() {
        forgotPasswordPage.navigateToForgotPasswordPage();
        Assert.assertTrue(forgotPasswordPage.isPageLoaded(),
                "Forgot password page did not load");
    }

    @When("the user enters forgot password email {string}")
    public void theUserEntersForgotPasswordEmail(String email) {
        forgotPasswordPage.enterEmail(email);
    }

    @When("the user clicks the {string} button")
    public void theUserClicksTheButton(String buttonText) {
        if ("Send Reset Link".equals(buttonText)) {
            forgotPasswordPage.clickSendResetLink();
        } else if ("Update Password".equals(buttonText)) {
            // handled in ChangePasswordStepDefs
        }
    }

    @Then("a forgot password success message should be displayed")
    public void aForgotPasswordSuccessMessageShouldBeDisplayed() {
        Assert.assertTrue(forgotPasswordPage.isSuccessMessageDisplayed(),
                "Forgot password success message is not displayed");
    }

    @Then("the forgot password success message should contain {string}")
    public void theForgotPasswordSuccessMessageShouldContain(String expectedText) {
        String actual = forgotPasswordPage.getSuccessMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Success message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @Then("a forgot password error message should be displayed")
    public void aForgotPasswordErrorMessageShouldBeDisplayed() {
        Assert.assertTrue(forgotPasswordPage.isErrorMessageDisplayed(),
                "Forgot password error message is not displayed");
    }

    @Then("the forgot password error message should contain {string}")
    public void theForgotPasswordErrorMessageShouldContain(String expectedText) {
        String actual = forgotPasswordPage.getErrorMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Error message '" + actual + "' does not contain '" + expectedText + "'");
    }
}
