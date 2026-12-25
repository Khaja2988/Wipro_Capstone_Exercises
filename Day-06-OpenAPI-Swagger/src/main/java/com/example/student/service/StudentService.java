package com.example.student.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import com.example.student.exception.StudentNotFoundException;
import com.example.student.model.Student;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final Map<Long, Student> students = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();

    public List<Student> getAll() {
        return new ArrayList<>(students.values());
    }

    public Student getById(Long id) {
        Student student = students.get(id);
        if (student == null) {
            throw new StudentNotFoundException("Student not found with id: " + id);
        }
        return student;
    }

    public Student create(Student input) {
        Long id = nextId.incrementAndGet();
        Student student = new Student(id, input.getStudentName(), input.getDepartment(),
                input.getEmail(), input.getMarks());
        students.put(id, student);
        return student;
    }

    public Student update(Long id, Student input) {
        Student existing = getById(id);
        existing.setStudentName(input.getStudentName());
        existing.setDepartment(input.getDepartment());
        existing.setEmail(input.getEmail());
        existing.setMarks(input.getMarks());
        return existing;
    }

    public void delete(Long id) {
        getById(id);
        students.remove(id);
    }
}
