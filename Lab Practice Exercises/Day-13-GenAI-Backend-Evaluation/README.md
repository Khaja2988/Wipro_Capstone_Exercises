# Day 13: GenAI & Backend Evaluation + Backend Mini Project

Covers **Exercises 1–5** and the **Backend Mini Project** checklist from **Page 6** of the PDF.

## Files Included
- **[ex1-rest-api-test-cases.md](ex1-rest-api-test-cases.md)** — 16 positive, negative, boundary, content-type, and pagination REST API test cases.
- **[ex2-exception-debugging.md](ex2-exception-debugging.md)** — Real Spring Boot exceptions encountered during Days 01–12 with root causes and fixes.
- **[ex3-sql-queries.sql](ex3-sql-queries.sql)** — Verified MySQL queries (`JOIN`, `GROUP BY`, `HAVING`, subqueries) for `studentdb` and `studentdb_day3`.
- **[ex4-code-review.md](ex4-code-review.md)** — Structured code review of `StudentService` with prioritized improvements and refactored example.

## Exercise 5 — Backend Mini Project Checklist (Student Management Microservices)
All components listed on Page 6 of the PDF are implemented across this repository:

| Requirement | Implemented In |
|---|---|
| Student Registration Service | [Day-08-Microservices/student-service](../Day-08-Microservices/student-service) & [Day-09-Eureka-OpenFeign/student-service](../Day-09-Eureka-OpenFeign/student-service) |
| Course Management Service | [Day-08-Microservices/course-service](../Day-08-Microservices/course-service) & [Day-09-Eureka-OpenFeign/course-service](../Day-09-Eureka-OpenFeign/course-service) |
| Marks Management Service | [Day-08-Microservices/marks-service](../Day-08-Microservices/marks-service) & [Day-09-Eureka-OpenFeign/marks-service](../Day-09-Eureka-OpenFeign/marks-service) |
| Eureka Server | [Day-09-Eureka-OpenFeign/eureka-server](../Day-09-Eureka-OpenFeign/eureka-server) (`:8761`) |
| API Gateway | [Day-10-Spring-Cloud-Gateway](../Day-10-Spring-Cloud-Gateway) (`:8088`) |
| Resilience4J Circuit Breaker | [Day-11-Resilience4J-CircuitBreaker](../Day-11-Resilience4J-CircuitBreaker) |
| Apache Kafka Integration | [Day-12-Apache-Kafka](../Day-12-Apache-Kafka) (`student-events` topic) |
| MySQL Databases | Days 02, 03, and 08 (`studentdb`, `studentdb_day3`, `*_service_db`) |
| Swagger / OpenAPI Docs | [Day-06-OpenAPI-Swagger](../Day-06-OpenAPI-Swagger) (`:8095/swagger-ui.html`) |
| JUnit 5 & Mockito Testing | [Day-05-Spring-Testing](../Day-05-Spring-Testing) (`13/13` passing) |

## Combined Backend Microservices Architecture
```mermaid
flowchart TB
    Client["Client (Postman / Browser)"] --> GW["API Gateway (:8088)"]
    GW -.-> E["Eureka Server (:8761)"]
    GW --> S["Student Service\n(OpenFeign + Resilience4J)"]
    GW --> C["Course Service"]
    GW --> M["Marks Service"]
    S -->|"student-events"| K[["Apache Kafka (:9092)"]]
    K --> M
    S --> DB1[("MySQL: student_service_db")]
    C --> DB2[("MySQL: course_service_db")]
    M --> DB3[("MySQL: marks_service_db")]
```
