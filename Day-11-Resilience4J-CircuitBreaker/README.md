# Day 11: Circuit Breaker using Resilience4J

Demonstrates fault tolerance between **Student Service** (`8281`) and **Course Service** (`8282`) using **Resilience4J Circuit Breaker** and Spring Boot Actuator.

## Exercises Covered
- **Exercise 1:** Integrated `spring-cloud-starter-circuitbreaker-resilience4j`, `spring-boot-starter-aop`, and `spring-boot-starter-actuator` into `student-service`.
- **Exercise 2:** Configured `courseService` circuit breaker in `application.yml`:
  - `slidingWindowType`: `COUNT_BASED` (`slidingWindowSize: 5`)
  - `minimumNumberOfCalls`: `3`
  - `failureRateThreshold`: **`50%`**
  - `waitDurationInOpenState`: **`10s`**
  - `permittedNumberOfCallsInHalfOpenState`: `2`
  - `automaticTransitionFromOpenToHalfOpenEnabled`: `true`
  - **Fallback method:** `CourseClientService.getCoursesFallback(Throwable ex)`
- **Exercise 3:** Simulate Course Service failure either by stopping `course-service` OR calling `POST http://localhost:8282/api/courses/simulate-failure?enabled=true`.
- **Exercise 4:** Verify fallback response returned by `GET http://localhost:8281/api/students/1/details`.
- **Exercise 5:** Observe states **`CLOSED` → `OPEN` → `HALF_OPEN` → `CLOSED`** via:
  - `GET http://localhost:8281/api/students/circuit-status`
  - `GET http://localhost:8281/actuator/circuitbreakers`
  - `GET http://localhost:8281/actuator/health`

## Circuit Breaker State Machine
```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN : Failure rate >= 50% (min 3 calls)
    OPEN --> HALF_OPEN : After waitDuration (10s)
    HALF_OPEN --> CLOSED : 2 test calls succeed
    HALF_OPEN --> OPEN : Any test call fails
```

## Demo Walkthrough
1. **Normal (`CLOSED`):**
   - `GET http://localhost:8281/api/students/1/details` → returns real courses (`Spring Boot`, `React JS`, `Microservices`).
   - `GET http://localhost:8281/api/students/circuit-status` → `"state": "CLOSED"`.
2. **Simulate Failure (`OPEN`):**
   - `POST http://localhost:8282/api/courses/simulate-failure?enabled=true`
   - Call `GET http://localhost:8281/api/students/1/details` **3 times** → fallback JSON returned each time.
   - `GET http://localhost:8281/api/students/circuit-status` → `"state": "OPEN"`.
3. **Wait 10 seconds (`HALF_OPEN`):**
   - `GET http://localhost:8281/api/students/circuit-status` → `"state": "HALF_OPEN"`.
4. **Recover (`CLOSED`):**
   - `POST http://localhost:8282/api/courses/simulate-failure?enabled=false`
   - Call `GET http://localhost:8281/api/students/1/details` **2 times** → real courses return.
   - `GET http://localhost:8281/api/students/circuit-status` → `"state": "CLOSED"`.

## Screenshots (4 of 4)

![Day-11-Resilience4J-CircuitBreaker Screenshot 1](screenshots/Screenshot%202026-12-24%20151442.png)

![Day-11-Resilience4J-CircuitBreaker Screenshot 2](screenshots/Screenshot%202026-12-24%20151504.png)

![Day-11-Resilience4J-CircuitBreaker Screenshot 3](screenshots/Screenshot%202026-12-24%20151752.png)

![Day-11-Resilience4J-CircuitBreaker Screenshot 4](screenshots/Screenshot%202026-12-24%20151959.png)
