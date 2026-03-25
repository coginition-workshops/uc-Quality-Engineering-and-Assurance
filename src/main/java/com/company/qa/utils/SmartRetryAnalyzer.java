package com.company.qa.utils;

import com.company.qa.config.TestConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

import java.time.Duration;

/**
 * Intelligent retry analyzer that categorizes failures and applies
 * appropriate retry strategies with exponential backoff.
 *
 * <p>Failure categories:
 * <ul>
 *   <li>STALE_ELEMENT — StaleElementReferenceException (retryable)</li>
 *   <li>TIMEOUT — TimeoutException, page load (retryable)</li>
 *   <li>NETWORK — WebDriverException with connection errors (retryable)</li>
 *   <li>LOCATOR_BROKEN — NoSuchElementException (route to self-healing)</li>
 *   <li>APP_BUG — AssertionError, unexpected state (NOT retryable)</li>
 * </ul>
 */
public class SmartRetryAnalyzer implements IRetryAnalyzer {

    private static final Logger log = LoggerFactory.getLogger(SmartRetryAnalyzer.class);
    private final int maxRetries;
    private int retryCount = 0;

    public SmartRetryAnalyzer() {
        this.maxRetries = TestConfig.getInstance().getMaxRetries();
    }

    @Override
    public boolean retry(ITestResult result) {
        if (retryCount >= maxRetries) {
            log.warn("Max retries ({}) reached for test: {}", maxRetries,
                    result.getMethod().getMethodName());
            return false;
        }

        Throwable throwable = result.getThrowable();
        FailureCategory category = categorize(throwable);

        switch (category) {
            case STALE_ELEMENT, TIMEOUT, NETWORK -> {
                retryCount++;
                long backoffMs = calculateBackoff(retryCount);
                log.info("Retrying test '{}' (attempt {}/{}) [{}] — backoff {}ms",
                        result.getMethod().getMethodName(),
                        retryCount, maxRetries, category, backoffMs);
                sleep(backoffMs);
                return true;
            }
            case LOCATOR_BROKEN -> {
                log.warn("Locator broken for test '{}'. Self-healing should handle this.",
                        result.getMethod().getMethodName());
                retryCount++;
                return retryCount <= 1; // retry once to let self-healing kick in
            }
            case APP_BUG -> {
                log.error("Application bug detected in test '{}'. NOT retrying. Error: {}",
                        result.getMethod().getMethodName(),
                        throwable != null ? throwable.getMessage() : "unknown");
                return false;
            }
            default -> {
                return false;
            }
        }
    }

    /**
     * Categorize the failure based on the exception type and message.
     */
    public FailureCategory categorize(Throwable throwable) {
        if (throwable == null) {
            return FailureCategory.APP_BUG;
        }

        String className = throwable.getClass().getSimpleName();
        String message = throwable.getMessage() != null
                ? throwable.getMessage().toLowerCase() : "";

        if (className.contains("StaleElementReferenceException")) {
            return FailureCategory.STALE_ELEMENT;
        }
        if (className.contains("TimeoutException")
                || message.contains("timed out")
                || message.contains("timeout")) {
            return FailureCategory.TIMEOUT;
        }
        if (className.contains("WebDriverException")
                && (message.contains("connection refused")
                || message.contains("unable to connect")
                || message.contains("net::err")
                || message.contains("unreachable"))) {
            return FailureCategory.NETWORK;
        }
        if (className.contains("NoSuchElementException")
                || className.contains("ElementNotInteractableException")) {
            return FailureCategory.LOCATOR_BROKEN;
        }
        if (className.contains("AssertionError")
                || className.contains("AssertionFailedError")
                || className.contains("ComparisonFailure")) {
            return FailureCategory.APP_BUG;
        }

        return FailureCategory.APP_BUG;
    }

    /**
     * Exponential backoff: 500ms, 2s, 8s (base 500ms * 4^(attempt-1))
     */
    private long calculateBackoff(int attempt) {
        long baseMs = 500;
        long backoff = (long) (baseMs * Math.pow(4, attempt - 1));
        return Math.min(backoff, Duration.ofSeconds(30).toMillis());
    }

    private void sleep(long ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    public int getRetryCount() {
        return retryCount;
    }

    public enum FailureCategory {
        STALE_ELEMENT,
        TIMEOUT,
        NETWORK,
        LOCATOR_BROKEN,
        APP_BUG
    }
}
