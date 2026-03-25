package com.company.qa.runners;

import io.cucumber.testng.AbstractTestNGCucumberTests;
import io.cucumber.testng.CucumberOptions;
import org.testng.annotations.DataProvider;

/**
 * Cucumber-TestNG runner for executing BDD scenarios.
 *
 * <p>Configuration:
 * <ul>
 *   <li>features: src/test/resources/features</li>
 *   <li>glue: step definitions + hooks packages</li>
 *   <li>tags: controlled via system property cucumber.filter.tags (default @smoke)</li>
 *   <li>plugins: Allure, rerun (for retry), JSON report</li>
 *   <li>parallel: enabled via DataProvider</li>
 * </ul>
 */
@CucumberOptions(
        features = "src/test/resources/features",
        glue = {
                "com.company.qa.stepdefs",
                "com.company.qa.hooks"
        },
        plugin = {
                "pretty",
                "io.qameta.allure.cucumber7jvm.AllureCucumber7Jvm",
                "rerun:target/rerun.txt",
                "json:target/cucumber-report.json",
                "html:target/cucumber-html-report.html"
        },
        monochrome = true
)
public class TestRunner extends AbstractTestNGCucumberTests {

    @Override
    @DataProvider(parallel = true)
    public Object[][] scenarios() {
        return super.scenarios();
    }
}
