package com.example.student.controller;

import com.example.student.model.Student;
import com.example.student.repository.StudentRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Covers Exercise 4:
 * Integration tests for REST endpoints using MockMvc.
 */
@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void setUp() {
        studentRepository.clear();
    }

    @Test
    void createStudent_shouldReturn201Created() throws Exception {
        Student input = new Student(null, "Asha", "CSE", "asha@example.com", 85.0);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(input)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(1))
                .andExpect(jsonPath("$.studentName").value("Asha"))
                .andExpect(jsonPath("$.department").value("CSE"))
                .andExpect(jsonPath("$.marks").value(85.0));
    }

    @Test
    void getAllStudents_shouldReturn200WithStudents() throws Exception {
        studentRepository.save(new Student(null, "Asha", "CSE", "asha@example.com", 85.0));
        studentRepository.save(new Student(null, "Rahul", "ECE", "rahul@example.com", 78.0));

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].studentName").value("Asha"));
    }

    @Test
    void getStudentById_shouldReturn200WhenFound() throws Exception {
        Student saved = studentRepository.save(
                new Student(null, "Asha", "CSE", "asha@example.com", 85.0));

        mockMvc.perform(get("/students/{id}", saved.getStudentId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Asha"))
                .andExpect(jsonPath("$.email").value("asha@example.com"));
    }

    @Test
    void getStudentById_shouldReturn404WhenNotFound() throws Exception {
        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.message").value("Student not found with id: 999"));
    }

    @Test
    void updateStudent_shouldReturn200WithUpdatedMarks() throws Exception {
        Student saved = studentRepository.save(
                new Student(null, "Asha", "CSE", "asha@example.com", 85.0));
        Student updated = new Student(null, "Asha", "CSE", "asha@example.com", 92.0);

        mockMvc.perform(put("/students/{id}", saved.getStudentId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(92.0));
    }

    @Test
    void deleteStudent_shouldReturn204AndRemoveRecord() throws Exception {
        Student saved = studentRepository.save(
                new Student(null, "Asha", "CSE", "asha@example.com", 85.0));

        mockMvc.perform(delete("/students/{id}", saved.getStudentId()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/students/{id}", saved.getStudentId()))
                .andExpect(status().isNotFound());
    }
}
