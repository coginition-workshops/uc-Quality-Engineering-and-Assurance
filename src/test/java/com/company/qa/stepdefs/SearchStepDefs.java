package com.company.qa.stepdefs;

import com.company.qa.pages.SearchPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import org.testng.Assert;

/**
 * Step definitions for PROJ-104_search_functionality.feature
 */
public class SearchStepDefs {

    private final SearchPage searchPage;

    public SearchStepDefs() {
        this.searchPage = new SearchPage(DriverFactory.getDriver());
    }

    @Then("the search bar should be visible on the dashboard")
    public void theSearchBarShouldBeVisibleOnTheDashboard() {
        Assert.assertTrue(searchPage.isSearchBarVisible(),
                "Search bar is not visible on the dashboard");
    }

    @When("the user enters {string} in the search bar")
    public void theUserEntersInTheSearchBar(String query) {
        searchPage.enterSearchQuery(query);
    }

    @When("the user clicks the search button")
    public void theUserClicksTheSearchButton() {
        searchPage.clickSearchButton();
    }

    @When("the user submits the search")
    public void theUserSubmitsTheSearch() {
        searchPage.clickSearchButton();
    }

    @Then("the search results page should be displayed")
    public void theSearchResultsPageShouldBeDisplayed() {
        Assert.assertTrue(searchPage.isSearchResultsPageDisplayed(),
                "Search results page is not displayed");
    }

    @Then("the search results should contain items matching {string}")
    public void theSearchResultsShouldContainItemsMatching(String expectedText) {
        Assert.assertTrue(searchPage.resultsContain(expectedText),
                "Search results do not contain items matching '" + expectedText + "'");
    }

    @Then("the search result count should be displayed")
    public void theSearchResultCountShouldBeDisplayed() {
        Assert.assertTrue(searchPage.isResultCountDisplayed(),
                "Search result count is not displayed");
    }

    @Then("a no results message should be displayed")
    public void aNoResultsMessageShouldBeDisplayed() {
        Assert.assertTrue(searchPage.isNoResultsMessageDisplayed(),
                "No results message is not displayed");
    }

    @Then("the no results message should contain {string}")
    public void theNoResultsMessageShouldContain(String expectedText) {
        String actual = searchPage.getNoResultsMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "No results message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @When("the user leaves the search bar empty")
    public void theUserLeavesTheSearchBarEmpty() {
        searchPage.clearSearchBar();
    }

    @Then("a search validation message should be displayed")
    public void aSearchValidationMessageShouldBeDisplayed() {
        Assert.assertTrue(searchPage.isValidationMessageDisplayed(),
                "Search validation message is not displayed");
    }

    @Then("the search validation message should contain {string}")
    public void theSearchValidationMessageShouldContain(String expectedText) {
        String actual = searchPage.getValidationMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Validation message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @When("the search results are displayed")
    public void theSearchResultsAreDisplayed() {
        Assert.assertTrue(searchPage.isSearchResultsDisplayed(),
                "Search results are not displayed");
    }

    @When("the user clicks the search clear button")
    public void theUserClicksTheSearchClearButton() {
        searchPage.clickClearButton();
    }

    @Then("the search results should be cleared")
    public void theSearchResultsShouldBeCleared() {
        Assert.assertTrue(searchPage.isSearchBarEmpty(),
                "Search bar is not empty after clearing");
    }

    @Then("the user should be on the dashboard")
    public void theUserShouldBeOnTheDashboard() {
        String currentUrl = searchPage.getCurrentUrl();
        Assert.assertTrue(currentUrl.contains("/dashboard") || currentUrl.contains("/home"),
                "User is not on the dashboard. Current URL: " + currentUrl);
    }

    @Then("the search input should be sanitized")
    public void theSearchInputShouldBeSanitized() {
        // XSS payloads should be HTML-encoded or stripped
        String value = searchPage.getSearchBarValue();
        Assert.assertFalse(value.contains("<script>"),
                "Search input was not sanitized — raw script tag found");
    }

    @Then("no script execution should occur")
    public void noScriptExecutionShouldOccur() {
        // If we reach this step, no alert was triggered by XSS
        // In a real test, we would check for unexpected alert dialogs
        try {
            DriverFactory.getDriver().switchTo().alert();
            Assert.fail("XSS script was executed — unexpected alert dialog found");
        } catch (org.openqa.selenium.NoAlertPresentException e) {
            // Expected: no alert means XSS was blocked
        }
    }
}
