# Day 12: Event-Driven Microservices using Apache Kafka

Implements the full event-driven workflow from Pages 5–6 of the PDF:

```mermaid
flowchart LR
    C["Client (Postman)"] -->|"POST /api/students/register"| S["Student Service (:8381)\nKafka Producer"]
    S -->|"publish JSON event"| T[("Kafka Topic:\nstudent-events")]
    T -->|"@KafkaListener"| M["Marks Service (:8382)\nKafka Consumer"]
    M --> R["Auto-initializes Marks\nGET /api/marks"]
```

## Exercises Covered
- **Exercise 1:** Kafka broker setup via `docker-compose.yml` (Zookeeper + Apache Kafka on `localhost:9092`).
- **Exercise 2:** Topic `student-events` created programmatically (`KafkaTopicConfig.java` `NewTopic` bean) or via CLI command below.
- **Exercise 3:** Kafka Producer (`StudentEventProducer.java` using `KafkaTemplate<String, String>`).
- **Exercise 4:** Send registration event via `POST http://localhost:8381/api/students/register`.
- **Exercise 5:** Kafka Consumer (`MarksServiceApplication.java` using `@KafkaListener(topics = "student-events")`).
- **Exercise 6:** View received events at `GET http://localhost:8382/api/marks/events`.
- **Exercise 7:** Full integration — registering a student automatically initializes a marks record in `marks-service` (`GET http://localhost:8382/api/marks`).

## Running With Real Kafka (When Docker Is Installed)
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-12-Apache-Kafka"
docker compose up -d

# Exercise 2: Create topic explicitly (also auto-created by KafkaTopicConfig)
docker exec -it wtn-kafka kafka-topics --create --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1

# Enable Kafka mode in both service terminals:
$env:KAFKA_ENABLED = "true"
```

## Local Demo Mode (No Docker Required)
By default (`KAFKA_ENABLED=false`), both services run immediately without a Kafka broker: `StudentEventProducer` forwards the exact same JSON event payload to `marks-service`'s `/api/marks/events` endpoint so you can still verify the complete registration → event → marks workflow end-to-end.

## Test Workflow
1. **Register a student (Producer):**
   `POST http://localhost:8381/api/students/register`
   ```json
   {
     "studentName": "Asha",
     "department": "CSE",
     "email": "asha@example.com"
   }
   ```
2. **View consumed events (Consumer):** `GET http://localhost:8382/api/marks/events`
3. **View auto-initialized marks record:** `GET http://localhost:8382/api/marks`
