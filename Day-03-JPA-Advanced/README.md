# Day 03: Spring Data JPA Advanced Operations

Implements **pagination, sorting, entity relationships, and custom JPQL queries** using Spring Boot `3.5.6` and MySQL (`studentdb_day3`).

## Exercises Covered
- **Exercise 1 — Pagination & Sorting:**
  - Page-by-page listing (`GET /students/page?page=0&size=2&sortBy=studentName&direction=asc`)
  - Sort by name (`GET /students/sort/name?direction=asc`)
  - Sort by marks (`GET /students/sort/marks?direction=desc`)
  - Retrieve students by department (`GET /students/department/{departmentName}`)
- **Exercise 2 — Entity Relationships:**
  - `Student` ↔ `Address` — **One-to-One** (`@OneToOne` with `address_id`)
  - `Department` ↔ `Student` — **One-to-Many / Many-to-One** (`@OneToMany` / `@ManyToOne` with `department_id`)
  - `Student` ↔ `Course` — **Many-to-Many** (`@ManyToMany` with `student_courses` join table)
- **Exercise 3 — Custom JPQL Queries (`@Query` in `StudentRepository`):**
  - `GET /students/jpql/top-scorers?minMarks=80`
  - `GET /students/jpql/search?keyword=a`
  - `GET /students/jpql/department/{departmentName}`
  - `GET /students/jpql/course/{courseName}`
  - `GET /students/jpql/average-marks`

## Setup & Run
1. Update `spring.datasource.password` in `src/main/resources/application.properties` (or set the `DB_PASSWORD` environment variable).
2. Run from inside `Day-03-JPA-Advanced` (starts on port **`8092`**):
   ```powershell
   & "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
   ```
3. Import `postman_collection.json` into Postman and run requests `1` through `18` in order.
4. Verify all 5 tables (`addresses`, `departments`, `courses`, `students`, `student_courses`) in MySQL Workbench using `sql/studentdb_day3.sql`.
5. Save your Postman & MySQL screenshots in `screenshots/`.

## Seeded Sample Data (`studentdb_day3`)
- **Departments:** `1: CSE`, `2: ECE`
- **Courses:** `1: Spring Boot (4 credits)`, `2: React JS (3 credits)`
- **Students (`1:1` Address + `1:N` Department + `M:N` Courses):**

| ID | Name | Dept | City | Marks | Enrolled Courses |
|---|---|---|---|---|---|
| `1` | Asha | CSE | Hyderabad | `88.0` | Spring Boot, React JS |
| `2` | Rahul | ECE | Bengaluru | `74.0` | *(none)* |
| `3` | Kiran | CSE | Chennai | `95.0` | Spring Boot |

Verified JPQL average marks: `{"averageMarks": 85.67}`

## Screenshots (4 of 9)

![Day-03-JPA-Advanced Screenshot 1](screenshots/Screenshot%202026-12-23%20142614.png)

![Day-03-JPA-Advanced Screenshot 2](screenshots/Screenshot%202026-12-23%20142625.png)

![Day-03-JPA-Advanced Screenshot 3](screenshots/Screenshot%202026-12-23%20142753.png)

![Day-03-JPA-Advanced Screenshot 4](screenshots/Screenshot%202026-12-23%20142837.png)

