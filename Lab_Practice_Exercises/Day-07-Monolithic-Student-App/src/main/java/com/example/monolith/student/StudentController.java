package com.example.monolith.student;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.example.monolith.course.CourseService;
import com.example.monolith.department.DepartmentService;
import com.example.monolith.marks.MarksService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentService studentService;
    private final DepartmentService departmentService;
    private final CourseService courseService;
    private final MarksService marksService;

    public StudentController(StudentService studentService,
                             DepartmentService departmentService,
                             CourseService courseService,
                             MarksService marksService) {
        this.studentService = studentService;
        this.departmentService = departmentService;
        this.courseService = courseService;
        this.marksService = marksService;
    }

    @GetMapping
    public List<Student> getAll() { return studentService.getAll(); }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) { return studentService.getById(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student input) { return studentService.create(input); }

    /**
     * Combines all 4 monolith modules (Student, Department, Course, Marks)
     * in a single in-process request.
     */
    @GetMapping("/{id}/report")
    public Map<String, Object> getFullReport(@PathVariable Long id) {
        Student student = studentService.getById(id);
        Map<String, Object> report = new LinkedHashMap<>();
        report.put("student", student);
        report.put("department", departmentService.getById(student.getDepartmentId()));
        report.put("courses", student.getCourseIds().stream().map(courseService::getById).toList());
        report.put("marks", marksService.getByStudentId(id));
        return report;
    }
}
