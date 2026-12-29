# Day 05: Spring Testing and Mocking

Unit and integration tests for the Spring Boot Student Management application using **JUnit 5**, **Mockito**, and **MockMvc**.

## Exercises Covered
- **Exercise 1:** JUnit 5 test cases for `StudentService` (`StudentServiceTest.java`).
- **Exercise 2:** Tests for student creation, retrieval, not found, deletion (plus update).
- **Exercise 3:** Mockito annotations and methods: `@Mock`, `@InjectMocks`, `when()`, `thenReturn()`, `verify()`.
- **Exercise 4:** REST endpoint integration tests using `MockMvc` (`StudentControllerIntegrationTest.java`).

## Run Tests
From inside `Day-05-Spring-Testing`:
```powershell
& "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" test
```

*(You can also run the app on port **`8094`** with `spring-boot:run`.)*

Save a screenshot of the `Tests run: ... Failures: 0, Errors: 0` output inside `screenshots/`.

## Pre-Seeded Students (`http://localhost:8094/students`)
| ID | Name | Department | Email | Marks |
|---|---|---|---|---|
| `1` | Asha | CSE | `asha@example.com` | `85.0` |
| `2` | Rahul | ECE | `rahul@example.com` | `78.0` |
| `3` | Kiran | CSE | `kiran@example.com` | `92.0` |

## Verified Test Summary
```text
Tests run: 6, Failures: 0, Errors: 0, Skipped: 0 -- StudentControllerIntegrationTest (MockMvc)
Tests run: 7, Failures: 0, Errors: 0, Skipped: 0 -- StudentServiceTest (JUnit 5 + Mockito)
Results: Tests run: 13, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

## Screenshots (4 of 6)

![Day-05-Spring-Testing Screenshot 1](screenshots/Screenshot%202026-12-23%20145141.png)

![Day-05-Spring-Testing Screenshot 2](screenshots/Screenshot%202026-12-23%20145145.png)

![Day-05-Spring-Testing Screenshot 3](screenshots/Screenshot%202026-12-23%20145200.png)

![Day-05-Spring-Testing Screenshot 4](screenshots/Screenshot%202026-12-23%20150240.png)

