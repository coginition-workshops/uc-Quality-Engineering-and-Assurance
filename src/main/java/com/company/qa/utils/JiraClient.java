package com.company.qa.utils;

import com.company.qa.config.TestConfig;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.*;

/**
 * REST client for Jira API integration.
 * Reads user stories, updates statuses, and creates bug tickets.
 */
public class JiraClient {

    private static final Logger log = LoggerFactory.getLogger(JiraClient.class);
    private final String baseUrl;
    private final String apiToken;
    private final String userEmail;
    private final String projectKey;

    public JiraClient() {
        TestConfig config = TestConfig.getInstance();
        this.baseUrl = config.getJiraBaseUrl();
        this.apiToken = config.getJiraApiToken();
        this.userEmail = config.getJiraUserEmail();
        this.projectKey = config.getJiraProjectKey();
    }

    /**
     * Fetch user stories ready for QA automation from Jira.
     *
     * @param jql JQL query (e.g., "project = PROJ AND status = 'Ready for QA Automation'")
     * @return list of story maps with key, summary, description, acceptanceCriteria
     */
    public List<Map<String, String>> fetchStories(String jql) {
        log.info("Fetching Jira stories with JQL: {}", jql);
        List<Map<String, String>> stories = new ArrayList<>();

        Response response = RestAssured.given()
                .baseUri(baseUrl)
                .basePath("/rest/api/3/search")
                .auth().preemptive().basic(userEmail, apiToken)
                .contentType(ContentType.JSON)
                .queryParam("jql", jql)
                .queryParam("fields", "summary,description,customfield_10100")
                .queryParam("maxResults", 50)
                .get();

        if (response.statusCode() == 200) {
            List<Map<String, Object>> issues = response.jsonPath().getList("issues");
            for (Map<String, Object> issue : issues) {
                Map<String, String> story = new HashMap<>();
                story.put("key", (String) issue.get("key"));

                @SuppressWarnings("unchecked")
                Map<String, Object> fields = (Map<String, Object>) issue.get("fields");
                story.put("summary", (String) fields.get("summary"));

                Object desc = fields.get("description");
                story.put("description", desc != null ? desc.toString() : "");

                Object ac = fields.get("customfield_10100");
                story.put("acceptanceCriteria", ac != null ? ac.toString() : "");

                stories.add(story);
            }
            log.info("Fetched {} stories from Jira", stories.size());
        } else {
            log.error("Jira API returned status {}: {}",
                    response.statusCode(), response.body().asString());
        }

        return stories;
    }

    /**
     * Update the status of a Jira issue via transition.
     */
    public void updateStatus(String issueKey, String transitionId) {
        log.info("Updating Jira issue {} with transition {}", issueKey, transitionId);

        String body = String.format("{\"transition\": {\"id\": \"%s\"}}", transitionId);

        Response response = RestAssured.given()
                .baseUri(baseUrl)
                .basePath("/rest/api/3/issue/" + issueKey + "/transitions")
                .auth().preemptive().basic(userEmail, apiToken)
                .contentType(ContentType.JSON)
                .body(body)
                .post();

        if (response.statusCode() == 204) {
            log.info("Issue {} transitioned successfully", issueKey);
        } else {
            log.error("Failed to transition {}: {} {}",
                    issueKey, response.statusCode(), response.body().asString());
        }
    }

    /**
     * Add a comment to a Jira issue (e.g., test results summary).
     */
    public void addComment(String issueKey, String commentBody) {
        log.info("Adding comment to Jira issue {}", issueKey);

        String body = String.format(
                "{\"body\":{\"type\":\"doc\",\"version\":1,\"content\":[{\"type\":\"paragraph\",\"content\":[{\"type\":\"text\",\"text\":\"%s\"}]}]}}",
                commentBody.replace("\"", "\\\""));

        RestAssured.given()
                .baseUri(baseUrl)
                .basePath("/rest/api/3/issue/" + issueKey + "/comment")
                .auth().preemptive().basic(userEmail, apiToken)
                .contentType(ContentType.JSON)
                .body(body)
                .post();
    }

    /**
     * Create a bug ticket in Jira.
     */
    public String createBug(String summary, String description, String linkedStoryKey) {
        log.info("Creating bug ticket linked to {}", linkedStoryKey);

        String body = String.format("""
                {
                  "fields": {
                    "project": {"key": "%s"},
                    "summary": "%s",
                    "description": {
                      "type": "doc", "version": 1,
                      "content": [{"type": "paragraph", "content": [{"type": "text", "text": "%s"}]}]
                    },
                    "issuetype": {"name": "Bug"}
                  }
                }
                """, projectKey, summary.replace("\"", "\\\""),
                description.replace("\"", "\\\""));

        Response response = RestAssured.given()
                .baseUri(baseUrl)
                .basePath("/rest/api/3/issue")
                .auth().preemptive().basic(userEmail, apiToken)
                .contentType(ContentType.JSON)
                .body(body)
                .post();

        if (response.statusCode() == 201) {
            String bugKey = response.jsonPath().getString("key");
            log.info("Bug created: {}", bugKey);
            return bugKey;
        } else {
            log.error("Failed to create bug: {} {}",
                    response.statusCode(), response.body().asString());
            return null;
        }
    }
}
