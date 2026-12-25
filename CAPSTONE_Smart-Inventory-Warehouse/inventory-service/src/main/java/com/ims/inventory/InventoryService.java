package com.ims.inventory;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class InventoryService {
    private static final Logger log = LoggerFactory.getLogger(InventoryService.class);

    private final InventoryRepository inventoryRepo;
    private final StockMovementRepository movementRepo;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final NotificationClient notificationClient;
    private final ObjectMapper objectMapper;

    @Value("${ims.kafka.enabled:false}")
    private boolean kafkaEnabled;

    @Value("${ims.kafka.topic:low-stock-alerts}")
    private String alertTopic;

    public InventoryService(InventoryRepository inventoryRepo,
                            StockMovementRepository movementRepo,
                            KafkaTemplate<String, String> kafkaTemplate,
                            NotificationClient notificationClient,
                            ObjectMapper objectMapper) {
        this.inventoryRepo = inventoryRepo;
        this.movementRepo = movementRepo;
        this.kafkaTemplate = kafkaTemplate;
        this.notificationClient = notificationClient;
        this.objectMapper = objectMapper;
    }

    public List<InventoryItem> getAll() { return inventoryRepo.findAll(); }

    public InventoryItem getById(Long id) {
        return inventoryRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Inventory item not found: " + id));
    }

    public List<InventoryItem> getLowStockItems() {
        return inventoryRepo.findAll().stream()
                .filter(InventoryItem::isLowStock)
                .toList();
    }

    public List<StockMovement> getMovements() {
        return movementRepo.findTop50ByOrderByCreatedAtDesc();
    }

    public InventoryItem upsertItem(InventoryItem input) {
        Optional<InventoryItem> existingOpt = inventoryRepo.findByProductIdAndWarehouseId(
                input.getProductId(), input.getWarehouseId());
        if (existingOpt.isPresent()) {
            InventoryItem existing = existingOpt.get();
            existing.setProductName(input.getProductName());
            existing.setSku(input.getSku());
            existing.setWarehouseName(input.getWarehouseName());
            existing.setMinThreshold(input.getMinThreshold());
            existing.setUnitPrice(input.getUnitPrice());
            existing.setLastUpdated(LocalDateTime.now());
            return inventoryRepo.save(existing);
        }
        input.setId(null);
        input.setLastUpdated(LocalDateTime.now());
        InventoryItem saved = inventoryRepo.save(input);
        checkAndPublishLowStock(saved);
        return saved;
    }

    public InventoryItem stockInward(Long productId, Long warehouseId, int quantity, String note, String user) {
        if (quantity <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Inward quantity must be greater than 0");
        }
        InventoryItem item = inventoryRepo.findByProductIdAndWarehouseId(productId, warehouseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Inventory record not found for product/warehouse"));
        item.setQuantity(item.getQuantity() + quantity);
        item.setLastUpdated(LocalDateTime.now());
        InventoryItem saved = inventoryRepo.save(item);

        movementRepo.save(new StockMovement(saved.getId(), saved.getProductId(), saved.getProductName(),
                saved.getWarehouseId(), saved.getWarehouseName(), "INWARD", quantity, saved.getQuantity(),
                note != null ? note : "Stock received", user != null ? user : "system"));
        return saved;
    }

    public InventoryItem stockOutward(Long productId, Long warehouseId, int quantity, String note, String user) {
        if (quantity <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Outward quantity must be greater than 0");
        }
        InventoryItem item = inventoryRepo.findByProductIdAndWarehouseId(productId, warehouseId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Inventory record not found for product/warehouse"));
        if (item.getQuantity() < quantity) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Insufficient stock! Available: " + item.getQuantity() + ", requested: " + quantity);
        }
        item.setQuantity(item.getQuantity() - quantity);
        item.setLastUpdated(LocalDateTime.now());
        InventoryItem saved = inventoryRepo.save(item);

        movementRepo.save(new StockMovement(saved.getId(), saved.getProductId(), saved.getProductName(),
                saved.getWarehouseId(), saved.getWarehouseName(), "OUTWARD", quantity, saved.getQuantity(),
                note != null ? note : "Stock dispatched", user != null ? user : "system"));

        checkAndPublishLowStock(saved);
        return saved;
    }

    public Map<String, Object> getSummaryReport() {
        List<InventoryItem> items = inventoryRepo.findAll();
        int totalUnits = items.stream().mapToInt(InventoryItem::getQuantity).sum();
        double totalValue = items.stream().mapToDouble(i -> i.getQuantity() * i.getUnitPrice()).sum();
        long lowStockCount = items.stream().filter(InventoryItem::isLowStock).count();

        Map<String, Integer> byWarehouse = new LinkedHashMap<>();
        for (InventoryItem i : items) {
            byWarehouse.merge(i.getWarehouseName(), i.getQuantity(), Integer::sum);
        }

        Map<String, Object> report = new LinkedHashMap<>();
        report.put("totalSkus", items.size());
        report.put("totalUnits", totalUnits);
        report.put("totalValue", totalValue);
        report.put("lowStockCount", lowStockCount);
        report.put("stockByWarehouse", byWarehouse);
        return report;
    }

    private void checkAndPublishLowStock(InventoryItem item) {
        if (!item.isLowStock()) {
            return;
        }
        Map<String, Object> event = new LinkedHashMap<>();
        event.put("productId", item.getProductId());
        event.put("productName", item.getProductName());
        event.put("sku", item.getSku());
        event.put("warehouseId", item.getWarehouseId());
        event.put("warehouseName", item.getWarehouseName());
        event.put("currentQuantity", item.getQuantity());
        event.put("minThreshold", item.getMinThreshold());
        event.put("suggestedOrderQuantity", Math.max(item.getMinThreshold() * 2 - item.getQuantity(), 20));
        event.put("message", "LOW STOCK: " + item.getProductName() + " at " + item.getWarehouseName()
                + " is at " + item.getQuantity() + " (min threshold: " + item.getMinThreshold() + ")");

        if (kafkaEnabled) {
            try {
                String json = objectMapper.writeValueAsString(event);
                kafkaTemplate.send(alertTopic, String.valueOf(item.getProductId()), json);
                log.info("Published low-stock event to Kafka topic '{}': {}", alertTopic, json);
                return;
            } catch (Exception ex) {
                log.warn("Kafka publish failed, falling back to REST notification: {}", ex.getMessage());
            }
        }

        try {
            notificationClient.sendAlert(event);
            log.info("Sent low-stock alert via OpenFeign to notification-service for {}", item.getProductName());
        } catch (Exception ex) {
            log.warn("Could not notify notification-service: {}", ex.getMessage());
        }
    }
}
