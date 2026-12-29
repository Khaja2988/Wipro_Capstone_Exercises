package com.ims.po;

import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
    List<PurchaseOrder> findAllByOrderByCreatedAtDesc();
}

@FeignClient(name = "inventory-service")
interface InventoryClient {
    @PostMapping("/api/inventory/inward")
    Map<String, Object> stockInward(@RequestBody Map<String, Object> req);
}

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
@RestController
@RequestMapping("/api/purchase-orders")
@Tag(name = "Purchase Orders", description = "Purchase order workflow with automatic OpenFeign restocking")
public class PurchaseOrderServiceApplication {

    private final PurchaseOrderRepository repo;
    private final InventoryClient inventoryClient;

    public PurchaseOrderServiceApplication(PurchaseOrderRepository repo, InventoryClient inventoryClient) {
        this.repo = repo;
        this.inventoryClient = inventoryClient;
    }

    public static void main(String[] args) {
        SpringApplication.run(PurchaseOrderServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedOrders(PurchaseOrderRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new PurchaseOrder(null, "PO-2026-1001", 1L, "Barcode Scanner Pro",
                        1L, "Apex Tech Distributors", 1L, "Hyderabad Central Hub",
                        25, 4200.0, "PENDING", "admin@ims.com"));
            }
        };
    }

    @GetMapping
    public List<PurchaseOrder> getAll() { return repo.findAllByOrderByCreatedAtDesc(); }

    @GetMapping("/{id}")
    public PurchaseOrder getById(@PathVariable Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "PO not found: " + id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PurchaseOrder create(@RequestBody PurchaseOrder input,
                                @RequestHeader(value = "X-User-Email", required = false) String user) {
        input.setId(null);
        input.setPoNumber("PO-" + System.currentTimeMillis() % 100000);
        input.setTotalCost(input.getQuantity() * input.getUnitCost());
        input.setStatus("PENDING");
        input.setCreatedBy(user != null ? user : "admin@ims.com");
        return repo.save(input);
    }

    @PatchMapping("/{id}/status")
    public PurchaseOrder updateStatus(@PathVariable Long id, @RequestParam String status) {
        PurchaseOrder po = getById(id);
        String next = status.toUpperCase();
        if ("RECEIVED".equals(next) && !"RECEIVED".equals(po.getStatus())) {
            inventoryClient.stockInward(Map.of(
                    "productId", po.getProductId(),
                    "warehouseId", po.getWarehouseId(),
                    "quantity", po.getQuantity(),
                    "note", "Received via " + po.getPoNumber()
            ));
        }
        po.setStatus(next);
        return repo.save(po);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        getById(id);
        repo.deleteById(id);
    }
}
