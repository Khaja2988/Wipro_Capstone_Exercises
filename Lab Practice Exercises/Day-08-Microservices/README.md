# Day 08: Convert Monolith into Microservices

Splits the Day 07 monolith into **three independent Spring Boot microservices**, each with its own REST controller, service layer, JPA repository, port, and MySQL database.

## Services
| Service | Port | Database | Base Path |
|---|---|---|---|
| **student-service** | `8081` | `student_service_db` | `/api/students` |
| **course-service** | `8082` | `course_service_db` | `/api/courses` |
| **marks-service** | `8083` | `marks_service_db` | `/api/marks` |

## Exercises Covered
- **Exercise 1:** Three independent Spring Boot projects (`student-service/`, `course-service/`, `marks-service/`).
- **Exercise 2:** Separate `@RestController`, `@Service`, `@Repository`, and `@Entity` classes per service.
- **Exercise 3:** Three separate MySQL databases (`student_service_db`, `course_service_db`, `marks_service_db` — see `sql/create_databases.sql`).
- **Exercise 4:** Test each service independently in Postman.

## Architecture Diagram
```mermaid
flowchart LR
    Client["Postman / Browser"] --> S["student-service :8081"]
    Client --> C["course-service :8082"]
    Client --> M["marks-service :8083"]
    S --> SDB[("student_service_db")]
    C --> CDB[("course_service_db")]
    M --> MDB[("marks_service_db")]
```

## Setup & Run (3 separate terminals)
1. Replace `YOUR_MYSQL_PASSWORD` in each service's `src/main/resources/application.properties` (or set `$env:DB_PASSWORD="yourpassword"` in each terminal).
2. Start each service in its own PowerShell terminal:

```powershell
# Terminal 1 — Student Service (8081)
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-08-Microservices\student-service"
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run

# Terminal 2 — Course Service (8082)
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-08-Microservices\course-service"
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run

# Terminal 3 — Marks Service (8083)
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-08-Microservices\marks-service"
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

## Test Each Service Independently (Exercise 4)
- `GET http://localhost:8081/api/students`
- `GET http://localhost:8082/api/courses`
- `GET http://localhost:8083/api/marks`
- `GET http://localhost:8083/api/marks/student/1`

*(Note: if port `8081` is already occupied on your machine, stop that process or pass `"-Dspring-boot.run.arguments=--server.port=8084"`.)*

## Verified Live Responses (3 Separate MySQL Databases)
- **`student-service`** (`http://localhost:8084/api/students` → `student_service_db`): Asha, Rahul, Kiran (`HTTP 200`) *(uses `8084` locally to avoid conflicting with an existing process on `8081`)*
- **`course-service`** (`http://localhost:8082/api/courses` → `course_service_db`): Spring Boot, React JS, Microservices (`HTTP 200`)
- **`marks-service`** (`http://localhost:8083/api/marks` → `marks_service_db`): 4 marks records (`HTTP 200`)

## Screenshots (4 of 9)

![Day-08-Microservices Screenshot 1](screenshots/Screenshot%202026-12-23%20154210.png)

![Day-08-Microservices Screenshot 2](screenshots/Screenshot%202026-12-23%20154258.png)

![Day-08-Microservices Screenshot 3](screenshots/Screenshot%202026-12-23%20154730.png)

![Day-08-Microservices Screenshot 4](screenshots/Screenshot%202026-12-23%20154836.png)

