package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Login page.
 * Includes backup locators for self-healing support.
 */
public class LoginPage extends BasePage {

    // --- Primary Locators ---

    @FindBy(id = "email-input")
    private WebElement emailField;

    @FindBy(id = "password-input")
    private WebElement passwordField;

    @FindBy(id = "login-button")
    private WebElement loginButton;

    @FindBy(css = ".error-message")
    private WebElement errorMessage;

    @FindBy(css = ".welcome-message")
    private WebElement welcomeMessage;

    @FindBy(css = ".account-locked-message")
    private WebElement accountLockedMessage;

    // --- Backup Locators for Self-Healing ---

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "emailField", List.of(
                    By.name("email"),
                    By.cssSelector("input[type='email']"),
                    By.xpath("//input[@placeholder='Enter your email']"),
                    By.cssSelector("[data-testid='login-email']")
            ),
            "passwordField", List.of(
                    By.name("password"),
                    By.cssSelector("input[type='password']"),
                    By.xpath("//input[@placeholder='Enter your password']"),
                    By.cssSelector("[data-testid='login-password']")
            ),
            "loginButton", List.of(
                    By.cssSelector("button[type='submit']"),
                    By.xpath("//button[contains(text(),'Log in')]"),
                    By.xpath("//button[contains(text(),'Sign in')]"),
                    By.cssSelector("[data-testid='login-submit']")
            ),
            "errorMessage", List.of(
                    By.cssSelector(".alert-danger"),
                    By.cssSelector("[role='alert']"),
                    By.xpath("//*[contains(@class,'error')]")
            )
    );

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    // --- Actions ---

    public void navigateToLoginPage() {
        navigateTo("/login");
        log.info("Navigated to login page");
    }

    public boolean isPageLoaded() {
        try {
            return isElementVisible(emailField)
                    && isElementVisible(passwordField)
                    && isElementVisible(loginButton);
        } catch (Exception e) {
            log.warn("Login page not fully loaded: {}", e.getMessage());
            return false;
        }
    }

    public void enterEmail(String email) {
        log.info("Entering email: {}", email);
        waitAndType(emailField, email);
    }

    public void enterPassword(String password) {
        log.info("Entering password: ****");
        waitAndType(passwordField, password);
    }

    public void clickLoginButton() {
        log.info("Clicking login button");
        waitAndClick(loginButton);
    }

    public void login(String email, String password) {
        enterEmail(email);
        enterPassword(password);
        clickLoginButton();
    }

    // --- Verifications ---

    public boolean isErrorMessageDisplayed() {
        return isElementVisible(errorMessage);
    }

    public String getErrorMessageText() {
        return waitAndGetText(errorMessage);
    }

    public boolean isDashboardDisplayed() {
        try {
            return waitForUrlContains("/dashboard")
                    || waitForUrlContains("/home");
        } catch (Exception e) {
            return false;
        }
    }

    public String getWelcomeMessageText() {
        return waitAndGetText(welcomeMessage);
    }

    public boolean isAccountLockedMessageDisplayed() {
        return isElementVisible(accountLockedMessage);
    }

    public String getAccountLockedMessageText() {
        return waitAndGetText(accountLockedMessage);
    }

    public boolean isOnLoginPage() {
        return getCurrentUrl().contains("/login");
    }
}
