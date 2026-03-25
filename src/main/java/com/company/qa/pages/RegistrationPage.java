package com.company.qa.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;

import java.util.List;
import java.util.Map;

/**
 * Page Object for the Registration / Sign-up page.
 */
public class RegistrationPage extends BasePage {

    @FindBy(id = "username-input")
    private WebElement usernameField;

    @FindBy(id = "email-input")
    private WebElement emailField;

    @FindBy(id = "password-input")
    private WebElement passwordField;

    @FindBy(id = "confirm-password-input")
    private WebElement confirmPasswordField;

    @FindBy(id = "register-button")
    private WebElement registerButton;

    @FindBy(css = ".error-message")
    private WebElement errorMessage;

    @FindBy(css = ".success-message")
    private WebElement successMessage;

    public static final Map<String, List<By>> BACKUP_LOCATORS = Map.of(
            "usernameField", List.of(
                    By.name("username"),
                    By.cssSelector("input[placeholder*='username']"),
                    By.cssSelector("[data-testid='register-username']")
            ),
            "registerButton", List.of(
                    By.cssSelector("button[type='submit']"),
                    By.xpath("//button[contains(text(),'Register')]"),
                    By.xpath("//button[contains(text(),'Sign up')]"),
                    By.cssSelector("[data-testid='register-submit']")
            )
    );

    public RegistrationPage(WebDriver driver) {
        super(driver);
    }

    public void navigateToRegistrationPage() {
        navigateTo("/register");
        log.info("Navigated to registration page");
    }

    public boolean isPageLoaded() {
        try {
            return isElementVisible(usernameField)
                    && isElementVisible(emailField)
                    && isElementVisible(registerButton);
        } catch (Exception e) {
            return false;
        }
    }

    public void enterUsername(String username) {
        waitAndType(usernameField, username);
    }

    public void enterEmail(String email) {
        waitAndType(emailField, email);
    }

    public void enterPassword(String password) {
        waitAndType(passwordField, password);
    }

    public void enterConfirmPassword(String confirmPassword) {
        waitAndType(confirmPasswordField, confirmPassword);
    }

    public void clickRegisterButton() {
        waitAndClick(registerButton);
    }

    public void register(String username, String email, String password) {
        enterUsername(username);
        enterEmail(email);
        enterPassword(password);
        enterConfirmPassword(password);
        clickRegisterButton();
    }

    public boolean isErrorDisplayed() {
        return isElementVisible(errorMessage);
    }

    public String getErrorText() {
        return waitAndGetText(errorMessage);
    }

    public boolean isSuccessDisplayed() {
        return isElementVisible(successMessage);
    }

    public String getSuccessText() {
        return waitAndGetText(successMessage);
    }
}
