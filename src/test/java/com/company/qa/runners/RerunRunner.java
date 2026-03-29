package com.company.qa.runners;

import io.cucumber.testng.AbstractTestNGCucumberTests;
import io.cucumber.testng.CucumberOptions;

/**
 * Reruns failed scenarios from the previous test run.
 * Reads the list of failed scenarios from target/rerun.txt.
 */
@CucumberOptions(
        features = "@target/rerun.txt",
        glue = {
                "com.company.qa.stepdefs",
                "com.company.qa.hooks"
        },
        plugin = {
                "pretty",
                "io.qameta.allure.cucumber7jvm.AllureCucumber7Jvm",
                "json:target/cucumber-rerun-report.json"
        },
        monochrome = true
)
public class RerunRunner extends AbstractTestNGCucumberTests {
}
