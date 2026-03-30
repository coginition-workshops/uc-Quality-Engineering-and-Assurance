package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Dashboard page (post-login landing page).
 */
public class DashboardPage extends BasePage {

    @FindBy(css = ".dashboard-header")
    private WebElement dashboardHeader;

    @FindBy(css = ".user-name")
    private WebElement userName;

    @FindBy(css = ".logout-button")
    private WebElement logoutButton;

    @FindBy(css = ".nav-menu")
    private WebElement navigationMenu;

    @FindBy(css = ".dashboard-content")
    private WebElement dashboardContent;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "dashboardHeader", List.of(
                    By.tagName("h1"),
                    By.xpath("//div[contains(@class,'header')]"),
                    By.cssSelector("[data-testid='dashboard-header']")
            ),
            "logoutButton", List.of(
                    By.xpath("//button[contains(text(),'Logout')]"),
                    By.xpath("//a[contains(text(),'Sign out')]"),
                    By.cssSelector("[data-testid='logout-btn']")
            )
    );

    public DashboardPage(WebDriver driver) {
        super(driver);
    }

    public boolean isPageLoaded() {
        try {
            waitForPageLoad();
            return isElementVisible(dashboardContent);
        } catch (Exception e) {
            return false;
        }
    }

    public String getUserName() {
        return waitAndGetText(userName);
    }

    public String getHeaderText() {
        return waitAndGetText(dashboardHeader);
    }

    public void clickLogout() {
        log.info("Clicking logout button");
        waitAndClick(logoutButton);
    }

    public boolean isNavigationMenuVisible() {
        return isElementVisible(navigationMenu);
    }
}
