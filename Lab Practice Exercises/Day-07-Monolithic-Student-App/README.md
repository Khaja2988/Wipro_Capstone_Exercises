# Day 07: Introduction to Microservices (Monolithic Student App)

Implements a **single deployable monolithic Spring Boot application** containing all 4 modules from Page 4 of the PDF, plus module dependency analysis, an architecture diagram, and a comparison with microservices.

## Exercise 1 — Monolithic Modules (`http://localhost:8096`)
All 4 modules live inside one Spring Boot JAR:
- **Department Module:** `/api/departments` (`GET`, `GET /{id}`, `POST`)
- **Course Module:** `/api/courses` (`GET`, `GET /{id}`, `POST`)
- **Student Module:** `/api/students` (`GET`, `GET /{id}`, `POST`, **`GET /{id}/report`**)
- **Marks Module:** `/api/marks` (`GET`, `GET /student/{studentId}`, `POST`)

Pre-seeded data on startup: 2 departments (`CSE`, `ECE`), 2 courses (`Spring Boot`, `React JS`), 3 students (`Asha`, `Rahul`, `Kiran`), and 4 marks records.

## Exercise 2 — Dependencies Between Modules
| Module | Depends On | Reason |
|---|---|---|
| **Department** | *(none)* | Independent master data |
| **Course** | *(none)* | Independent master data |
| **Student** | `DepartmentService`, `CourseService` | Validates `departmentId` and enrolled `courseIds` in-process |
| **Marks** | `StudentService`, `CourseService` | Validates `studentId` and `courseId` before recording marks |
| **Student Report API** | `StudentService`, `DepartmentService`, `CourseService`, `MarksService` | Combines data from all 4 modules into one response |

Because services directly inject each other's Java classes inside one process, the modules are **tightly coupled**.

## Exercise 3 — Monolithic Architecture Diagram
```mermaid
flowchart TB
    Client["Client (Postman / Browser)"] --> App["Single Spring Boot Monolith (Port 8096)"]
    subgraph App["Single Deployable JAR — student-monolith"]
        direction TB
        SC["Student Module\n/api/students"]
        DC["Department Module\n/api/departments"]
        CC["Course Module\n/api/courses"]
        MC["Marks Module\n/api/marks"]
        SC --> DC
        SC --> CC
        MC --> SC
        MC --> CC
    end
    App --> DB["Shared Data Store\n(Single Database / In-Memory Store)"]
```

## Exercise 4 — Monolithic vs Microservices Architecture
| Feature | Monolithic Architecture | Microservices Architecture |
|---|---|---|
| **Codebase** | Single codebase, single JAR/WAR | Multiple independent Spring Boot services |
| **Deployment** | Deploy the entire app for any small change | Deploy each service independently |
| **Database** | One shared database | Separate database/schema per service |
| **Communication** | Direct in-process Java method calls | Network calls (REST / OpenFeign / Kafka) |
| **Scaling** | Must scale the entire application | Scale only high-traffic services (e.g., Marks) |
| **Fault Isolation** | One crash can bring down all modules | Failure is isolated (with Resilience4J) |
| **Complexity** | Simple to build and debug initially | Requires Eureka, Gateway, Kafka, distributed tracing |
| **Best For** | Small teams, MVPs, early prototypes | Large, evolving systems with independent teams |

## Run & Test
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-07-Monolithic-Student-App"
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

Try in browser or Postman:
- `http://localhost:8096/api/departments`
- `http://localhost:8096/api/courses`
- `http://localhost:8096/api/students`
- `http://localhost:8096/api/marks`
- `http://localhost:8096/api/students/1/report` *(combines all 4 modules!)*

## Seeded Sample Data
- **Departments:** `CSE` (Dr. Rao), `ECE` (Dr. Nair)
- **Courses:** `Spring Boot` (4 credits), `React JS` (3 credits)
- **Students:** `Asha` (CSE, courses 1 & 2), `Rahul` (ECE, course 2), `Kiran` (CSE, course 1)
- **Marks:** Asha (`88.0`, `91.0`), Rahul (`76.0`), Kiran (`95.0`)
- Combined report verified: `GET http://localhost:8096/api/students/1/report` (`HTTP 200`).

## Screenshots (4 of 6)

![Day-07-Monolithic-Student-App Screenshot 1](screenshots/Screenshot%202026-12-23%20153040.png)

![Day-07-Monolithic-Student-App Screenshot 2](screenshots/Screenshot%202026-12-23%20153057.png)

![Day-07-Monolithic-Student-App Screenshot 3](screenshots/Screenshot%202026-12-23%20153119.png)

![Day-07-Monolithic-Student-App Screenshot 4](screenshots/Screenshot%202026-12-23%20153215.png)

