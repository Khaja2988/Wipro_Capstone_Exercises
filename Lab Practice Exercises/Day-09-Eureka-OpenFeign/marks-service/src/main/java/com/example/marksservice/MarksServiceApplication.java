package com.example.marksservice;

import java.util.List;
import java.util.Map;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@EnableDiscoveryClient
@RestController
@RequestMapping("/api/marks")
public class MarksServiceApplication {

    private static final List<Map<String, Object>> MARKS = List.of(
            Map.of("id", 1L, "studentId", 1L, "courseId", 1L, "score", 88.0),
            Map.of("id", 2L, "studentId", 1L, "courseId", 2L, "score", 91.0),
            Map.of("id", 3L, "studentId", 2L, "courseId", 2L, "score", 76.0),
            Map.of("id", 4L, "studentId", 3L, "courseId", 1L, "score", 95.0)
    );

    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }

    @GetMapping
    public List<Map<String, Object>> getAll() {
        return MARKS;
    }

    @GetMapping("/student/{studentId}")
    public List<Map<String, Object>> getByStudentId(@PathVariable Long studentId) {
        return MARKS.stream()
                .filter(m -> m.get("studentId").equals(studentId))
                .toList();
    }
}
