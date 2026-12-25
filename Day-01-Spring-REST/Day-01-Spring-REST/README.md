# Day 01: Spring REST API Fundamentals

Student Management CRUD REST API using Spring Boot, classic Java POJO (`Student`), and thread-safe in-memory storage (`ConcurrentHashMap` + `AtomicLong`).

## Exercises Covered
- **Exercise 1:** Spring Boot project, `Student` class (`studentId`, `studentName`, `department`, `email`, `marks`), `StudentController`, and all 5 REST endpoints.
- **Exercise 2:** Tested all endpoints using Postman (screenshots below).

## Run
Runs on port **`8090`** (`http://localhost:8090/students`) to avoid port `8080` conflicts (Jenkins).
```powershell
mvn spring-boot:run
```

## API Endpoints & Sample Data
| Method | Path | Success Status | Missing ID |
|---|---|---|---|
| `GET` | `/students` | `200 OK` | — |
| `GET` | `/students/{id}` | `200 OK` | `404 Not Found` |
| `POST` | `/students` | `201 Created` | — |
| `PUT` | `/students/{id}` | `200 OK` | `404 Not Found` |
| `DELETE` | `/students/{id}` | `204 No Content` | `404 Not Found` |

Sample `POST /students` JSON payload:
```json
{
  "studentName": "Shaik Khajavali",
  "department": "CS&IT",
  "email": "Khajavali@example.com",
  "marks": 92
}
```

## Key Annotations (Viva Notes)
- `@RestController` — `@Controller` + `@ResponseBody` (serializes return values as JSON).
- `@RequestMapping("/students")` — base path for all endpoints.
- `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping` — HTTP method mappings.
- `@PathVariable` — reads `{id}` from the URL path.
- `@RequestBody` — converts incoming JSON payload to a `Student` object.

## Screenshots (4)

### 1. GET `/students` (Empty List — `200 OK`)
![GET students empty](screenshots/Screenshot%202026-12-23%20125939.png)

### 2. POST `/students` (Create Student — `201 Created`)
![POST create student](screenshots/Screenshot%202026-12-23%20130043.png)

### 3. PUT `/students/1` (Update Student — `200 OK`)
![PUT update student](screenshots/Screenshot%202026-12-23%20130119.png)

### 4. DELETE `/students/1` (Delete Student — `204 No Content`)
![DELETE student](screenshots/Screenshot%202026-12-23%20130136.png)
