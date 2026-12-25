package com.example.student.service;

import java.util.List;
import java.util.Optional;

import com.example.student.exception.StudentNotFoundException;
import com.example.student.model.Student;
import com.example.student.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Covers Exercises 1, 2, and 3:
 * - JUnit 5 unit tests for StudentService
 * - Creation, retrieval, not found, and deletion scenarios
 * - Mockito: @Mock, @InjectMocks, when(), thenReturn(), verify()
 */
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    void createStudent_shouldSaveAndReturnStudent() {
        Student input = new Student(null, "Asha", "CSE", "asha@example.com", 85.0);
        Student saved = new Student(1L, "Asha", "CSE", "asha@example.com", 85.0);

        when(studentRepository.save(input)).thenReturn(saved);

        Student result = studentService.createStudent(input);

        assertNotNull(result);
        assertEquals(1L, result.getStudentId());
        assertEquals("Asha", result.getStudentName());
        assertEquals(85.0, result.getMarks());
        verify(studentRepository, times(1)).save(input);
    }

    @Test
    void getStudentById_shouldReturnStudentWhenFound() {
        Student student = new Student(1L, "Asha", "CSE", "asha@example.com", 85.0);

        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));

        Student result = studentService.getStudentById(1L);

        assertNotNull(result);
        assertEquals("Asha", result.getStudentName());
        assertEquals("CSE", result.getDepartment());
        verify(studentRepository, times(1)).findById(1L);
    }

    @Test
    void getAllStudents_shouldReturnListOfStudents() {
        List<Student> mockList = List.of(
                new Student(1L, "Asha", "CSE", "asha@example.com", 85.0),
                new Student(2L, "Rahul", "ECE", "rahul@example.com", 78.0)
        );

        when(studentRepository.findAll()).thenReturn(mockList);

        List<Student> result = studentService.getAllStudents();

        assertEquals(2, result.size());
        verify(studentRepository, times(1)).findAll();
    }

    @Test
    void getStudentById_shouldThrowWhenNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        StudentNotFoundException ex = assertThrows(
                StudentNotFoundException.class,
                () -> studentService.getStudentById(99L)
        );

        assertEquals("Student not found with id: 99", ex.getMessage());
        verify(studentRepository, times(1)).findById(99L);
    }

    @Test
    void updateStudent_shouldUpdateAndSaveStudent() {
        Student existing = new Student(1L, "Asha", "CSE", "asha@example.com", 85.0);
        Student updatedInput = new Student(null, "Asha", "CSE", "asha@example.com", 92.0);

        when(studentRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(studentRepository.save(any(Student.class))).thenReturn(
                new Student(1L, "Asha", "CSE", "asha@example.com", 92.0)
        );

        Student result = studentService.updateStudent(1L, updatedInput);

        assertEquals(92.0, result.getMarks());
        verify(studentRepository, times(1)).findById(1L);
        verify(studentRepository, times(1)).save(existing);
    }

    @Test
    void deleteStudent_shouldDeleteWhenStudentExists() {
        when(studentRepository.existsById(1L)).thenReturn(true);

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).existsById(1L);
        verify(studentRepository, times(1)).deleteById(1L);
    }

    @Test
    void deleteStudent_shouldThrowWhenStudentNotFound() {
        when(studentRepository.existsById(99L)).thenReturn(false);

        assertThrows(
                StudentNotFoundException.class,
                () -> studentService.deleteStudent(99L)
        );

        verify(studentRepository, times(1)).existsById(99L);
        verify(studentRepository, never()).deleteById(anyLong());
    }
}
