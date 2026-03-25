package com.company.qa.utils;

import com.company.qa.config.TestConfig;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.NoSuchElementException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Self-healing WebDriver wrapper that attempts to find elements using
 * DOM similarity scoring when the primary locator fails.
 *
 * <p>When a {@code NoSuchElementException} is thrown, this driver:
 * <ol>
 *   <li>Retrieves the last-known DOM signature of the element from the {@link LocatorStore}</li>
 *   <li>Parses the current page DOM with JSoup</li>
 *   <li>Scores every candidate element against the stored signature</li>
 *   <li>If the best match exceeds the similarity threshold (default 70%), uses it</li>
 *   <li>Records the healing event in the locator store for audit</li>
 * </ol>
 */
public class SelfHealingDriver {

    private static final Logger log = LoggerFactory.getLogger(SelfHealingDriver.class);
    private final WebDriver driver;
    private final LocatorStore locatorStore;
    private final double threshold;
    private final int maxHealingCycles;

    public SelfHealingDriver(WebDriver driver) {
        this.driver = driver;
        this.locatorStore = LocatorStore.getInstance();
        TestConfig config = TestConfig.getInstance();
        this.threshold = config.getSelfHealingThreshold();
        this.maxHealingCycles = config.getMaxHealingCycles();
    }

    /**
     * Find an element with self-healing fallback.
     *
     * @param elementName logical name (e.g., "loginButton")
     * @param primaryLocator the primary By locator
     * @param backupLocators ordered list of backup locators to try first
     * @return the found WebElement
     * @throws NoSuchElementException if healing also fails
     */
    public WebElement findElement(String elementName, By primaryLocator, List<By> backupLocators) {
        // 1. Try primary locator
        try {
            WebElement element = driver.findElement(primaryLocator);
            recordSignature(elementName, element);
            return element;
        } catch (NoSuchElementException e) {
            log.warn("Primary locator failed for '{}': {}", elementName, primaryLocator);
        }

        // 2. Try backup locators
        if (backupLocators != null) {
            for (By backup : backupLocators) {
                try {
                    WebElement element = driver.findElement(backup);
                    log.info("Backup locator succeeded for '{}': {}", elementName, backup);
                    recordSignature(elementName, element);
                    locatorStore.recordHealing(elementName, primaryLocator.toString(),
                            backup.toString(), "backup_locator");
                    return element;
                } catch (NoSuchElementException ignored) {
                    // continue to next backup
                }
            }
        }

        // 3. Attempt DOM-based self-healing
        return healByDomSimilarity(elementName, primaryLocator);
    }

    /**
     * Attempt to find the element by comparing DOM signatures.
     */
    private WebElement healByDomSimilarity(String elementName, By originalLocator) {
        LocatorStore.ElementSignature storedSig = locatorStore.getSignature(elementName);
        if (storedSig == null) {
            throw new NoSuchElementException(
                    "No stored signature for '" + elementName + "'; cannot self-heal");
        }

        int healingCount = locatorStore.getHealingCount(elementName);
        if (healingCount >= maxHealingCycles) {
            log.error("Max healing cycles ({}) reached for '{}'. Escalating.",
                    maxHealingCycles, elementName);
            throw new NoSuchElementException(
                    "Max healing cycles exceeded for '" + elementName + "'");
        }

        log.info("Attempting DOM similarity healing for '{}'", elementName);

        String pageSource = driver.getPageSource();
        Document doc = Jsoup.parse(pageSource);
        Elements allElements = doc.getAllElements();

        Element bestMatch = null;
        double bestScore = 0;

        for (Element candidate : allElements) {
            double score = computeSimilarity(storedSig, candidate);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = candidate;
            }
        }

        if (bestMatch != null && bestScore >= threshold) {
            log.info("DOM healing found match for '{}' with score {} (threshold {})",
                    elementName, String.format("%.2f", bestScore), threshold);

            // Build a CSS selector for the healed element
            String healedSelector = buildCssSelector(bestMatch);
            try {
                WebElement healed = driver.findElement(By.cssSelector(healedSelector));
                locatorStore.recordHealing(elementName, originalLocator.toString(),
                        healedSelector, "dom_similarity:" + String.format("%.2f", bestScore));
                recordSignature(elementName, healed);
                return healed;
            } catch (NoSuchElementException e) {
                log.error("Healed selector '{}' did not match in Selenium", healedSelector);
            }
        }

