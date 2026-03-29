package com.company.qa.stepdefs;

import com.company.qa.pages.DashboardPage;
import com.company.qa.pages.LoginPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import org.testng.Assert;

/**
 * Step definitions for dashboard.feature
 */
public class DashboardStepDefs {

    private final LoginPage loginPage;
    private final DashboardPage dashboardPage;

    public DashboardStepDefs() {
        this.loginPage = new LoginPage(DriverFactory.getDriver());
        this.dashboardPage = new DashboardPage(DriverFactory.getDriver());
    }

    @Given("the user is logged in with email {string} and password {string}")
    public void theUserIsLoggedInWithEmailAndPassword(String email, String password) {
        loginPage.navigateToLoginPage();
        loginPage.login(email, password);
        Assert.assertTrue(loginPage.isDashboardDisplayed(),
                "Login was not successful — dashboard not displayed");
    }

    @Then("the dashboard should be displayed")
    public void theDashboardShouldBeDisplayed() {
        Assert.assertTrue(dashboardPage.isPageLoaded(),
                "Dashboard page is not loaded");
    }

    @Then("the navigation menu should be visible")
    public void theNavigationMenuShouldBeVisible() {
        Assert.assertTrue(dashboardPage.isNavigationMenuVisible(),
                "Navigation menu is not visible");
    }

    @Then("the dashboard header should contain {string}")
    public void theDashboardHeaderShouldContain(String expectedText) {
        String actual = dashboardPage.getHeaderText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Dashboard header '" + actual + "' does not contain '" + expectedText + "'");
    }

    @When("the user clicks the logout button")
    public void theUserClicksTheLogoutButton() {
        dashboardPage.clickLogout();
    }

    @Then("the user should be redirected to the login page")
    public void theUserShouldBeRedirectedToTheLoginPage() {
        Assert.assertTrue(loginPage.isOnLoginPage(),
                "User was not redirected to the login page");
    }

    @Then("the user name should be displayed")
    public void theUserNameShouldBeDisplayed() {
        String userName = dashboardPage.getUserName();
        Assert.assertNotNull(userName, "User name is not displayed");
        Assert.assertFalse(userName.isEmpty(), "User name is empty");
    }

    @Then("the user name should contain {string}")
    public void theUserNameShouldContain(String expectedText) {
        String actual = dashboardPage.getUserName();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "User name '" + actual + "' does not contain '" + expectedText + "'");
    }
}
