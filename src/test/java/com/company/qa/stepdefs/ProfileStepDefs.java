package com.company.qa.stepdefs;

import com.company.qa.pages.DashboardPage;
import com.company.qa.pages.ProfilePage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import org.testng.Assert;

/**
 * Step definitions for PROJ-102_user_profile.feature
 */
public class ProfileStepDefs {

    private final ProfilePage profilePage;
    private String originalDisplayName;

    public ProfileStepDefs() {
        this.profilePage = new ProfilePage(DriverFactory.getDriver());
    }

    @When("the user clicks on {string} in the navigation menu")
    public void theUserClicksOnInTheNavigationMenu(String menuItem) {
        if ("My Profile".equals(menuItem)) {
            profilePage.navigateToProfilePage();
        }
    }

    @Then("the profile page should be displayed")
    public void theProfilePageShouldBeDisplayed() {
        Assert.assertTrue(profilePage.isPageLoaded(),
                "Profile page is not displayed");
    }

    @Then("the profile display name field should be pre-populated")
    public void theProfileDisplayNameFieldShouldBePrePopulated() {
        Assert.assertTrue(profilePage.isDisplayNamePrePopulated(),
                "Display name field is not pre-populated");
    }

    @Then("the profile email field should be pre-populated")
    public void theProfileEmailFieldShouldBePrePopulated() {
        Assert.assertTrue(profilePage.isEmailPrePopulated(),
                "Email field is not pre-populated");
    }

    @Then("the profile phone field should be visible")
    public void theProfilePhoneFieldShouldBeVisible() {
        Assert.assertTrue(profilePage.isPhoneFieldVisible(),
                "Phone field is not visible");
    }

    @Given("the user is on the profile page")
    public void theUserIsOnTheProfilePage() {
        profilePage.navigateToProfilePage();
        Assert.assertTrue(profilePage.isPageLoaded(),
                "Profile page did not load");
        originalDisplayName = profilePage.getDisplayNameValue();
    }

    @When("the user updates the display name to {string}")
    public void theUserUpdatesTheDisplayNameTo(String name) {
        profilePage.updateDisplayName(name);
    }

    @When("the user clicks the {string} button on profile")
    public void theUserClicksTheButtonOnProfile(String buttonText) {
        if ("Save Changes".equals(buttonText)) {
            profilePage.clickSaveChanges();
        } else if ("Cancel".equals(buttonText)) {
            profilePage.clickCancel();
        }
    }

    @Then("a profile success message should be displayed")
    public void aProfileSuccessMessageShouldBeDisplayed() {
        Assert.assertTrue(profilePage.isSuccessMessageDisplayed(),
                "Profile success message is not displayed");
    }

    @Then("the profile success message should contain {string}")
    public void theProfileSuccessMessageShouldContain(String expectedText) {
        String actual = profilePage.getSuccessMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Success message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @When("the user updates the phone number to {string}")
    public void theUserUpdatesThePhoneNumberTo(String phone) {
        profilePage.updatePhoneNumber(phone);
    }

    @Then("a profile error message should be displayed")
    public void aProfileErrorMessageShouldBeDisplayed() {
        Assert.assertTrue(profilePage.isErrorMessageDisplayed(),
                "Profile error message is not displayed");
    }

    @Then("the profile error message should contain {string}")
    public void theProfileErrorMessageShouldContain(String expectedText) {
        String actual = profilePage.getErrorMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Error message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @When("the user clears the display name field")
    public void theUserClearsTheDisplayNameField() {
        profilePage.clearDisplayName();
    }

    @Then("the profile email field should not be editable")
    public void theProfileEmailFieldShouldNotBeEditable() {
        Assert.assertTrue(profilePage.isEmailReadOnly(),
                "Email field is editable but should be read-only");
    }

    @Then("the profile fields should revert to original values")
    public void theProfileFieldsShouldRevertToOriginalValues() {
        String currentName = profilePage.getDisplayNameValue();
        Assert.assertEquals(currentName, originalDisplayName,
                "Display name did not revert to original value");
    }
}