        log.error("Self-healing failed for '{}'. Best score: {}", elementName, String.format("%.2f", bestScore));
        throw new NoSuchElementException(
                "Self-healing failed for '" + elementName + "'. Best similarity: " + bestScore);
    }

    /**
     * Compute similarity score between stored signature and a DOM candidate.
     * Score components: tag (20%), text (20%), attributes (25%), structure (15%), classes (20%).
     */
    double computeSimilarity(LocatorStore.ElementSignature stored, Element candidate) {
        double score = 0;

        // Tag match (20%)
        if (stored.tagName().equalsIgnoreCase(candidate.tagName())) {
            score += 0.20;
        }

        // Text content match (20%)
        String storedText = stored.textContent() != null ? stored.textContent().trim() : "";
        String candidateText = candidate.ownText().trim();
        if (!storedText.isEmpty() && storedText.equalsIgnoreCase(candidateText)) {
            score += 0.20;
        } else if (!storedText.isEmpty() && candidateText.toLowerCase()
                .contains(storedText.toLowerCase())) {
            score += 0.10;
        }

        // Attribute match (25%)
        Map<String, String> storedAttrs = stored.attributes();
        if (storedAttrs != null && !storedAttrs.isEmpty()) {
            int matching = 0;
            for (Map.Entry<String, String> entry : storedAttrs.entrySet()) {
                String key = entry.getKey();
                if ("class".equals(key)) continue; // handled separately
                String candidateVal = candidate.attr(key);
                if (entry.getValue().equals(candidateVal)) {
                    matching++;
                }
            }
            int relevantAttrs = (int) storedAttrs.keySet().stream()
                    .filter(k -> !"class".equals(k)).count();
            if (relevantAttrs > 0) {
                score += 0.25 * ((double) matching / relevantAttrs);
            }
        }

        // Structure: parent tag match (15%)
        String storedParent = stored.parentTag();
        if (storedParent != null && candidate.parent() != null
                && storedParent.equalsIgnoreCase(candidate.parent().tagName())) {
            score += 0.15;
        }

        // CSS classes match (20%)
        Set<String> storedClasses = stored.cssClasses();
        if (storedClasses != null && !storedClasses.isEmpty()) {
            Set<String> candidateClasses = candidate.classNames();
            long commonClasses = storedClasses.stream()
                    .filter(candidateClasses::contains).count();
            score += 0.20 * ((double) commonClasses / storedClasses.size());
        }

        return score;
    }

    /**
     * Record the DOM signature of a found element for future healing.
     */
    private void recordSignature(String elementName, WebElement element) {
        try {
            JavascriptExecutor js = (JavascriptExecutor) driver;
            String outerHtml = (String) js.executeScript(
                    "return arguments[0].outerHTML;", element);
            String parentTag = (String) js.executeScript(
                    "return arguments[0].parentElement ? arguments[0].parentElement.tagName : '';",
                    element);

            Element parsed = Jsoup.parseBodyFragment(outerHtml).body().child(0);
            Map<String, String> attrs = new HashMap<>();
            parsed.attributes().forEach(attr -> attrs.put(attr.getKey(), attr.getValue()));

            LocatorStore.ElementSignature signature = new LocatorStore.ElementSignature(
                    parsed.tagName(),
                    parsed.ownText(),
                    attrs,
                    parentTag != null ? parentTag.toLowerCase() : "",
                    parsed.classNames()
            );
            locatorStore.saveSignature(elementName, signature);
        } catch (Exception e) {
            log.debug("Could not record signature for '{}': {}", elementName, e.getMessage());
        }
    }

    /**
     * Build a CSS selector from a JSoup element.
     */
    private String buildCssSelector(Element element) {
        StringBuilder sb = new StringBuilder(element.tagName());
        String id = element.id();
        if (!id.isEmpty()) {
            sb.append("#").append(id);
            return sb.toString();
        }
        for (String cls : element.classNames()) {
            sb.append(".").append(cls);
        }
        String name = element.attr("name");
        if (!name.isEmpty()) {
            sb.append("[name='").append(name).append("']");
        }
        String type = element.attr("type");
        if (!type.isEmpty()) {
            sb.append("[type='").append(type).append("']");
        }
        return sb.toString();
    }
}
