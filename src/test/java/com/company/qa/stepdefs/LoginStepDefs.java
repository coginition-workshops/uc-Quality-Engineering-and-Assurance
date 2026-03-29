package com.company.qa.stepdefs;

import com.company.qa.pages.LoginPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import org.testng.Assert;

/**
 * Step definitions for login.feature
 */
public class LoginStepDefs {

    private final LoginPage loginPage;

    public LoginStepDefs() {
        this.loginPage = new LoginPage(DriverFactory.getDriver());
    }

    @Given("the user is on the login page")
    public void theUserIsOnTheLoginPage() {
        loginPage.navigateToLoginPage();
        Assert.assertTrue(loginPage.isPageLoaded(), "Login page did not load");
    }

    @When("the user enters email {string}")
    public void theUserEntersEmail(String email) {
        loginPage.enterEmail(email);
    }

    @When("the user enters password {string}")
    public void theUserEntersPassword(String password) {
        loginPage.enterPassword(password);
    }

    @When("the user clicks the login button")
    public void theUserClicksTheLoginButton() {
        loginPage.clickLoginButton();
    }

    @When("the user enters password {string} and clicks login")
    public void theUserEntersPasswordAndClicksLogin(String password) {
        loginPage.enterPassword(password);
        loginPage.clickLoginButton();
    }

    @Then("the user should be redirected to the dashboard")
    public void theUserShouldBeRedirectedToTheDashboard() {
        Assert.assertTrue(loginPage.isDashboardDisplayed(),
                "User was not redirected to the dashboard");
    }

    @Then("the welcome message should contain {string}")
    public void theWelcomeMessageShouldContain(String expectedText) {
        String actual = loginPage.getWelcomeMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Welcome message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @Then("an error message should be displayed")
    public void anErrorMessageShouldBeDisplayed() {
        Assert.assertTrue(loginPage.isErrorMessageDisplayed(),
                "Error message is not displayed");
    }

    @Then("the error message should contain {string}")
    public void theErrorMessageShouldContain(String expectedText) {
        String actual = loginPage.getErrorMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Error message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @Then("the account locked message should be displayed")
    public void theAccountLockedMessageShouldBeDisplayed() {
        Assert.assertTrue(loginPage.isAccountLockedMessageDisplayed(),
                "Account locked message is not displayed");
    }

    @Then("the account locked message should contain {string}")
    public void theAccountLockedMessageShouldContain(String expectedText) {
        String actual = loginPage.getAccountLockedMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Account locked message does not contain '" + expectedText + "'");
    }
}
