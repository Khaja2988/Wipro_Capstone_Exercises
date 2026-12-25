package com.ims.notification;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type; // LOW_STOCK
    private Long productId;
    private String productName;
    private Long warehouseId;
    private String warehouseName;
    private int currentQuantity;
    private int minThreshold;
    private int suggestedOrderQuantity;
    private String message;
    private String status; // UNREAD, RESOLVED
    private String source; // KAFKA or REST_FALLBACK
    private LocalDateTime createdAt = LocalDateTime.now();

    public Notification() {}

    public Notification(String type, Long productId, String productName, Long warehouseId,
                        String warehouseName, int currentQuantity, int minThreshold,
                        int suggestedOrderQuantity, String message, String status, String source) {
        this.type = type;
        this.productId = productId;
        this.productName = productName;
        this.warehouseId = warehouseId;
        this.warehouseName = warehouseName;
        this.currentQuantity = currentQuantity;
        this.minThreshold = minThreshold;
        this.suggestedOrderQuantity = suggestedOrderQuantity;
        this.message = message;
        this.status = status;
        this.source = source;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getType() { return type; }
    public Long getProductId() { return productId; }
    public String getProductName() { return productName; }
    public Long getWarehouseId() { return warehouseId; }
    public String getWarehouseName() { return warehouseName; }
    public int getCurrentQuantity() { return currentQuantity; }
    public int getMinThreshold() { return minThreshold; }
    public int getSuggestedOrderQuantity() { return suggestedOrderQuantity; }
    public String getMessage() { return message; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getSource() { return source; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
