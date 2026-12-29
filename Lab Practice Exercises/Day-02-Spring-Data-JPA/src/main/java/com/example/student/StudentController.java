package com.example.student;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentRepository studentRepository;

    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Exercise 1: CRUD operations using save(), findAll(), findById(), deleteById()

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

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student input) {
        input.setStudentId(null); // Let MySQL auto-generate the ID
        return studentRepository.save(input);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student input) {
        Student existing = getById(id);
        existing.setStudentName(input.getStudentName());
        existing.setDepartment(input.getDepartment());
        existing.setEmail(input.getEmail());
        existing.setMarks(input.getMarks());
        return studentRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        getById(id); // Return 404 if student does not exist
        studentRepository.deleteById(id);
    }

    // Exercise 2: Custom repository finder endpoints

    @GetMapping("/department/{department}")
    public List<Student> getByDepartment(@PathVariable String department) {
        return studentRepository.findByDepartment(department);
    }

    @GetMapping("/name/{studentName}")
    public List<Student> getByStudentName(@PathVariable String studentName) {
        return studentRepository.findByStudentName(studentName);
    }

    @GetMapping("/marks-greater-than/{marks}")
    public List<Student> getByMarksGreaterThan(@PathVariable double marks) {
        return studentRepository.findByMarksGreaterThan(marks);
    }
}
