# CAPSTONE — Smart Inventory and Warehouse Management System

Full-stack microservices capstone built with **React JS (Vite)** + **Spring Boot 3.2.5** + **Spring Cloud (Eureka, Gateway, OpenFeign, LoadBalancer)** + **Spring Security & JWT (RBAC)** + **MySQL (7 separate DBs)** + **Apache Kafka** + **Swagger/OpenAPI** + **JUnit 5 & Mockito**.

## Microservices & Ports
| Component | Port | Database |
|---|---|---|
| `eureka-server` | `8761` | — |
| `api-gateway` | `8088` | — |
| `auth-service` | `9001` | `ims_auth_db` |
| `product-service` | `9002` | `ims_product_db` |
| `supplier-service` | `9003` | `ims_supplier_db` |
| `warehouse-service` | `9004` | `ims_warehouse_db` |
| `inventory-service` | `9005` | `ims_inventory_db` |
| `purchase-order-service` | `9006` | `ims_po_db` |
| `notification-service` | `9007` | `ims_notification_db` |
| `frontend` (React + Vite) | `5173` | — |

## Architecture Diagram

![SmartStock IMS Microservices Architecture Diagram](documentation/architecture-diagram.svg)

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

## Demo Accounts (Auto-Seeded)
| Role | Email | Password |
|---|---|---|
| **ADMIN** | `admin@ims.com` | `admin123` |
| **EMPLOYEE** | `employee@ims.com` | `emp123` |

## Quick Start
### 1. Set MySQL Password (once per terminal, or edit each `application.properties`)
```powershell
$env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"
```
*(Optional — to enable real Apache Kafka events instead of the OpenFeign REST fallback:)*
```powershell
docker compose up -d
$env:KAFKA_ENABLED = "true"
```

### 2. Create Databases (optional — JDBC URLs auto-create them)
Run `database/init_databases.sql` in MySQL Workbench.

### 3. Start Backend Services (in order)
1. `eureka-server` (`8761`)
2. `api-gateway` (`8088`)
3. `auth-service`, `product-service`, `supplier-service`, `warehouse-service`, `inventory-service`, `purchase-order-service`, `notification-service`

Using PowerShell:
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\CAPSTONE_Smart-Inventory-Warehouse\<service-folder>"
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

### 4. Start Frontend
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\CAPSTONE_Smart-Inventory-Warehouse\frontend"
npm install
npm run dev
```
Open **`http://localhost:5173`**.

## Run Unit Tests (JUnit 5 + Mockito)
- `auth-service`: `mvn test` (`AuthServiceTest`)
- `inventory-service`: `mvn test` (`InventoryServiceTest`)

See `documentation/ARCHITECTURE.md` for the full Mermaid diagram, RBAC matrix, Kafka event flow, and Swagger URLs.

## Seeded Sample Data & Verification
- **Users:** `admin@ims.com` (`ADMIN`), `employee@ims.com` (`EMPLOYEE`)
- **Categories (3):** `Electronics`, `Packaging`, `Safety Gear`
- **Products (5):** Barcode Scanner Pro (`PRD-1001`), Thermal Label Printer (`PRD-1002`), Corrugated Box (`PRD-1003`), Industrial Safety Helmet (`PRD-1004`), Stretch Wrap Roll (`PRD-1005`)
- **Suppliers (3):** Apex Tech Distributors, PackRight Logistics, SafeGuard Industrial
- **Warehouses (3):** Hyderabad Central Hub (`10,000`), Bengaluru South Depot (`8,500`), Chennai Port Warehouse (`12,000`)
- **Low-Stock Alerts (4 `UNREAD`):** Barcode Scanner Pro (`12/15`), Corrugated Box (`85/100`), Thermal Label Printer (`6/10`), Industrial Safety Helmet (`18/25`)
- **Unit Tests:** `AuthServiceTest` (`4/4` pass) + `InventoryServiceTest` (`3/3` pass) — **`7/7` JUnit 5 + Mockito tests passing**
- **Eureka Status:** `UP_8_` (all 8 Spring Cloud client services registered & verified)

## Screenshots (4 of 38)

![CAPSTONE_Smart-Inventory-Warehouse Docker Desktop 1](Screenshots/Screenshot%202026-12-28%20095523.png)

![CAPSTONE_Smart-Inventory-Warehouse Docker Desktop 2](Screenshots/Screenshot%202026-12-28%20095531.png)

![CAPSTONE_Smart-Inventory-Warehouse Screenshot 3](Screenshots/Screenshot%202026-12-24%20094005.png)

![CAPSTONE_Smart-Inventory-Warehouse Screenshot 4](Screenshots/Screenshot_24-12-2026_93933_localhost.jpeg)

