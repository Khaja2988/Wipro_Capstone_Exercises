package com.example.student.controller;

import java.util.List;
import java.util.Map;

import com.example.student.entity.Course;
import com.example.student.entity.Department;
import com.example.student.entity.Student;
import com.example.student.repository.CourseRepository;
import com.example.student.repository.DepartmentRepository;
import com.example.student.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    public StudentController(StudentRepository studentRepository,
                             DepartmentRepository departmentRepository,
                             CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
    }

    // ---- CRUD & Relationships (Exercise 2) ----

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student input,
                          @RequestParam(required = false) Long departmentId) {
        input.setStudentId(null);
        if (departmentId != null) {
            Department dept = departmentRepository.findById(departmentId)
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Department not found with id: " + departmentId));
            input.setDepartment(dept);
        }
        return studentRepository.save(input);
    }

    @GetMapping
    public List<Student> getAll() {
        return studentRepository.findAll();
    }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student not found with id: " + id));
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id,
                          @RequestBody Student input,
                          @RequestParam(required = false) Long departmentId) {
        Student existing = getById(id);
        existing.setStudentName(input.getStudentName());
        existing.setEmail(input.getEmail());
        existing.setMarks(input.getMarks());
        if (input.getAddress() != null) {
            existing.setAddress(input.getAddress());
        }
        if (departmentId != null) {
            Department dept = departmentRepository.findById(departmentId)
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Department not found with id: " + departmentId));
            existing.setDepartment(dept);
        }
        return studentRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        getById(id);
        studentRepository.deleteById(id);
    }

    // Many-to-Many: Enroll a student in a course
    @PostMapping("/{studentId}/courses/{courseId}")
    public Student enrollCourse(@PathVariable Long studentId,
                                @PathVariable Long courseId) {
        Student student = getById(studentId);
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Course not found with id: " + courseId));
        student.getCourses().add(course);
        return studentRepository.save(student);
    }

    // ---- Exercise 1: Pagination and Sorting ----

    @GetMapping("/page")
    public Page<Student> getPage(@RequestParam(defaultValue = "0") int page,
                                 @RequestParam(defaultValue = "2") int size,
                                 @RequestParam(defaultValue = "studentName") String sortBy,
                                 @RequestParam(defaultValue = "asc") String direction) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return studentRepository.findAll(pageable);
    }

    @GetMapping("/sort/name")
    public List<Student> sortByName(@RequestParam(defaultValue = "asc") String direction) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by("studentName").descending()
                : Sort.by("studentName").ascending();
        return studentRepository.findAll(sort);
    }

    @GetMapping("/sort/marks")
    public List<Student> sortByMarks(@RequestParam(defaultValue = "desc") String direction) {
        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by("marks").ascending()
                : Sort.by("marks").descending();
        return studentRepository.findAll(sort);
    }

    @GetMapping("/department/{departmentName}")
    public List<Student> getByDepartment(@PathVariable String departmentName) {
        return studentRepository.findByDepartmentDepartmentNameIgnoreCase(departmentName);
    }

    // ---- Exercise 3: Custom JPQL Queries ----

    @GetMapping("/jpql/top-scorers")
    public List<Student> getTopScorers(@RequestParam(defaultValue = "80") double minMarks) {
        return studentRepository.findTopScorers(minMarks);
    }

    @GetMapping("/jpql/search")
    public List<Student> searchByName(@RequestParam String keyword) {
        return studentRepository.searchByName(keyword);
    }

    @GetMapping("/jpql/department/{departmentName}")
    public List<Student> getByDepartmentJpql(@PathVariable String departmentName) {
        return studentRepository.findByDepartmentJpql(departmentName);
    }

    @GetMapping("/jpql/course/{courseName}")
    public List<Student> getByCourseJpql(@PathVariable String courseName) {
        return studentRepository.findByCourseNameJpql(courseName);
    }

    @GetMapping("/jpql/average-marks")
    public Map<String, Double> getAverageMarks() {
        Double avg = studentRepository.findAverageMarks();
        return Map.of("averageMarks", avg == null ? 0.0 : avg);
    }
}
