package com.example.monolith.course;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public List<Course> getAll() { return courseService.getAll(); }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) { return courseService.getById(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Course create(@RequestBody Course input) { return courseService.create(input); }
}
