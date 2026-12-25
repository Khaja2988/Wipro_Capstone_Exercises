# Exercise 2: Spring Boot Exception Explanations & Debugging Steps

Real Spring Boot exceptions encountered during this lab series, with root causes and exact fixes.

## 1. `PortInUseException` — "Web server failed to start. Port 8080/8081 was already in use"
- **Root Cause:** Another service (e.g., Jenkins on `8080` or a previous Spring Boot instance on `8081`) is already bound to that port.
- **Debugging Steps:**
  1. Check what is listening: `netstat -ano | findstr :8080`
  2. Identify the process: `tasklist /FI "PID eq <PID>"`
  3. **Fix:** Either stop the conflicting process (`taskkill /PID <PID> /F`) or change `server.port` in `application.properties` (e.g., `8090`).

## 2. `UnsatisfiedDependencyException` — Circular Bean Reference
```
The dependencies of some of the beans in the application context form a cycle:
  studentServiceApplication <-> courseClientService
```
- **Root Cause:** `@Bean RestTemplate` was defined inside `StudentServiceApplication`, which also constructor-injected `CourseClientService` (which needed `RestTemplate`).
- **Debugging Steps:**
  1. Read the cycle diagram printed by Spring Boot's `LoggingFailureAnalysisReporter`.
  2. Move shared `@Bean` definitions into a separate `@Configuration` class — or mark the factory method **`static`** (`static RestTemplate restTemplate()`).
  3. Re-run `mvn spring-boot:run`.

## 3. `HttpMediaTypeNotSupportedException` — HTTP `415 Unsupported Media Type`
- **Root Cause:** Request body was sent as `text/plain` instead of `application/json` (e.g., Postman dropdown left on `Text`).
- **Debugging Steps:**
  1. Check the `Content-Type` header in Postman Console.
  2. Switch **Body → raw → JSON** so Postman sends `Content-Type: application/json`.

## 4. `JdbcEnvironmentInitiator` Failure (MySQL Connection Refused / Access Denied)
- **Root Cause:** MySQL service stopped, wrong port, or invalid `spring.datasource.password`.
- **Debugging Steps:**
  1. Verify MySQL is running on `localhost:3306` in MySQL Workbench or `services.msc`.
  2. Confirm `spring.datasource.username` and `spring.datasource.password` are saved in `application.properties`.
  3. Add `createDatabaseIfNotExist=true&allowPublicKeyRetrieval=true` to the JDBC URL.

## 5. `NoPluginFoundForPrefixException` — "No plugin found for prefix 'spring-boot'"
- **Root Cause:** Running `mvn spring-boot:run` from a directory that does **not** contain `pom.xml` (e.g., `C:\Users\valik>`).
- **Debugging Steps:**
  1. Verify `Test-Path pom.xml` returns `True`.
  2. `cd` into the project directory first (or pass `-f path/to/pom.xml`).
