# Exercise 4: Code Review of `StudentService`

Reviewed against `Day-04-Exception-Handling/src/main/java/com/example/student/service/StudentService.java` and `Day-05-Spring-Testing/.../StudentService.java`.

## What Is Already Good
- Clear constructor injection (easy to test with Mockito `@InjectMocks`).
- Explicit domain exceptions (`StudentNotFoundException`, `DuplicateStudentException`, `InvalidMarksException`).
- Thread-safe collections (`ConcurrentHashMap` + `AtomicLong`).
- Single-responsibility `validateMarks()` helper.

## Suggested Improvements
| Priority | Issue | Recommended Fix |
|---|---|---|
| **High** | **Race condition on duplicate-email check & update:** `create()` checks `emailExists` then calls `students.put()` in two non-atomic steps. | Maintain a `synchronized` block or let a relational DB enforce a `UNIQUE` constraint on `email` (as done in Day 2 & Day 3) and catch `DataIntegrityViolationException`. |
| **High** | **In-memory data loss on restart:** Restarting the JVM clears all students. | Replace `ConcurrentHashMap` with a Spring Data `JpaRepository` backed by MySQL. |
| **Medium** | **Missing `@Transactional` boundaries:** Updates/deletes aren't transactional once backed by JPA. | Annotate mutating service methods with `@Transactional` and read methods with `@Transactional(readOnly = true)`. |
| **Medium** | **DTO separation:** Returning the raw entity exposes persistence details. | Introduce `StudentRequestDTO` / `StudentResponseDTO` (or Java `record`s) to decouple the API contract from the DB entity. |
| **Medium** | **No pagination on `getAll()`:** Returning all rows in one list won't scale. | Accept `Pageable` and return `Page<StudentResponseDTO>`. |
| **Low** | **No structured logging:** Exceptions and state changes aren't logged. | Add SLF4J `Logger` (`log.info("Created student id={}", id)`). |
| **Low** | **Exact match `equalsIgnoreCase` assumes non-null email:** If called directly in Java without `@Valid`, `input.getEmail()` could be `null`. | Add `Objects.requireNonNull` or guard null before calling `equalsIgnoreCase`. |

## Improved Example Snippet
```java
@Transactional
public StudentResponse create(StudentRequest req) {
    validateMarks(req.marks());
    if (repository.existsByEmailIgnoreCase(req.email())) {
        throw new DuplicateStudentException("Student already exists with email: " + req.email());
    }
    Student saved = repository.save(mapper.toEntity(req));
    log.info("Created student id={} email={}", saved.getStudentId(), saved.getEmail());
    return mapper.toResponse(saved);
}
```
