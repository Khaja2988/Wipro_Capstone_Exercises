package com.example.student;

import com.example.student.model.Student;
import com.example.student.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class StudentTestingApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentTestingApplication.class, args);
    }

    @Bean
    CommandLineRunner seedStudents(StudentRepository studentRepository) {
        return args -> {
            if (studentRepository.findAll().isEmpty()) {
                studentRepository.save(new Student(null, "Asha", "CSE", "asha@example.com", 85.0));
                studentRepository.save(new Student(null, "Rahul", "ECE", "rahul@example.com", 78.0));
                studentRepository.save(new Student(null, "Kiran", "CSE", "kiran@example.com", 92.0));
            }
        };
    }
}
