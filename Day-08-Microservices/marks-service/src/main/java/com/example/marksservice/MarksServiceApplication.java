package com.example.marksservice;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class MarksServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedMarks(MarksRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Marks(null, 1L, 1L, 88.0));
                repository.save(new Marks(null, 1L, 2L, 91.0));
                repository.save(new Marks(null, 2L, 2L, 76.0));
                repository.save(new Marks(null, 3L, 1L, 95.0));
            }
        };
    }
}
