package com.ims.inventory;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class InventoryServiceTest {

    @Mock private InventoryRepository inventoryRepo;
    @Mock private StockMovementRepository movementRepo;
    @Mock private KafkaTemplate<String, String> kafkaTemplate;
    @Mock private NotificationClient notificationClient;
    @Spy private ObjectMapper objectMapper = new ObjectMapper();
    @InjectMocks private InventoryService inventoryService;

    @Test
    void stockInward_shouldIncreaseQuantityAndRecordMovement() {
        InventoryItem item = new InventoryItem(1L, 1L, "Scanner", "PRD-1", 1L, "Hyd Hub", 10, 15, 4500.0);
        when(inventoryRepo.findByProductIdAndWarehouseId(1L, 1L)).thenReturn(Optional.of(item));
        when(inventoryRepo.save(any(InventoryItem.class))).thenAnswer(inv -> inv.getArgument(0));

        InventoryItem updated = inventoryService.stockInward(1L, 1L, 20, "PO Received", "admin@ims.com");

        assertEquals(30, updated.getQuantity());
        verify(movementRepo).save(any(StockMovement.class));
        verify(notificationClient, never()).sendAlert(any());
    }

    @Test
    void stockOutward_shouldTriggerLowStockAlertWhenBelowThreshold() {
        InventoryItem item = new InventoryItem(1L, 1L, "Scanner", "PRD-1", 1L, "Hyd Hub", 18, 15, 4500.0);
        when(inventoryRepo.findByProductIdAndWarehouseId(1L, 1L)).thenReturn(Optional.of(item));
        when(inventoryRepo.save(any(InventoryItem.class))).thenAnswer(inv -> inv.getArgument(0));

        InventoryItem updated = inventoryService.stockOutward(1L, 1L, 5, "Dispatch", "emp@ims.com");

        assertEquals(13, updated.getQuantity());
        assertTrue(updated.isLowStock());
        verify(notificationClient, times(1)).sendAlert(any());
    }

    @Test
    void stockOutward_shouldRejectWhenInsufficientStock() {
        InventoryItem item = new InventoryItem(1L, 1L, "Scanner", "PRD-1", 1L, "Hyd Hub", 5, 15, 4500.0);
        when(inventoryRepo.findByProductIdAndWarehouseId(1L, 1L)).thenReturn(Optional.of(item));

        assertThrows(ResponseStatusException.class,
                () -> inventoryService.stockOutward(1L, 1L, 10, "Big Order", "emp@ims.com"));
        verify(inventoryRepo, never()).save(any());
    }
}
