package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Forgot Password page.
 * Includes backup locators for self-healing support.
 */
public class ForgotPasswordPage extends BasePage {

    @FindBy(id = "forgot-email-input")
    private WebElement emailField;

    @FindBy(id = "send-reset-link-button")
    private WebElement sendResetLinkButton;

    @FindBy(css = ".forgot-password-success")
    private WebElement successMessage;

    @FindBy(css = ".forgot-password-error")
    private WebElement errorMessage;

    @FindBy(css = ".forgot-password-form")
    private WebElement forgotPasswordForm;

    @FindBy(linkText = "Back to Login")
    private WebElement backToLoginLink;

    @FindBy(linkText = "Forgot Password?")
    private WebElement forgotPasswordLink;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "emailField", List.of(
                    By.name("email"),
                    By.cssSelector("input[type='email']"),
                    By.xpath("//input[@placeholder='Enter your email']"),
                    By.cssSelector("[data-testid='forgot-password-email']")
            ),
            "sendResetLinkButton", List.of(
                    By.cssSelector("button[type='submit']"),
                    By.xpath("//button[contains(text(),'Send Reset Link')]"),
                    By.xpath("//button[contains(text(),'Reset')]"),
                    By.cssSelector("[data-testid='send-reset-link']")
            ),
            "backToLoginLink", List.of(
                    By.xpath("//a[contains(text(),'Back to Login')]"),
                    By.xpath("//a[contains(text(),'Login')]"),
                    By.cssSelector("[data-testid='back-to-login']")
            )
    );

    public ForgotPasswordPage(WebDriver driver) {
        super(driver);
    }

    public void navigateToForgotPasswordPage() {
        navigateTo("/forgot-password");
        log.info("Navigated to forgot password page");
    }

    public boolean isPageLoaded() {
        try {
            return isElementVisible(forgotPasswordForm)
                    && isElementVisible(emailField)
                    && isElementVisible(sendResetLinkButton);
        } catch (Exception e) {
            log.warn("Forgot password page not fully loaded: {}", e.getMessage());
            return false;
        }
    }

    public void clickForgotPasswordLink() {
        log.info("Clicking 'Forgot Password?' link");
        waitAndClick(forgotPasswordLink);
    }

    public void enterEmail(String email) {
        log.info("Entering email: {}", email);
        waitAndType(emailField, email);
    }

    public void clickSendResetLink() {
        log.info("Clicking 'Send Reset Link' button");
        waitAndClick(sendResetLinkButton);
    }

    public void clickBackToLogin() {
        log.info("Clicking 'Back to Login' link");
        waitAndClick(backToLoginLink);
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

    public boolean isFormDisplayed() {
        return isElementVisible(forgotPasswordForm);
    }
}
