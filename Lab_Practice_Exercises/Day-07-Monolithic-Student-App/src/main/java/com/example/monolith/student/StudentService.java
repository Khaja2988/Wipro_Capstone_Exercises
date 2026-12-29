package com.example.monolith.student;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import com.example.monolith.course.CourseService;
import com.example.monolith.department.DepartmentService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

/**
 * Tight coupling example in a monolith:
 * StudentService directly injects DepartmentService and CourseService.
 */
@Service
public class StudentService {
    private final Map<Long, Student> students = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();

    private final DepartmentService departmentService;
    private final CourseService courseService;

    public StudentService(DepartmentService departmentService, CourseService courseService) {
        this.departmentService = departmentService;
        this.courseService = courseService;
    }

    public List<Student> getAll() {
        return new ArrayList<>(students.values());
    }

    public Student getById(Long id) {
        Student s = students.get(id);
        if (s == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        }
        return s;
    }

    public Student create(Student input) {
        // Direct in-process validation against Department and Course modules
        departmentService.getById(input.getDepartmentId());
        if (input.getCourseIds() != null) {
            input.getCourseIds().forEach(courseService::getById);
        }
        Long id = nextId.incrementAndGet();
        Student s = new Student(id, input.getName(), input.getEmail(),
                input.getDepartmentId(), input.getCourseIds());
        students.put(id, s);
        return s;
    }
}
