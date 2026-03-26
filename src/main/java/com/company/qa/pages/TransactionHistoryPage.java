package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Transaction History page.
 * Includes backup locators for self-healing support.
 */
public class TransactionHistoryPage extends BasePage {

    @FindBy(css = ".transaction-history-page")
    private WebElement transactionHistoryContainer;

    @FindBy(css = ".transaction-history-title")
    private WebElement pageTitle;

    @FindBy(css = ".transaction-table")
    private WebElement transactionTable;

    @FindBy(id = "start-date-input")
    private WebElement startDateField;

    @FindBy(id = "end-date-input")
    private WebElement endDateField;

    @FindBy(id = "status-filter-select")
    private WebElement statusFilter;

    @FindBy(id = "apply-filter-button")
    private WebElement applyFilterButton;

    @FindBy(css = ".transaction-table tbody tr:first-child")
    private WebElement firstTransactionRow;

    @FindBy(css = ".transaction-detail")
    private WebElement transactionDetail;

    @FindBy(css = ".transaction-detail .detail-date")
    private WebElement detailDate;

    @FindBy(css = ".transaction-detail .detail-description")
    private WebElement detailDescription;

    @FindBy(css = ".transaction-detail .detail-amount")
    private WebElement detailAmount;

    @FindBy(css = ".transaction-detail .detail-status")
    private WebElement detailStatus;

    @FindBy(css = ".transaction-detail .detail-reference")
    private WebElement detailReference;

    @FindBy(css = ".no-transactions-message")
    private WebElement noTransactionsMessage;

    @FindBy(css = ".pagination-controls")
    private WebElement paginationControls;

    @FindBy(css = ".pagination-next")
    private WebElement nextPageButton;

    @FindBy(css = ".pagination-current")
    private WebElement currentPage;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "transactionTable", List.of(
                    By.tagName("table"),
                    By.cssSelector("[data-testid='transaction-table']"),
                    By.xpath("//table[contains(@class,'transaction')]")
            ),
            "applyFilterButton", List.of(
                    By.xpath("//button[contains(text(),'Apply')]"),
                    By.xpath("//button[contains(text(),'Filter')]"),
                    By.cssSelector("[data-testid='apply-filter']")
            ),
            "nextPageButton", List.of(
                    By.xpath("//button[contains(text(),'Next')]"),
                    By.xpath("//a[contains(text(),'Next')]"),
                    By.cssSelector("[data-testid='pagination-next']")
            )
    );

    public TransactionHistoryPage(WebDriver driver) {
        super(driver);
    }

    public void navigateToTransactionHistory() {
        navigateTo("/transactions");
        log.info("Navigated to transaction history page");
    }

    public boolean isPageLoaded() {
        try {
            return isElementVisible(transactionHistoryContainer);
        } catch (Exception e) {
            log.warn("Transaction history page not fully loaded: {}", e.getMessage());
            return false;
        }
    }

    public String getPageTitleText() {
        return waitAndGetText(pageTitle);
    }

    public boolean isTransactionTableDisplayed() {
        return isElementVisible(transactionTable);
    }

    public boolean tableContainsColumn(String columnName) {
        try {
            WebElement header = transactionTable.findElement(
                    By.xpath(".//th[contains(text(),'" + columnName + "')]"));
            return header.isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }

    public void selectStartDate(String date) {
        log.info("Selecting start date: {}", date);
        waitAndType(startDateField, date);
    }

    public void selectEndDate(String date) {
        log.info("Selecting end date: {}", date);
        waitAndType(endDateField, date);
    }

    public void selectStatusFilter(String status) {
        log.info("Selecting status filter: {}", status);
        org.openqa.selenium.support.ui.Select select =
                new org.openqa.selenium.support.ui.Select(waitForVisibility(statusFilter));
        select.selectByVisibleText(status);
    }

    public void clickApplyFilter() {
        log.info("Clicking 'Apply Filter' button");
        waitAndClick(applyFilterButton);
    }

    public void clickFirstTransactionRow() {
        log.info("Clicking first transaction row");
        waitAndClick(firstTransactionRow);
    }

    public boolean isTransactionDetailDisplayed() {
        return isElementVisible(transactionDetail);
    }

    public boolean isDetailDateDisplayed() {
        return isElementVisible(detailDate);
    }

    public boolean isDetailDescriptionDisplayed() {
        return isElementVisible(detailDescription);
    }

    public boolean isDetailAmountDisplayed() {
        return isElementVisible(detailAmount);
    }

    public boolean isDetailStatusDisplayed() {
        return isElementVisible(detailStatus);
    }

    public boolean isDetailReferenceDisplayed() {
        return isElementVisible(detailReference);
    }

    public boolean isNoTransactionsMessageDisplayed() {
        return isElementVisible(noTransactionsMessage);
    }

    public String getNoTransactionsMessageText() {
        return waitAndGetText(noTransactionsMessage);
    }

    public boolean isPaginationDisplayed() {
        return isElementVisible(paginationControls);
    }

    public void clickNextPage() {
        log.info("Clicking 'Next' page button");
        waitAndClick(nextPageButton);
    }

    public String getCurrentPageNumber() {
        return waitAndGetText(currentPage);
    }
}
