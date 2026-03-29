package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Search functionality.
 * Includes backup locators for self-healing support.
 */
public class SearchPage extends BasePage {

    @FindBy(id = "search-input")
    private WebElement searchBar;

    @FindBy(id = "search-button")
    private WebElement searchButton;

    @FindBy(id = "search-clear-button")
    private WebElement clearButton;

    @FindBy(css = ".search-results")
    private WebElement searchResults;

    @FindBy(css = ".search-result-count")
    private WebElement resultCount;

    @FindBy(css = ".no-results-message")
    private WebElement noResultsMessage;

    @FindBy(css = ".search-validation-message")
    private WebElement validationMessage;

    @FindBy(css = ".search-results-page")
    private WebElement searchResultsPage;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "searchBar", List.of(
                    By.name("search"),
                    By.cssSelector("input[type='search']"),
                    By.cssSelector("input[placeholder*='Search']"),
                    By.cssSelector("[data-testid='search-input']")
            ),
            "searchButton", List.of(
                    By.cssSelector("button[type='submit']"),
                    By.xpath("//button[contains(text(),'Search')]"),
                    By.cssSelector("[data-testid='search-button']")
            ),
            "clearButton", List.of(
                    By.xpath("//button[contains(text(),'Clear')]"),
                    By.cssSelector("[data-testid='search-clear']")
            )
    );

    public SearchPage(WebDriver driver) {
        super(driver);
    }

    public boolean isSearchBarVisible() {
        return isElementVisible(searchBar);
    }

    public void enterSearchQuery(String query) {
        log.info("Entering search query: {}", query);
        waitAndType(searchBar, query);
    }

    public void clearSearchBar() {
        log.info("Clearing search bar");
        WebElement el = waitForVisibility(searchBar);
        el.clear();
    }

    public void clickSearchButton() {
        log.info("Clicking search button");
        waitAndClick(searchButton);
    }

    public void clickClearButton() {
        log.info("Clicking clear button");
        waitAndClick(clearButton);
    }

    public boolean isSearchResultsPageDisplayed() {
        return isElementVisible(searchResultsPage);
    }

    public boolean isSearchResultsDisplayed() {
        return isElementVisible(searchResults);
    }

    public boolean resultsContain(String expectedText) {
        String resultsText = waitAndGetText(searchResults);
        return resultsText.toLowerCase().contains(expectedText.toLowerCase());
    }

    public boolean isResultCountDisplayed() {
        return isElementVisible(resultCount);
    }

    public boolean isNoResultsMessageDisplayed() {
        return isElementVisible(noResultsMessage);
    }

    public String getNoResultsMessageText() {
        return waitAndGetText(noResultsMessage);
    }

    public boolean isValidationMessageDisplayed() {
        return isElementVisible(validationMessage);
    }

    public String getValidationMessageText() {
        return waitAndGetText(validationMessage);
    }

    public String getSearchBarValue() {
        return waitForVisibility(searchBar).getAttribute("value");
    }

    public boolean isSearchBarEmpty() {
        String value = getSearchBarValue();
        return value == null || value.isEmpty();
    }
}
