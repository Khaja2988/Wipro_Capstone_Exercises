package com.example.student;

import com.example.student.model.Student;
import com.example.student.service.StudentService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class StudentOpenApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentOpenApiApplication.class, args);
    }

    @Bean
    CommandLineRunner seedStudents(StudentService studentService) {
        return args -> {
            if (studentService.getAll().isEmpty()) {
                studentService.create(new Student(null, "Asha", "CSE", "asha@example.com", 85.0));
                studentService.create(new Student(null, "Rahul", "ECE", "rahul@example.com", 78.0));
                studentService.create(new Student(null, "Kiran", "CSE", "kiran@example.com", 92.0));
            }
        };
    }
}
