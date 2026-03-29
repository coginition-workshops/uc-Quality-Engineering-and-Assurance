package com.company.qa.stepdefs;

import com.company.qa.pages.RegistrationPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import org.testng.Assert;

/**
 * Step definitions for registration.feature
 */
public class RegistrationStepDefs {

    private final RegistrationPage registrationPage;

    public RegistrationStepDefs() {
        this.registrationPage = new RegistrationPage(DriverFactory.getDriver());
    }

    @Given("the user is on the registration page")
    public void theUserIsOnTheRegistrationPage() {
        registrationPage.navigateToRegistrationPage();
        Assert.assertTrue(registrationPage.isPageLoaded(),
                "Registration page did not load");
    }

    @When("the user enters username {string}")
    public void theUserEntersUsername(String username) {
        registrationPage.enterUsername(username);
    }

    @When("the user enters registration email {string}")
    public void theUserEntersRegistrationEmail(String email) {
        registrationPage.enterEmail(email);
    }

    @When("the user enters registration password {string}")
    public void theUserEntersRegistrationPassword(String password) {
        registrationPage.enterPassword(password);
    }

    @When("the user enters confirm password {string}")
    public void theUserEntersConfirmPassword(String confirmPassword) {
        registrationPage.enterConfirmPassword(confirmPassword);
    }

    @When("the user clicks the register button")
    public void theUserClicksTheRegisterButton() {
        registrationPage.clickRegisterButton();
    }

    @Then("a success message should be displayed")
    public void aSuccessMessageShouldBeDisplayed() {
        Assert.assertTrue(registrationPage.isSuccessDisplayed(),
                "Success message is not displayed");
    }

    @Then("the success message should contain {string}")
    public void theSuccessMessageShouldContain(String expectedText) {
        String actual = registrationPage.getSuccessText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Success message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @Then("a registration error should be displayed")
    public void aRegistrationErrorShouldBeDisplayed() {
        Assert.assertTrue(registrationPage.isErrorDisplayed(),
                "Registration error is not displayed");
    }

    @Then("the registration error should contain {string}")
    public void theRegistrationErrorShouldContain(String expectedText) {
        String actual = registrationPage.getErrorText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Error message '" + actual + "' does not contain '" + expectedText + "'");
    }
}
