package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the User Profile page.
 * Includes backup locators for self-healing support.
 */
public class ProfilePage extends BasePage {

    @FindBy(id = "display-name-input")
    private WebElement displayNameField;

    @FindBy(id = "profile-email-input")
    private WebElement emailField;

    @FindBy(id = "phone-input")
    private WebElement phoneField;

    @FindBy(id = "save-profile-button")
    private WebElement saveButton;

    @FindBy(id = "cancel-profile-button")
    private WebElement cancelButton;

    @FindBy(css = ".profile-success")
    private WebElement successMessage;

    @FindBy(css = ".profile-error")
    private WebElement errorMessage;

    @FindBy(css = ".profile-page")
    private WebElement profilePageContainer;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "displayNameField", List.of(
                    By.name("displayName"),
                    By.cssSelector("input[placeholder*='name']"),
                    By.cssSelector("[data-testid='profile-display-name']")
            ),
            "emailField", List.of(
                    By.name("email"),
                    By.cssSelector("input[type='email']"),
                    By.cssSelector("[data-testid='profile-email']")
            ),
            "phoneField", List.of(
                    By.name("phone"),
                    By.cssSelector("input[type='tel']"),
                    By.cssSelector("[data-testid='profile-phone']")
            ),
            "saveButton", List.of(
                    By.cssSelector("button[type='submit']"),
                    By.xpath("//button[contains(text(),'Save')]"),
                    By.cssSelector("[data-testid='profile-save']")
            ),
            "cancelButton", List.of(
                    By.xpath("//button[contains(text(),'Cancel')]"),
                    By.cssSelector("[data-testid='profile-cancel']")
            )
    );

    public ProfilePage(WebDriver driver) {
        super(driver);
    }

    public void navigateToProfilePage() {
        navigateTo("/profile");
        log.info("Navigated to profile page");
    }

    public boolean isPageLoaded() {
        try {
            return isElementVisible(profilePageContainer)
                    && isElementVisible(displayNameField);
        } catch (Exception e) {
            log.warn("Profile page not fully loaded: {}", e.getMessage());
            return false;
        }
    }

    public void updateDisplayName(String name) {
        log.info("Updating display name to: {}", name);
        waitAndType(displayNameField, name);
    }

    public void clearDisplayName() {
        log.info("Clearing display name field");
        WebElement el = waitForVisibility(displayNameField);
        el.clear();
    }

    public void updatePhoneNumber(String phone) {
        log.info("Updating phone number to: {}", phone);
        waitAndType(phoneField, phone);
    }

    public void clickSaveChanges() {
        log.info("Clicking 'Save Changes' button");
        waitAndClick(saveButton);
    }

    public void clickCancel() {
        log.info("Clicking 'Cancel' button");
        waitAndClick(cancelButton);
    }

    public boolean isSuccessMessageDisplayed() {
        return isElementVisible(successMessage);
    }

    public String getSuccessMessageText() {
        return waitAndGetText(successMessage);
    }

    public boolean isErrorMessageDisplayed() {
        return isElementVisible(errorMessage);
    }

    public String getErrorMessageText() {
        return waitAndGetText(errorMessage);
    }

    public boolean isDisplayNamePrePopulated() {
        String value = waitForVisibility(displayNameField).getAttribute("value");
        return value != null && !value.isEmpty();
    }

    public boolean isEmailPrePopulated() {
        String value = waitForVisibility(emailField).getAttribute("value");
        return value != null && !value.isEmpty();
    }

    public boolean isPhoneFieldVisible() {
        return isElementVisible(phoneField);
    }

    public boolean isEmailReadOnly() {
        String readOnly = waitForVisibility(emailField).getAttribute("readonly");
        String disabled = waitForVisibility(emailField).getAttribute("disabled");
        return "true".equals(readOnly) || "true".equals(disabled);
    }

    public String getDisplayNameValue() {
        return waitForVisibility(displayNameField).getAttribute("value");
    }
}
