# Day 06: API Documentation using OpenAPI (Swagger UI)

Documents the Spring Boot Student Management REST API using **Springdoc OpenAPI (`2.5.0`)** and **Swagger UI**.

## Exercises Covered
- **Exercise 1:** Integrated `springdoc-openapi-starter-webmvc-ui` (`pom.xml` + `OpenApiConfig.java`).
- **Exercise 2:** Documented all **GET**, **POST**, **PUT**, and **DELETE** APIs.
- **Exercise 3:** Added `@Tag`, `@Operation`, `@Parameter`, `@ApiResponses`, `@ApiResponse`, and `@Schema` descriptions, request parameters, response codes, and schemas.
- **Exercise 4:** Interactive execution via Swagger UI.

## Run (Port `8095`)
From inside `Day-06-OpenAPI-Swagger`:
```powershell
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

## Open Swagger UI & API Docs
- **Swagger UI:** `http://localhost:8095/swagger-ui.html`
- **OpenAPI JSON Spec:** `http://localhost:8095/v3/api-docs`

3 sample students (`Asha`, `Rahul`, `Kiran`) are pre-loaded on startup so you can click **Try it out → Execute** immediately in Swagger UI.

Save screenshots of Swagger UI (overview + executed GET/POST/PUT/DELETE + Schemas section) inside `screenshots/`.

## Pre-Seeded Data (`http://localhost:8095/students`)
| ID | Name | Department | Email | Marks |
|---|---|---|---|---|
| `1` | Asha | CSE | `asha@example.com` | `85.0` |
| `2` | Rahul | ECE | `rahul@example.com` | `78.0` |
| `3` | Kiran | CSE | `kiran@example.com` | `92.0` |

## Verified OpenAPI Endpoints
- Swagger UI: `http://localhost:8095/swagger-ui.html` (`HTTP 200`)
- OpenAPI JSON: `http://localhost:8095/v3/api-docs` (`HTTP 200`)
- Schemas documented: `Student` (required fields & min/max constraints) and `ErrorResponse`.

## Screenshots (4 of 12)

![Day-06-OpenAPI-Swagger Screenshot 1](screenshots/Screenshot%202026-12-23%20151928.png)

![Day-06-OpenAPI-Swagger Screenshot 2](screenshots/Screenshot%202026-12-23%20152402.png)

![Day-06-OpenAPI-Swagger Screenshot 3](screenshots/Screenshot_23-12-2026_15217_localhost.jpeg)

![Day-06-OpenAPI-Swagger Screenshot 4](screenshots/Screenshot_23-12-2026_152510_localhost.jpeg)

