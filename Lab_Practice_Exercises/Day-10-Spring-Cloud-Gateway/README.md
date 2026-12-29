# Day 10: Spring Cloud Gateway

Implements a single **API Gateway** (`http://localhost:8088`) using **Spring Cloud Gateway** with **Eureka service discovery-based routing** (`lb://`).

## Architecture Diagram
```mermaid
flowchart LR
    Client["Client (Browser / Postman)"] --> GW["API Gateway\nhttp://localhost:8088"]
    GW -->|"/api/students/**"| S["STUDENT-SERVICE (:8181)"]
    GW -->|"/api/courses/**"| C["COURSE-SERVICE (:8182)"]
    GW -->|"/api/marks/**"| M["MARKS-SERVICE (:8183)"]
    GW -.->|"Service Lookup"| E["Eureka Server (:8761)"]
```

## Exercises Covered
- **Exercise 1:** API Gateway Spring Boot application (`ApiGatewayApplication.java`).
- **Exercise 2:** Configured routes in `application.yml`:
  - `/api/students/**` → `lb://student-service`
  - `/api/courses/**` → `lb://course-service`
  - `/api/marks/**` → `lb://marks-service`
- **Exercise 3:** All client requests go through `http://localhost:8088`:
  - `GET http://localhost:8088/api/students`
  - `GET http://localhost:8088/api/students/1/details` *(Gateway → Student → OpenFeign → Course & Marks!)*
  - `GET http://localhost:8088/api/courses`
  - `GET http://localhost:8088/api/marks`
  - `GET http://localhost:8088/api/marks/student/1`
- **Exercise 4:** Service discovery-based routing (`lb://` + `discovery.locator.enabled=true`):
  - `GET http://localhost:8088/student-service/api/students`
  - `GET http://localhost:8088/course-service/api/courses`
  - `GET http://localhost:8088/marks-service/api/marks`
- **Exercise 5 — Direct Access vs API Gateway Access:**

| Feature | Direct Service Access | API Gateway Access (`:8088`) |
|---|---|---|
| **URLs** | Client must know every port (`8181`, `8182`, `8183`) | One single entry point (`localhost:8088`) |
| **Service Discovery** | Hardcoded host/port | Dynamic lookup via Eureka (`lb://service-name`) |
| **Load Balancing** | Client must handle it | Built-in via Spring Cloud LoadBalancer |
| **Security & Auth** | Repeated in every microservice | Centralized at the Gateway (JWT, CORS, rate limits) |
| **Internal Topology** | Exposed directly to clients | Hidden behind the Gateway |
| **Maintenance** | Breaking change if port/host changes | Clients never change URLs when services move |

## Run (requires Day 09 Eureka + 3 services running)
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-10-Spring-Cloud-Gateway"
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

## Verified Routes Through API Gateway (`http://localhost:8088`)
| Route | Target | Status |
|---|---|---|
| `GET http://localhost:8088/api/students` | `lb://student-service` | `HTTP 200` |
| `GET http://localhost:8088/api/courses` | `lb://course-service` | `HTTP 200` |
| `GET http://localhost:8088/api/marks` | `lb://marks-service` | `HTTP 200` |
| `GET http://localhost:8088/api/students/1/details` | Gateway → Student → OpenFeign → Course & Marks | `HTTP 200` |
| `GET http://localhost:8088/student-service/api/students` | Eureka Discovery Locator | `HTTP 200` |

## Screenshots (4 of 5)

![Day-10-Spring-Cloud-Gateway Screenshot 1](screenshots/Screenshot%202026-12-23%20160128.png)

![Day-10-Spring-Cloud-Gateway Screenshot 2](screenshots/Screenshot%202026-12-23%20160135.png)

![Day-10-Spring-Cloud-Gateway Screenshot 3](screenshots/Screenshot%202026-12-23%20160139.png)

![Day-10-Spring-Cloud-Gateway Screenshot 4](screenshots/Screenshot_23-12-2026_16110_localhost.jpeg)

