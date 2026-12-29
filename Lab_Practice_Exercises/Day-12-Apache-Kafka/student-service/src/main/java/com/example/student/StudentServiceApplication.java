package com.example.student;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@SpringBootApplication
@RestController
@RequestMapping("/api/students")
public class StudentServiceApplication {

    private final Map<Long, Map<String, Object>> students = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();
    private final StudentEventProducer producer;

    public StudentServiceApplication(StudentEventProducer producer) {
        this.producer = producer;
    }

    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @GetMapping
    public List<Map<String, Object>> getAll() {
        return new ArrayList<>(students.values());
    }

    // Exercise 4 & 7: Student Registration -> Kafka Producer -> student-events topic
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> register(@RequestBody StudentRegistration input) {
        Long id = nextId.incrementAndGet();
        Map<String, Object> student = new LinkedHashMap<>();
        student.put("studentId", id);
        student.put("studentName", input.studentName());
        student.put("department", input.department());
        student.put("email", input.email());
        student.put("eventType", "STUDENT_REGISTERED");
        student.put("registeredAt", LocalDateTime.now().toString());
        students.put(id, student);

        String delivery = producer.publishRegistrationEvent(student);

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("student", student);
        response.put("eventDelivery", delivery);
        return response;
    }

    public record StudentRegistration(String studentName, String department, String email) {}
}
