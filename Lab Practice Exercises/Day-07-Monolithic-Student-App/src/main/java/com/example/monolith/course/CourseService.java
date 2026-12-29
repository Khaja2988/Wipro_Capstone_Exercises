package com.example.monolith.course;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CourseService {
    private final Map<Long, Course> courses = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();

    public List<Course> getAll() {
        return new ArrayList<>(courses.values());
    }

    public Course getById(Long id) {
        Course c = courses.get(id);
        if (c == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id);
        }
        return c;
    }

    public Course create(Course input) {
        Long id = nextId.incrementAndGet();
        Course c = new Course(id, input.getName(), input.getCredits());
        courses.put(id, c);
        return c;
    }
}
