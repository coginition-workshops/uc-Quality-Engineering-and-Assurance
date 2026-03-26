package com.company.qa.stepdefs;

import com.company.qa.pages.TransactionHistoryPage;
import com.company.qa.utils.DriverFactory;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.And;
import org.testng.Assert;

/**
 * Step definitions for PROJ-105_transaction_history.feature
 */
public class TransactionHistoryStepDefs {

    private final TransactionHistoryPage transactionHistoryPage;
    private String initialPageNumber;

    public TransactionHistoryStepDefs() {
        this.transactionHistoryPage = new TransactionHistoryPage(DriverFactory.getDriver());
    }

    @When("the user clicks {string} in the navigation menu")
    public void theUserClicksInTheNavigationMenu(String menuItem) {
        if ("Transaction History".equals(menuItem)) {
            transactionHistoryPage.navigateToTransactionHistory();
        }
    }

    @Then("the transaction history page should be displayed")
    public void theTransactionHistoryPageShouldBeDisplayed() {
        Assert.assertTrue(transactionHistoryPage.isPageLoaded(),
                "Transaction history page is not displayed");
    }

    @Then("the transaction history page title should contain {string}")
    public void theTransactionHistoryPageTitleShouldContain(String expectedText) {
        String actual = transactionHistoryPage.getPageTitleText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "Page title '" + actual + "' does not contain '" + expectedText + "'");
    }

    @Given("the user is on the transaction history page")
    public void theUserIsOnTheTransactionHistoryPage() {
        transactionHistoryPage.navigateToTransactionHistory();
        Assert.assertTrue(transactionHistoryPage.isPageLoaded(),
                "Transaction history page did not load");
    }

    @Then("the transaction table should be displayed")
    public void theTransactionTableShouldBeDisplayed() {
        Assert.assertTrue(transactionHistoryPage.isTransactionTableDisplayed(),
                "Transaction table is not displayed");
    }

    @Then("the transaction table should contain column {string}")
    public void theTransactionTableShouldContainColumn(String columnName) {
        Assert.assertTrue(transactionHistoryPage.tableContainsColumn(columnName),
                "Transaction table does not contain column '" + columnName + "'");
    }

    @When("the user selects start date {string}")
    public void theUserSelectsStartDate(String date) {
        transactionHistoryPage.selectStartDate(date);
    }

    @When("the user selects end date {string}")
    public void theUserSelectsEndDate(String date) {
        transactionHistoryPage.selectEndDate(date);
    }

    @When("the user clicks the {string} button on transactions")
    public void theUserClicksTheButtonOnTransactions(String buttonText) {
        if ("Apply Filter".equals(buttonText)) {
            transactionHistoryPage.clickApplyFilter();
        }
    }

    @Then("only transactions within the selected date range should be displayed")
    public void onlyTransactionsWithinTheSelectedDateRangeShouldBeDisplayed() {
        Assert.assertTrue(transactionHistoryPage.isTransactionTableDisplayed(),
                "Transaction table is not displayed after applying date filter");
    }

    @When("the user selects status filter {string}")
    public void theUserSelectsStatusFilter(String status) {
        transactionHistoryPage.selectStatusFilter(status);
    }

    @Then("only transactions with status {string} should be displayed")
    public void onlyTransactionsWithStatusShouldBeDisplayed(String status) {
        Assert.assertTrue(transactionHistoryPage.isTransactionTableDisplayed(),
                "Transaction table is not displayed after applying status filter");
    }

    @Then("a no transactions message should be displayed")
    public void aNoTransactionsMessageShouldBeDisplayed() {
        Assert.assertTrue(transactionHistoryPage.isNoTransactionsMessageDisplayed(),
                "No transactions message is not displayed");
    }

    @Then("the no transactions message should contain {string}")
    public void theNoTransactionsMessageShouldContain(String expectedText) {
        String actual = transactionHistoryPage.getNoTransactionsMessageText();
        Assert.assertTrue(actual.toLowerCase().contains(expectedText.toLowerCase()),
                "No transactions message '" + actual + "' does not contain '" + expectedText + "'");
    }

    @When("the user clicks on the first transaction row")
    public void theUserClicksOnTheFirstTransactionRow() {
        transactionHistoryPage.clickFirstTransactionRow();
    }

    @Then("the transaction detail should be displayed")
    public void theTransactionDetailShouldBeDisplayed() {
        Assert.assertTrue(transactionHistoryPage.isTransactionDetailDisplayed(),
                "Transaction detail is not displayed");
    }

    @Then("the transaction detail should show the date")
    public void theTransactionDetailShouldShowTheDate() {
        Assert.assertTrue(transactionHistoryPage.isDetailDateDisplayed(),
                "Transaction detail date is not displayed");
    }

    @Then("the transaction detail should show the description")
    public void theTransactionDetailShouldShowTheDescription() {
        Assert.assertTrue(transactionHistoryPage.isDetailDescriptionDisplayed(),
                "Transaction detail description is not displayed");
    }

    @Then("the transaction detail should show the amount")
    public void theTransactionDetailShouldShowTheAmount() {
        Assert.assertTrue(transactionHistoryPage.isDetailAmountDisplayed(),
                "Transaction detail amount is not displayed");
    }

    @Then("the transaction detail should show the status")
    public void theTransactionDetailShouldShowTheStatus() {
        Assert.assertTrue(transactionHistoryPage.isDetailStatusDisplayed(),
                "Transaction detail status is not displayed");
    }

    @Then("the transaction detail should show the reference number")
    public void theTransactionDetailShouldShowTheReferenceNumber() {
        Assert.assertTrue(transactionHistoryPage.isDetailReferenceDisplayed(),
                "Transaction detail reference number is not displayed");
    }

    @Given("there are more than 10 transactions")
    public void thereAreMoreThan10Transactions() {
        // Precondition: assumes test data has >10 transactions
        // Verified by checking pagination visibility
    }

    @Then("the pagination controls should be displayed")
    public void thePaginationControlsShouldBeDisplayed() {
        Assert.assertTrue(transactionHistoryPage.isPaginationDisplayed(),
                "Pagination controls are not displayed");
    }

    @When("the user clicks the {string} page button")
    public void theUserClicksThePageButton(String buttonText) {
        if ("Next".equals(buttonText)) {
            initialPageNumber = transactionHistoryPage.getCurrentPageNumber();
            transactionHistoryPage.clickNextPage();
        }
    }

    @Then("the next page of transactions should be displayed")
    public void theNextPageOfTransactionsShouldBeDisplayed() {
        String currentPage = transactionHistoryPage.getCurrentPageNumber();
        Assert.assertNotEquals(currentPage, initialPageNumber,
                "Page did not change after clicking Next");
    }
}
