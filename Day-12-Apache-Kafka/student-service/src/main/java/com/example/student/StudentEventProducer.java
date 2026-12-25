package com.example.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

/**
 * Exercise 3 & 4: Kafka Producer publishing student registration events to 'student-events'.
 * Falls back to direct HTTP delivery to Marks Service only when KAFKA_ENABLED=false
 * (so the workflow can be tested locally even without a running Kafka broker).
 */
@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${kafka.topic:student-events}")
    private String topic;

    @Value("${kafka.enabled:false}")
    private boolean kafkaEnabled;

    @Value("${marks-service.url}")
    private String marksServiceUrl;

    public StudentEventProducer(KafkaTemplate<String, String> kafkaTemplate,
                                RestTemplate restTemplate,
                                ObjectMapper objectMapper) {
        this.kafkaTemplate = kafkaTemplate;
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
    }

    public String publishRegistrationEvent(Map<String, Object> event) {
        try {
            String json = objectMapper.writeValueAsString(event);
            if (kafkaEnabled) {
                kafkaTemplate.send(topic, String.valueOf(event.get("studentId")), json);
                log.info("Published to Kafka topic '{}': {}", topic, json);
                return "KAFKA_TOPIC:" + topic;
            }
            restTemplate.postForEntity(marksServiceUrl + "/api/marks/events", event, Map.class);
            log.info("KAFKA_ENABLED=false — delivered event directly to marks-service: {}", json);
            return "LOCAL_EVENT_DISPATCH (set KAFKA_ENABLED=true with Docker Kafka)";
        } catch (Exception ex) {
            log.error("Failed to publish student registration event: {}", ex.getMessage());
            return "PUBLISH_FAILED: " + ex.getMessage();
        }
    }
}
