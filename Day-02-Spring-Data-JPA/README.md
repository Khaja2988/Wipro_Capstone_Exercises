# Day 02: Spring Data JPA and Database Connectivity (MySQL)

Connects the Spring Boot Student Management REST API to **MySQL** using **Spring Data JPA** and `JpaRepository`.

## Exercises Covered
- **Exercise 1:** MySQL database `studentdb`, `application.properties`, `Student` `@Entity`, `StudentRepository extends JpaRepository<Student, Long>`, and CRUD using `save()`, `findAll()`, `findById()`, `deleteById()`.
- **Exercise 2:** Custom repository methods:
  - `findByDepartment(String department)`
  - `findByStudentName(String studentName)`
  - `findByMarksGreaterThan(double marks)`
- **Exercise 3:** SQL verification script in `sql/studentdb.sql`.

## Prerequisites
1. Java 17+ and Maven
2. MySQL Server running on `localhost:3306`

## Setup
1. **Create database** (optional — the JDBC URL also includes `createDatabaseIfNotExist=true`):
   Run the first part of `sql/studentdb.sql` in MySQL Workbench / CLI:
   ```sql
   CREATE DATABASE IF NOT EXISTS studentdb;
   ```
2. **Update MySQL credentials** in `src/main/resources/application.properties` if your password is not `root`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   ```

## Run
Runs on port **8091** (`http://localhost:8091/students`) so it does not conflict with `8080` (Jenkins), `8081`, or Day 01 (`8090`).

From inside `Day-02-Spring-Data-JPA`:
```powershell
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
```

## Test in Postman
Import `postman_collection.json` into Postman and run requests `1` through `9` in order.

| Method | Path | Purpose | Status |
|---|---|---|---|
| POST | `/students` | `save()` new student | 201 |
| GET | `/students` | `findAll()` | 200 |
| GET | `/students/{id}` | `findById()` | 200 / 404 |
| GET | `/students/department/{department}` | `findByDepartment()` | 200 |
| GET | `/students/name/{studentName}` | `findByStudentName()` | 200 |
| GET | `/students/marks-greater-than/{marks}` | `findByMarksGreaterThan()` | 200 |
| PUT | `/students/{id}` | `findById()` + `save()` update | 200 / 404 |
| DELETE | `/students/{id}` | `deleteById()` | 204 / 404 |

## Verify in MySQL (Exercise 3)
```sql
USE studentdb;
SELECT * FROM students;
```

Save screenshots of your Postman responses and MySQL query output inside `screenshots/`.

## Sample Data & Verified Output
Sample `POST /students` payloads stored in MySQL `studentdb.students`:
```json
[
  { "studentName": "Asha", "department": "CSE", "email": "asha@example.com", "marks": 85 },
  { "studentName": "Rahul", "department": "ECE", "email": "rahul@example.com", "marks": 74 }
]
```
Custom derived finder endpoints:
- `GET /students/department/CSE` — returns `CSE` students
- `GET /students/name/Asha` — returns `Asha`
- `GET /students/marks-greater-than/80` — returns students with `marks > 80`

## Screenshots (4 of 8)

![Day-02-Spring-Data-JPA Screenshot 1](screenshots/Screenshot%202026-12-23%20140140.png)

![Day-02-Spring-Data-JPA Screenshot 2](screenshots/Screenshot%202026-12-23%20140322.png)

![Day-02-Spring-Data-JPA Screenshot 3](screenshots/Screenshot%202026-12-23%20140410.png)

![Day-02-Spring-Data-JPA Screenshot 4](screenshots/Screenshot%202026-12-23%20140547.png)

