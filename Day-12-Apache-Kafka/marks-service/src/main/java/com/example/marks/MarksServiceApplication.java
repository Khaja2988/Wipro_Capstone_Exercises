package com.example.marks;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;

@SpringBootApplication
@RestController
@RequestMapping("/api/marks")
public class MarksServiceApplication {

    private static final Logger log = LoggerFactory.getLogger(MarksServiceApplication.class);

    private final List<Map<String, Object>> receivedEvents = new CopyOnWriteArrayList<>();
    private final List<Map<String, Object>> marksRecords = new CopyOnWriteArrayList<>();
    private final ObjectMapper objectMapper;

    public MarksServiceApplication(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }

    // Exercise 5 & 6: Kafka Consumer listening on 'student-events' topic
    @KafkaListener(topics = "${kafka.topic:student-events}", groupId = "marks-group")
    public void consumeStudentEvent(String message) {
        try {
            Map<String, Object> event = objectMapper.readValue(message, new TypeReference<>() {});
            processEvent(event, "KAFKA_BROKER");
        } catch (Exception ex) {
            log.error("Failed to parse Kafka message: {}", ex.getMessage());
        }
    }

    // Local fallback endpoint used when KAFKA_ENABLED=false
    @PostMapping("/events")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> receiveEvent(@RequestBody Map<String, Object> event) {
        return processEvent(event, "LOCAL_EVENT_DISPATCH");
    }

    @GetMapping("/events")
    public List<Map<String, Object>> getReceivedEvents() {
        return receivedEvents;
    }

    @GetMapping
    public List<Map<String, Object>> getAllMarks() {
        return marksRecords;
    }

    private Map<String, Object> processEvent(Map<String, Object> event, String source) {
        Map<String, Object> loggedEvent = new LinkedHashMap<>(event);
        loggedEvent.put("consumedBy", "marks-service");
        loggedEvent.put("source", source);
        loggedEvent.put("consumedAt", LocalDateTime.now().toString());
        receivedEvents.add(loggedEvent);

        // Automatically initialize a marks entry for the newly registered student
        Map<String, Object> initialMarks = new LinkedHashMap<>();
        initialMarks.put("studentId", event.get("studentId"));
        initialMarks.put("studentName", event.get("studentName"));
        initialMarks.put("department", event.get("department"));
        initialMarks.put("internalMarks", 0.0);
        initialMarks.put("externalMarks", 0.0);
        initialMarks.put("status", "INITIALIZED_FROM_EVENT");
        marksRecords.add(initialMarks);

        log.info("Received student registration event [{}] for student: {}", source, event.get("studentName"));
        return loggedEvent;
    }
}
