package com.ims.notification;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findAllByOrderByCreatedAtDesc();
}

@SpringBootApplication
@EnableDiscoveryClient
@RestController
@RequestMapping("/api/notifications")
@Tag(name = "Notifications", description = "Low-stock alert consumer (Kafka) and notification management")
public class NotificationServiceApplication {
    private static final Logger log = LoggerFactory.getLogger(NotificationServiceApplication.class);

    private final NotificationRepository repo;
    private final ObjectMapper objectMapper;

    public NotificationServiceApplication(NotificationRepository repo, ObjectMapper objectMapper) {
        this.repo = repo;
        this.objectMapper = objectMapper;
    }

    public static void main(String[] args) {
        SpringApplication.run(NotificationServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedAlerts(NotificationRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Notification("LOW_STOCK", 1L, "Barcode Scanner Pro", 1L,
                        "Hyderabad Central Hub", 12, 15, 20,
                        "LOW STOCK: Barcode Scanner Pro at Hyderabad Central Hub is at 12 (min threshold: 15)",
                        "UNREAD", "SEED"));
                repository.save(new Notification("LOW_STOCK", 3L, "Corrugated Box (Large)", 2L,
                        "Bengaluru South Depot", 85, 100, 115,
                        "LOW STOCK: Corrugated Box (Large) at Bengaluru South Depot is at 85 (min threshold: 100)",
                        "UNREAD", "SEED"));
                repository.save(new Notification("LOW_STOCK", 2L, "Thermal Label Printer", 1L,
                        "Hyderabad Central Hub", 6, 10, 14,
                        "LOW STOCK: Thermal Label Printer at Hyderabad Central Hub is at 6 (min threshold: 10)",
                        "UNREAD", "SEED"));
                repository.save(new Notification("LOW_STOCK", 4L, "Industrial Safety Helmet", 3L,
                        "Chennai Port Warehouse", 18, 25, 32,
                        "LOW STOCK: Industrial Safety Helmet at Chennai Port Warehouse is at 18 (min threshold: 25)",
                        "UNREAD", "SEED"));
            }
        };
    }

    @KafkaListener(topics = "${ims.kafka.topic:low-stock-alerts}", groupId = "notification-group")
    public void consumeLowStockEvent(String jsonPayload) {
        try {
            Map<String, Object> payload = objectMapper.readValue(jsonPayload, new TypeReference<>() {});
            saveAlert(payload, "KAFKA");
            log.info("Consumed low-stock event from Kafka: {}", payload.get("productName"));
        } catch (Exception ex) {
            log.error("Failed to parse Kafka event: {}", ex.getMessage());
        }
    }

    @PostMapping("/events")
    @ResponseStatus(HttpStatus.CREATED)
    public Notification receiveEvent(@RequestBody Map<String, Object> payload) {
        return saveAlert(payload, "REST_FALLBACK");
    }

    @GetMapping
    public List<Notification> getAll() {
        return repo.findAllByOrderByCreatedAtDesc();
    }

    @PatchMapping("/{id}/resolve")
    public Notification resolve(@PathVariable Long id) {
        Notification n = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Notification not found: " + id));
        n.setStatus("RESOLVED");
        return repo.save(n);
    }

    private Notification saveAlert(Map<String, Object> p, String source) {
        return repo.save(new Notification(
                "LOW_STOCK",
                toLong(p.get("productId")),
                String.valueOf(p.getOrDefault("productName", "Unknown")),
                toLong(p.get("warehouseId")),
                String.valueOf(p.getOrDefault("warehouseName", "Unknown")),
                toInt(p.get("currentQuantity")),
                toInt(p.get("minThreshold")),
                toInt(p.get("suggestedOrderQuantity")),
                String.valueOf(p.getOrDefault("message", "Low stock alert triggered")),
                "UNREAD",
                source
        ));
    }

    private Long toLong(Object v) { return v == null ? null : Long.parseLong(String.valueOf(v)); }
    private int toInt(Object v) { return v == null ? 0 : (int) Double.parseDouble(String.valueOf(v)); }
}
