package com.ims.inventory;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "stock_movements")
public class StockMovement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long inventoryItemId;
    private Long productId;
    private String productName;
    private Long warehouseId;
    private String warehouseName;
    private String movementType; // INWARD or OUTWARD
    private int quantityChange;
    private int balanceAfter;
    private String referenceNote;
    private String performedBy;
    private LocalDateTime createdAt = LocalDateTime.now();

    public StockMovement() {}

    public StockMovement(Long inventoryItemId, Long productId, String productName,
                         Long warehouseId, String warehouseName, String movementType,
                         int quantityChange, int balanceAfter, String referenceNote, String performedBy) {
        this.inventoryItemId = inventoryItemId;
        this.productId = productId;
        this.productName = productName;
        this.warehouseId = warehouseId;
        this.warehouseName = warehouseName;
        this.movementType = movementType;
        this.quantityChange = quantityChange;
        this.balanceAfter = balanceAfter;
        this.referenceNote = referenceNote;
        this.performedBy = performedBy;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public Long getInventoryItemId() { return inventoryItemId; }
    public Long getProductId() { return productId; }
    public String getProductName() { return productName; }
    public Long getWarehouseId() { return warehouseId; }
    public String getWarehouseName() { return warehouseName; }
    public String getMovementType() { return movementType; }
    public int getQuantityChange() { return quantityChange; }
    public int getBalanceAfter() { return balanceAfter; }
    public String getReferenceNote() { return referenceNote; }
    public String getPerformedBy() { return performedBy; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
