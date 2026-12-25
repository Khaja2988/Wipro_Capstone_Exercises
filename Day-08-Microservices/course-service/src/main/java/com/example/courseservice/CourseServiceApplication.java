package com.example.courseservice;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CourseServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedCourses(CourseRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Course(null, "Spring Boot", 4));
                repository.save(new Course(null, "React JS", 3));
                repository.save(new Course(null, "Microservices", 4));
            }
        };
    }
}
