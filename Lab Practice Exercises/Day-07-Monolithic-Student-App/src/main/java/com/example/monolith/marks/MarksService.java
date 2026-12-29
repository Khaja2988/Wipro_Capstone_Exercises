package com.example.monolith.marks;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import com.example.monolith.course.CourseService;
import com.example.monolith.student.StudentService;
import org.springframework.stereotype.Service;

/**
 * Tight coupling example in a monolith:
 * MarksService directly calls StudentService and CourseService in-process.
 */
@Service
public class MarksService {
    private final Map<Long, Marks> marksMap = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();

    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(StudentService studentService, CourseService courseService) {
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public List<Marks> getAll() {
        return new ArrayList<>(marksMap.values());
    }

    public List<Marks> getByStudentId(Long studentId) {
        return marksMap.values().stream()
                .filter(m -> m.getStudentId().equals(studentId))
                .toList();
    }

    public Marks recordMarks(Marks input) {
        studentService.getById(input.getStudentId());
        courseService.getById(input.getCourseId());
        Long id = nextId.incrementAndGet();
        Marks m = new Marks(id, input.getStudentId(), input.getCourseId(), input.getScore());
        marksMap.put(id, m);
        return m;
    }
}
