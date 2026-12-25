package com.example.student.repository;

import java.util.List;
import java.util.Optional;

import com.example.student.model.Student;

public interface StudentRepository {
    Student save(Student student);

    Optional<Student> findById(Long id);

    List<Student> findAll();

    void deleteById(Long id);

    boolean existsById(Long id);

    void clear();
}
