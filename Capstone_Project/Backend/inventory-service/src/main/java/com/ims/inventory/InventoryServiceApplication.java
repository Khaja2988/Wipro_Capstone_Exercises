package com.ims.inventory;

import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
@RestController
@RequestMapping("/api/inventory")
@Tag(name = "Inventory & Stock", description = "Stock inward/outward, tracking, low-stock alerts, and analytics")
public class InventoryServiceApplication {

    private final InventoryService service;

    public InventoryServiceApplication(InventoryService service) {
        this.service = service;
    }

    public static void main(String[] args) {
        SpringApplication.run(InventoryServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedInventory(InventoryRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new InventoryItem(null, 1L, "Barcode Scanner Pro", "PRD-1001", 1L, "Hyderabad Central Hub", 12, 15, 4500.0)); // LOW STOCK!
                repo.save(new InventoryItem(null, 2L, "Thermal Label Printer", "PRD-1002", 1L, "Hyderabad Central Hub", 28, 10, 12800.0));
                repo.save(new InventoryItem(null, 3L, "Corrugated Box (Large)", "PRD-1003", 2L, "Bengaluru South Depot", 85, 100, 65.0)); // LOW STOCK!
                repo.save(new InventoryItem(null, 4L, "Industrial Safety Helmet", "PRD-1004", 3L, "Chennai Port Warehouse", 60, 25, 420.0));
                repo.save(new InventoryItem(null, 5L, "Stretch Wrap Roll", "PRD-1005", 2L, "Bengaluru South Depot", 95, 40, 310.0));
            }
        };
    }

    @GetMapping
    public List<InventoryItem> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public InventoryItem getById(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/low-stock")
    public List<InventoryItem> getLowStock() { return service.getLowStockItems(); }

    @GetMapping("/movements")
    public List<StockMovement> getMovements() { return service.getMovements(); }

    @GetMapping("/reports/summary")
    public Map<String, Object> getSummary() { return service.getSummaryReport(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public InventoryItem upsert(@RequestBody InventoryItem item) { return service.upsertItem(item); }

    @PostMapping("/inward")
    public InventoryItem inward(@RequestBody StockRequest req,
                                @RequestHeader(value = "X-User-Email", required = false) String user) {
        return service.stockInward(req.productId(), req.warehouseId(), req.quantity(), req.note(), user);
    }

    @PostMapping("/outward")
    public InventoryItem outward(@RequestBody StockRequest req,
                                 @RequestHeader(value = "X-User-Email", required = false) String user) {
        return service.stockOutward(req.productId(), req.warehouseId(), req.quantity(), req.note(), user);
    }

    public record StockRequest(Long productId, Long warehouseId, int quantity, String note) {}
}
