package com.example.studentservice;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
@RestController
@RequestMapping("/api/students")
public class StudentServiceApplication {

    private static final List<Map<String, Object>> STUDENTS = List.of(
            Map.of("id", 1L, "name", "Asha", "department", "CSE", "email", "asha@example.com"),
            Map.of("id", 2L, "name", "Rahul", "department", "ECE", "email", "rahul@example.com"),
            Map.of("id", 3L, "name", "Kiran", "department", "CSE", "email", "kiran@example.com")
    );

    private final CourseClient courseClient;
    private final MarksClient marksClient;

    public StudentServiceApplication(CourseClient courseClient, MarksClient marksClient) {
        this.courseClient = courseClient;
        this.marksClient = marksClient;
    }

    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @GetMapping
    public List<Map<String, Object>> getAll() {
        return STUDENTS;
    }

    @GetMapping("/{id}")
    public Map<String, Object> getById(@PathVariable Long id) {
        return STUDENTS.stream()
                .filter(s -> s.get("id").equals(id))
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
    }

    /**
     * Exercise 6: Combines Student data with Course & Marks fetched via OpenFeign + LoadBalancer.
     */
    @GetMapping("/{id}/details")
    public Map<String, Object> getStudentFullDetails(@PathVariable Long id) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("student", getById(id));
        result.put("courses", courseClient.getAllCourses());
        result.put("marks", marksClient.getMarksByStudentId(id));
        return result;
    }
}
