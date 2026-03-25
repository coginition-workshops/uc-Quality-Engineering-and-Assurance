package com.company.qa.hooks;

import com.company.qa.utils.DriverFactory;
import com.company.qa.utils.LocatorStore;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Cucumber hooks for test lifecycle management.
 * Handles driver setup/teardown, screenshots on failure, and healing counter resets.
 */
public class CucumberHooks {

    private static final Logger log = LoggerFactory.getLogger(CucumberHooks.class);

    @Before
    public void setUp(Scenario scenario) {
        log.info("=== Starting scenario: {} ===", scenario.getName());
        log.info("Tags: {}", scenario.getSourceTagNames());

        // Initialize driver (creates new if not exists for this thread)
        DriverFactory.getDriver();

        // Reset per-run healing counters
        LocatorStore.getInstance().resetHealingCounters();
    }

    @After
    public void tearDown(Scenario scenario) {
        log.info("=== Finished scenario: {} — Status: {} ===",
                scenario.getName(), scenario.getStatus());

        WebDriver driver = DriverFactory.getDriver();

        // Capture screenshot on failure
        if (scenario.isFailed()) {
            try {
                byte[] screenshot = ((TakesScreenshot) driver)
                        .getScreenshotAs(OutputType.BYTES);
                scenario.attach(screenshot, "image/png",
                        "Screenshot-" + scenario.getName());
                log.info("Screenshot captured for failed scenario: {}", scenario.getName());
            } catch (Exception e) {
                log.warn("Failed to capture screenshot: {}", e.getMessage());
            }
        }

        // Quit driver
        DriverFactory.quitDriver();
    }
}
