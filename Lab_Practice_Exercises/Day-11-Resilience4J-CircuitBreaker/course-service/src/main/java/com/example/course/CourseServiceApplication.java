package com.example.course;

import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication
@RestController
@RequestMapping("/api/courses")
public class CourseServiceApplication {

    private final AtomicBoolean simulateFailure = new AtomicBoolean(false);

    private static final List<Map<String, Object>> COURSES = List.of(
            Map.of("id", 1L, "name", "Spring Boot", "credits", 4),
            Map.of("id", 2L, "name", "React JS", "credits", 3),
            Map.of("id", 3L, "name", "Microservices", "credits", 4)
    );

    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @GetMapping
    public List<Map<String, Object>> getCourses() {
        if (simulateFailure.get()) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR, "Simulated Course Service failure!");
        }
        return COURSES;
    }

    // Exercise 3 helper: toggle failure mode on/off without stopping the JVM
    @PostMapping("/simulate-failure")
    public Map<String, Object> toggleFailure(@RequestParam boolean enabled) {
        simulateFailure.set(enabled);
        return Map.of("simulateFailure", simulateFailure.get());
    }
}
