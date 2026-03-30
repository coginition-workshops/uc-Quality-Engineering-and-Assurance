package com.company.qa.utils;

import com.company.qa.config.TestConfig;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Slack notification utility for sending test results, alerts, and healing reports.
 */
public class SlackNotifier {

    private static final Logger log = LoggerFactory.getLogger(SlackNotifier.class);
    private final String webhookUrl;

    public SlackNotifier() {
        this.webhookUrl = TestConfig.getInstance().getSlackWebhookUrl();
    }

    /**
     * Send a message to the configured Slack channel.
     */
    public void send(String message) {
        if (webhookUrl == null || webhookUrl.isEmpty()) {
            log.warn("Slack webhook URL not configured. Skipping notification.");
            return;
        }

        try {
            String payload = String.format("{\"text\": \"%s\"}",
                    message.replace("\"", "\\\"").replace("\n", "\\n"));

            int statusCode = RestAssured.given()
                    .contentType(ContentType.JSON)
                    .body(payload)
                    .post(webhookUrl)
                    .statusCode();

            if (statusCode == 200) {
                log.info("Slack notification sent successfully");
            } else {
                log.warn("Slack notification returned status: {}", statusCode);
            }
        } catch (Exception e) {
            log.error("Failed to send Slack notification: {}", e.getMessage());
        }
    }

    /**
     * Send a test results summary to Slack.
     */
    public void sendTestResults(int total, int passed, int failed, int skipped,
                                String reportUrl) {
        String emoji = failed > 0 ? ":x:" : ":white_check_mark:";
        String message = String.format(
                "%s *QA Test Results*\\n"
                        + "Total: %d | Passed: %d | Failed: %d | Skipped: %d\\n"
                        + "Report: %s",
                emoji, total, passed, failed, skipped,
                reportUrl != null ? reportUrl : "N/A");
        send(message);
    }

    /**
     * Send a self-healing alert to Slack.
     */
    public void sendHealingAlert(String elementName, String oldLocator,
                                 String newLocator, double score) {
        String message = String.format(
                ":wrench: *Self-Healing Event*\\n"
                        + "Element: `%s`\\n"
                        + "Old: `%s`\\n"
                        + "Healed: `%s`\\n"
                        + "Similarity: %.0f%%",
                elementName, oldLocator, newLocator, score * 100);
        send(message);
    }

    /**
     * Send an escalation alert to Slack.
     */
    public void sendEscalation(String testName, String reason) {
        String message = String.format(
                ":rotating_light: *Escalation Required*\\n"
                        + "Test: `%s`\\n"
                        + "Reason: %s\\n"
                        + "Action: Manual review needed",
                testName, reason);
        send(message);
    }
}
