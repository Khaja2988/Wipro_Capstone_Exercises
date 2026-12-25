package com.example.courseservice;

import java.util.List;
import java.util.Map;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication
@EnableDiscoveryClient
@RestController
@RequestMapping("/api/courses")
public class CourseServiceApplication {

    private static final List<Map<String, Object>> COURSES = List.of(
            Map.of("id", 1L, "name", "Spring Boot", "credits", 4),
            Map.of("id", 2L, "name", "React JS", "credits", 3),
            Map.of("id", 3L, "name", "Microservices", "credits", 4)
    );

    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @GetMapping
    public List<Map<String, Object>> getAll() {
        return COURSES;
    }

    @GetMapping("/{id}")
    public Map<String, Object> getById(@PathVariable Long id) {
        return COURSES.stream()
                .filter(c -> c.get("id").equals(id))
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id));
    }
}
