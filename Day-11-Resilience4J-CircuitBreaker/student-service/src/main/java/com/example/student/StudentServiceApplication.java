package com.example.student;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication
@RestController
@RequestMapping("/api/students")
public class StudentServiceApplication {

    private static final List<Map<String, Object>> STUDENTS = List.of(
            Map.of("id", 1L, "name", "Asha", "department", "CSE", "email", "asha@example.com"),
            Map.of("id", 2L, "name", "Rahul", "department", "ECE", "email", "rahul@example.com"),
            Map.of("id", 3L, "name", "Kiran", "department", "CSE", "email", "kiran@example.com")
    );

    private final CourseClientService courseClientService;
    private final CircuitBreakerRegistry circuitBreakerRegistry;

    public StudentServiceApplication(CourseClientService courseClientService,
                                     CircuitBreakerRegistry circuitBreakerRegistry) {
        this.courseClientService = courseClientService;
        this.circuitBreakerRegistry = circuitBreakerRegistry;
    }

    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @Bean
    static RestTemplate restTemplate() {
        return new RestTemplate();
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

    @GetMapping("/{id}/details")
    public Map<String, Object> getStudentWithCourses(@PathVariable Long id) {
        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker("courseService");
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("student", getById(id));
        result.put("circuitBreakerState", cb.getState().name());
        result.put("courses", courseClientService.getCourses());
        return result;
    }

    // Exercise 5: Live circuit breaker state and metrics snapshot
    @GetMapping("/circuit-status")
    public Map<String, Object> getCircuitStatus() {
        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker("courseService");
        CircuitBreaker.Metrics m = cb.getMetrics();
        Map<String, Object> status = new LinkedHashMap<>();
        status.put("circuitBreaker", cb.getName());
        status.put("state", cb.getState().name());
        status.put("failureRate", m.getFailureRate());
        status.put("numberOfBufferedCalls", m.getNumberOfBufferedCalls());
        status.put("numberOfFailedCalls", m.getNumberOfFailedCalls());
        status.put("numberOfSuccessfulCalls", m.getNumberOfSuccessfulCalls());
        status.put("numberOfNotPermittedCalls", m.getNumberOfNotPermittedCalls());
        return status;
    }
}
