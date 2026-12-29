# Day 04: Exception Handling and REST API Validation

Implements custom exceptions, global exception handling with `@ControllerAdvice` and `@ExceptionHandler`, and request validation using `@Valid`.

## Exercises Covered
- **Exercise 1 — Custom Exceptions:**
  - `StudentNotFoundException` → `404 Not Found`
  - `DuplicateStudentException` → `409 Conflict`
  - `InvalidMarksException` → `400 Bad Request`
- **Exercise 2 — Global Exception Handling:**
  - `GlobalExceptionHandler` annotated with `@ControllerAdvice` and `@ExceptionHandler`
  - Standardized JSON error body via `ErrorResponse`
- **Exercise 3 — Validation (`@Valid`):**
  - `studentName`: `@NotBlank` (cannot be empty)
  - `department`: `@NotBlank` (cannot be empty)
  - `email`: `@NotBlank`, `@Email` (must be valid)
  - `marks`: `@Min(0)`, `@Max(100)` (must be between 0 and 100)

## Run (Port `8093`, no MySQL required)
From inside `Day-04-Exception-Handling`:
```powershell
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

## Test in Postman
1. `POST http://localhost:8093/students` (valid body) → **`201 Created`**
2. `GET http://localhost:8093/students/99` → **`404 Not Found`** (`StudentNotFoundException`)
3. `POST http://localhost:8093/students` (same email) → **`409 Conflict`** (`DuplicateStudentException`)
4. `PATCH http://localhost:8093/students/1/marks?marks=120` → **`400 Bad Request`** (`InvalidMarksException`)
5. `POST http://localhost:8093/students` (blank name, bad email, marks 150) → **`400 Bad Request`** (`Validation Failed` with `fieldErrors`)

Save screenshots inside `screenshots/`.

## Verified Error Responses
| Scenario | Endpoint | Status | Exception / Error |
|---|---|---|---|
| Valid creation | `POST /students` | `201 Created` | Created `studentId: 1` |
| Missing student | `GET /students/99` | `404 Not Found` | `StudentNotFoundException` |
| Duplicate email | `POST /students` (existing email) | `409 Conflict` | `DuplicateStudentException` |
| Out-of-range marks | `PATCH /students/1/marks?marks=120` | `400 Bad Request` | `InvalidMarksException` |
| Invalid payload | `POST /students` (blank / bad email / `150`) | `400 Bad Request` | `Validation Failed` (`fieldErrors`) |

## Screenshots (3 of 3)

![Day-04-Exception-Handling Screenshot 1](screenshots/Screenshot%202026-12-23%20144229.png)

![Day-04-Exception-Handling Screenshot 2](screenshots/Screenshot%202026-12-23%20144256.png)

![Day-04-Exception-Handling Screenshot 3](screenshots/Screenshot%202026-12-23%20144323.png)

