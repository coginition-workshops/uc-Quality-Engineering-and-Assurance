package com.company.qa.config;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

/**
 * Centralized test configuration loaded from config.properties
 * with system property overrides for CI/CD flexibility.
 */
public class TestConfig {

    private static final Properties properties = new Properties();
    private static TestConfig instance;

    private TestConfig() {
        loadProperties();
    }

    public static synchronized TestConfig getInstance() {
        if (instance == null) {
            instance = new TestConfig();
        }
        return instance;
    }

    private void loadProperties() {
        try (InputStream input = getClass().getClassLoader()
                .getResourceAsStream("config.properties")) {
            if (input != null) {
                properties.load(input);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to load config.properties", e);
        }
    }

    /**
     * Get a property value. System properties take precedence over config file values.
     * Environment variables are checked as a fallback.
     */
    public String get(String key) {
        String sysVal = System.getProperty(key);
        if (sysVal != null) {
            return sysVal;
        }
        String envVal = System.getenv(key.toUpperCase().replace(".", "_"));
        if (envVal != null) {
            return envVal;
        }
        return properties.getProperty(key);
    }

    public String get(String key, String defaultValue) {
        String value = get(key);
        return value != null ? value : defaultValue;
    }

    public int getInt(String key, int defaultValue) {
        String value = get(key);
        if (value != null) {
            try {
                return Integer.parseInt(value);
            } catch (NumberFormatException e) {
                return defaultValue;
            }
        }
        return defaultValue;
    }

    public boolean getBoolean(String key, boolean defaultValue) {
        String value = get(key);
        return value != null ? Boolean.parseBoolean(value) : defaultValue;
    }

    // Convenience accessors
    public String getBaseUrl() {
        return get("app.base.url", "http://localhost:3000");
    }

    public String getBrowser() {
        return get("browser", "chrome");
    }

    public boolean isHeadless() {
        return getBoolean("headless", true);
    }

    public int getImplicitWait() {
        return getInt("implicit.wait.seconds", 10);
    }

    public int getExplicitWait() {
        return getInt("explicit.wait.seconds", 15);
    }

    public int getPageLoadTimeout() {
        return getInt("page.load.timeout.seconds", 30);
    }

    public String getJiraBaseUrl() {
        return get("jira.base.url", "");
    }

    public String getJiraApiToken() {
        return get("jira.api.token", "");
    }

    public String getJiraUserEmail() {
        return get("jira.user.email", "");
    }

    public String getJiraProjectKey() {
        return get("jira.project.key", "PROJ");
    }

    public double getSelfHealingThreshold() {
        String value = get("self.healing.threshold", "0.7");
        return Double.parseDouble(value);
    }

    public int getMaxRetries() {
        return getInt("max.retries", 3);
    }

    public int getMaxHealingCycles() {
        return getInt("max.healing.cycles", 3);
    }

    public String getSeleniumGridUrl() {
        return get("selenium.grid.url", "");
    }

    public String getSlackWebhookUrl() {
        return get("slack.webhook.url", "");
    }
}
