package com.company.qa.utils;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.File;
import java.io.IOException;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Persistent store for element signatures and healing history.
 * Data is stored in locator-store.json for audit trail and future healing.
 */
public class LocatorStore {

    private static final Logger log = LoggerFactory.getLogger(LocatorStore.class);
    private static final String STORE_FILE = "locator-store.json";
    private static LocatorStore instance;

    private final ObjectMapper mapper;
    private final Map<String, ElementSignature> signatures;
    private final List<HealingRecord> healingHistory;
    private final Map<String, Integer> healingCounters;

    // --- Data Records ---

    public record ElementSignature(
            String tagName,
            String textContent,
            Map<String, String> attributes,
            String parentTag,
            Set<String> cssClasses
    ) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record HealingRecord(
            String elementName,
            String originalLocator,
            String healedLocator,
            String healingMethod,
            String timestamp
    ) {}

    public record StoreData(
            Map<String, ElementSignature> signatures,
            List<HealingRecord> healingHistory
    ) {}

    // --- Lifecycle ---

    private LocatorStore() {
        this.mapper = new ObjectMapper();
        mapper.registerModule(new JavaTimeModule());
        mapper.enable(SerializationFeature.INDENT_OUTPUT);

        this.signatures = new ConcurrentHashMap<>();
        this.healingHistory = Collections.synchronizedList(new ArrayList<>());
        this.healingCounters = new ConcurrentHashMap<>();

        loadFromFile();
    }

    public static synchronized LocatorStore getInstance() {
        if (instance == null) {
            instance = new LocatorStore();
        }
        return instance;
    }

    // --- Signature Operations ---

    public void saveSignature(String elementName, ElementSignature signature) {
        signatures.put(elementName, signature);
        persistToFile();
    }

    public ElementSignature getSignature(String elementName) {
        return signatures.get(elementName);
    }

    // --- Healing Operations ---

    public void recordHealing(String elementName, String originalLocator,
                              String healedLocator, String method) {
        HealingRecord record = new HealingRecord(
                elementName, originalLocator, healedLocator,
                method, Instant.now().toString()
        );
        healingHistory.add(record);
        healingCounters.merge(elementName, 1, Integer::sum);

        log.info("Healing recorded: {} -> {} via {}", elementName, healedLocator, method);
        persistToFile();
    }

    public int getHealingCount(String elementName) {
        return healingCounters.getOrDefault(elementName, 0);
    }

    public List<HealingRecord> getHealingHistory() {
        return Collections.unmodifiableList(healingHistory);
    }

    public void resetHealingCounters() {
        healingCounters.clear();
    }

    // --- Persistence ---

    private void loadFromFile() {
        File file = new File(STORE_FILE);
        if (file.exists()) {
            try {
                StoreData data = mapper.readValue(file, new TypeReference<>() {});
                if (data.signatures() != null) {
                    signatures.putAll(data.signatures());
                }
                if (data.healingHistory() != null) {
                    healingHistory.addAll(data.healingHistory());
                }
                log.info("Loaded {} signatures and {} healing records from store",
                        signatures.size(), healingHistory.size());
            } catch (IOException e) {
                log.warn("Failed to load locator store: {}", e.getMessage());
            }
        }
    }

    private void persistToFile() {
        try {
            StoreData data = new StoreData(signatures, healingHistory);
            mapper.writeValue(new File(STORE_FILE), data);
        } catch (IOException e) {
            log.warn("Failed to persist locator store: {}", e.getMessage());
        }
    }
}
