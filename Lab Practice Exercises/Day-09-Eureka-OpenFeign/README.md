# Day 09: Netflix OSS and Spring Cloud (Eureka + OpenFeign + LoadBalancer)

Implements service discovery and inter-service communication using **Eureka Server**, **Eureka Clients**, **Spring Cloud LoadBalancer**, and **OpenFeign**.

## Services & Ports
*(Uses `8181–8183` so it does not collide with Jenkins `8080` or Day 08 `8082–8084`.)*

| Service | Port | Registered Name | Role |
|---|---|---|---|
| **eureka-server** | `8761` | — | Service Discovery Dashboard (`http://localhost:8761`) |
| **student-service** | `8181` | `STUDENT-SERVICE` | Calls Course & Marks via OpenFeign + LoadBalancer |
| **course-service** | `8182` | `COURSE-SERVICE` | Exposes `/api/courses` |
| **marks-service** | `8183` | `MARKS-SERVICE` | Exposes `/api/marks` |

## Exercises Covered
- **Exercise 1:** Eureka Discovery Server (`@EnableEurekaServer`).
- **Exercises 2–4:** Registered `student-service`, `course-service`, and `marks-service` (`@EnableDiscoveryClient`).
- **Exercise 5:** Verify all 3 registered services on **`http://localhost:8761`**.
- **Exercise 6:** Service-to-service communication via **`@FeignClient` + Spring Cloud LoadBalancer** (`CourseClient`, `MarksClient` → `GET http://localhost:8181/api/students/1/details`).

## Start Order
1. `eureka-server` (`8761`) — wait until dashboard loads
2. `course-service` (`8182`)
3. `marks-service` (`8183`)
4. `student-service` (`8181`)

## Verify & Screenshot
- **Eureka Dashboard:** `http://localhost:8761` *(confirm `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` appear under "Instances currently registered with Eureka"!)*
- **OpenFeign Combined Call:** `http://localhost:8181/api/students/1/details`

## Verified Registry & Inter-Service Call
- **Eureka Dashboard (`http://localhost:8761`):** `STUDENT-SERVICE` (`8181`), `COURSE-SERVICE` (`8182`), and `MARKS-SERVICE` (`8183`) all registered as **`UP`**.
- **OpenFeign + LoadBalancer (`GET http://localhost:8181/api/students/1/details`):** returned `HTTP 200` combining `student`, `courses`, and `marks` across all 3 services.

## Screenshots (2 of 2)

![Day-09-Eureka-OpenFeign Screenshot 1](screenshots/Screenshot%202026-12-23%20155804.png)

![Day-09-Eureka-OpenFeign Screenshot 2](screenshots/Screenshot_23-12-2026_155739_localhost.jpeg)

