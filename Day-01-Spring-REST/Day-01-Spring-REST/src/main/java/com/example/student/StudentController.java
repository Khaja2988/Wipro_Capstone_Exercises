package com.example.student;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/students")
public class StudentController {

    // In-memory storage; the next exercise replaces this with MySQL
    private final Map<Long, Student> students = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();

    @GetMapping
    public List<Student> getAll() {
        return new ArrayList<>(students.values());
    }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) {
        Student student = students.get(id);
        if (student == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found");
        }
        return student;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student input) {
        return save(nextId.incrementAndGet(), input);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student input) {
        getById(id);
        return save(id, input);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        getById(id);
        students.remove(id);
    }

    private Student save(Long id, Student s) {
        Student student = new Student(
                id,
                s.getStudentName(),
                s.getDepartment(),
                s.getEmail(),
                s.getMarks()
        );
        students.put(id, student);
        return student;
    }
}
