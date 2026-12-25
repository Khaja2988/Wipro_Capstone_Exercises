-- Smart Inventory and Warehouse Management System
-- Creates all 7 separate microservice databases in MySQL

CREATE DATABASE IF NOT EXISTS ims_auth_db;
CREATE DATABASE IF NOT EXISTS ims_product_db;
CREATE DATABASE IF NOT EXISTS ims_supplier_db;
CREATE DATABASE IF NOT EXISTS ims_warehouse_db;
CREATE DATABASE IF NOT EXISTS ims_inventory_db;
CREATE DATABASE IF NOT EXISTS ims_po_db;
CREATE DATABASE IF NOT EXISTS ims_notification_db;

-- Verification queries (run after starting the services)
USE ims_auth_db;         SHOW TABLES; SELECT id, name, email, role FROM users;
USE ims_product_db;      SHOW TABLES; SELECT * FROM products;
USE ims_supplier_db;     SHOW TABLES; SELECT * FROM suppliers;
USE ims_warehouse_db;    SHOW TABLES; SELECT * FROM warehouses;
USE ims_inventory_db;    SHOW TABLES; SELECT * FROM inventory_items;
USE ims_po_db;           SHOW TABLES; SELECT * FROM purchase_orders;
USE ims_notification_db; SHOW TABLES; SELECT * FROM notifications;
