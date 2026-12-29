# Architecture Documentation — Smart Inventory & Warehouse Management System

## 1. High-Level Microservices Architecture
```mermaid
flowchart TB
    UI["React JS + Vite Frontend\nhttp://localhost:5173"] -->|JWT Bearer Token| GW["API Gateway (:8088)\nJWT Validation + RBAC + CORS"]
    GW -.-> E["Eureka Server (:8761)\nService Discovery"]

    GW --> AUTH["auth-service (:9001)\nSpring Security + JWT"]
    GW --> PROD["product-service (:9002)\nProducts & Categories"]
    GW --> SUP["supplier-service (:9003)\nSuppliers"]
    GW --> WH["warehouse-service (:9004)\nWarehouses"]
    GW --> INV["inventory-service (:9005)\nStock In/Out & Reports"]
    GW --> PO["purchase-order-service (:9006)\nPurchase Orders"]
    GW --> NOTIF["notification-service (:9007)\nLow-Stock Alerts"]

    INV -->|"Kafka Producer\nlow-stock-alerts"| K[["Apache Kafka (:9092)"]]
    K -->|"Kafka Consumer"| NOTIF
    INV -.->|"REST Fallback (OpenFeign)"| NOTIF
    PO -->|"OpenFeign Auto-Restock\n(on RECEIVED)"| INV

    AUTH --> DB1[("ims_auth_db")]
    PROD --> DB2[("ims_product_db")]
    SUP --> DB3[("ims_supplier_db")]
    WH --> DB4[("ims_warehouse_db")]
    INV --> DB5[("ims_inventory_db")]
    PO --> DB6[("ims_po_db")]
    NOTIF --> DB7[("ims_notification_db")]
```

## 2. Case Study End-to-End Flow
1. **Authentication:** Admin or Employee logs in via `POST /api/auth/login` → receives HS256 JWT containing `sub` (email) and `role` (`ADMIN` / `EMPLOYEE`).
2. **Stock Outward:** Employee/Admin dispatches stock via `POST /api/inventory/outward`.
3. **Low-Stock Detection:** If `quantity <= minThreshold`, `inventory-service` emits a JSON event to Apache Kafka topic **`low-stock-alerts`** (with OpenFeign fallback when Kafka is disabled).
4. **Notification Persistence:** `notification-service` consumes the event and stores an `UNREAD` alert.
5. **Purchase Order Creation:** Admin clicks **Create PO** from the alert card (`POST /api/purchase-orders`).
6. **Auto-Restock:** Admin clicks **Mark Received** (`PATCH /api/purchase-orders/{id}/status?status=RECEIVED`) → `purchase-order-service` calls `inventory-service` via **OpenFeign** to add stock back automatically.

## 3. Role-Based Access Control (RBAC) Matrix
Enforced centrally inside `api-gateway/src/main/java/com/ims/gateway/JwtAuthGlobalFilter.java`:

| Action | `ADMIN` | `EMPLOYEE` | Unauthenticated |
|---|---|---|---|
| `POST /api/auth/login`, `/register` | ✅ | ✅ | ✅ |
| `GET` Products, Suppliers, Warehouses, Inventory, POs, Alerts | ✅ | ✅ | ❌ `401` |
| `POST /api/inventory/inward`, `/outward` | ✅ | ✅ | ❌ `401` |
| Create/Update/Delete Products, Categories, Suppliers, Warehouses | ✅ | ❌ `403` | ❌ `401` |
| Create/Approve/Receive/Delete Purchase Orders | ✅ | ❌ `403` | ❌ `401` |
| `GET /api/users` | ✅ | ❌ `403` | ❌ `401` |

## 4. Swagger / OpenAPI URLs
Each service exposes interactive OpenAPI docs at `http://localhost:<port>/swagger-ui.html`:
- Auth: `:9001` · Product: `:9002` · Supplier: `:9003` · Warehouse: `:9004` · Inventory: `:9005` · Purchase Order: `:9006` · Notification: `:9007`
