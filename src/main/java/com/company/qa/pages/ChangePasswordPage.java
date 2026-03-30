package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Change Password section in Account Settings.
 * Includes backup locators for self-healing support.
 */
public class ChangePasswordPage extends BasePage {

    @FindBy(id = "current-password-input")
    private WebElement currentPasswordField;

    @FindBy(id = "new-password-input")
    private WebElement newPasswordField;

    @FindBy(id = "confirm-new-password-input")
    private WebElement confirmNewPasswordField;

    @FindBy(id = "update-password-button")
    private WebElement updatePasswordButton;

    @FindBy(css = ".change-password-form")
    private WebElement changePasswordForm;

    @FindBy(css = ".change-password-success")
    private WebElement successMessage;

    @FindBy(css = ".change-password-error")
    private WebElement errorMessage;

    @FindBy(linkText = "Change Password")
    private WebElement changePasswordLink;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "currentPasswordField", List.of(
                    By.name("currentPassword"),
                    By.cssSelector("input[placeholder*='current']"),
                    By.cssSelector("[data-testid='current-password']")
            ),
            "newPasswordField", List.of(
                    By.name("newPassword"),
                    By.cssSelector("input[placeholder*='new password']"),
                    By.cssSelector("[data-testid='new-password']")
            ),
            "confirmNewPasswordField", List.of(
                    By.name("confirmNewPassword"),
                    By.cssSelector("input[placeholder*='confirm']"),
                    By.cssSelector("[data-testid='confirm-new-password']")
            ),
            "updatePasswordButton", List.of(
                    By.cssSelector("button[type='submit']"),
                    By.xpath("//button[contains(text(),'Update Password')]"),
                    By.cssSelector("[data-testid='update-password']")
            ),
            "changePasswordLink", List.of(
                    By.xpath("//a[contains(text(),'Change Password')]"),
                    By.xpath("//button[contains(text(),'Change Password')]"),
                    By.cssSelector("[data-testid='change-password-link']")
            )
    );

    public ChangePasswordPage(WebDriver driver) {
        super(driver);
    }

    public void navigateToSettings() {
        navigateTo("/settings");
        log.info("Navigated to account settings page");
    }

    public void clickChangePasswordLink() {
        log.info("Clicking 'Change Password' link");
        waitAndClick(changePasswordLink);
    }

    public boolean isChangePasswordFormDisplayed() {
        return isElementVisible(changePasswordForm);
    }

    public boolean isCurrentPasswordFieldDisplayed() {
        return isElementVisible(currentPasswordField);
    }

    public boolean isNewPasswordFieldDisplayed() {
        return isElementVisible(newPasswordField);
    }

    public boolean isConfirmNewPasswordFieldDisplayed() {
        return isElementVisible(confirmNewPasswordField);
    }

    public void enterCurrentPassword(String password) {
        log.info("Entering current password");
        waitAndType(currentPasswordField, password);
    }

    public void enterNewPassword(String password) {
        log.info("Entering new password");
        waitAndType(newPasswordField, password);
    }

    public void enterConfirmNewPassword(String password) {
        log.info("Entering confirm new password");
        waitAndType(confirmNewPasswordField, password);
    }

    public void clickUpdatePassword() {
        log.info("Clicking 'Update Password' button");
        waitAndClick(updatePasswordButton);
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
}
