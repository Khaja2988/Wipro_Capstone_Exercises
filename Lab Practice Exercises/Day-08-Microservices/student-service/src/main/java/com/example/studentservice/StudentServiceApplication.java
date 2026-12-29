package com.example.studentservice;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class StudentServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedStudents(StudentRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Student(null, "Asha", "CSE", "asha@example.com"));
                repository.save(new Student(null, "Rahul", "ECE", "rahul@example.com"));
                repository.save(new Student(null, "Kiran", "CSE", "kiran@example.com"));
            }
        };
    }
}
