package com.ims.auth;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
@EnableDiscoveryClient
public class AuthServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository, PasswordEncoder encoder) {
        return args -> {
            if (!userRepository.existsByEmailIgnoreCase("admin@ims.com")) {
                userRepository.save(new User(null, "Admin User", "admin@ims.com",
                        encoder.encode("admin123"), "ADMIN"));
            }
            if (!userRepository.existsByEmailIgnoreCase("employee@ims.com")) {
                userRepository.save(new User(null, "Warehouse Staff", "employee@ims.com",
                        encoder.encode("emp123"), "EMPLOYEE"));
            }
        };
    }
}
