package com.example.student.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI studentManagementOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management REST API")
                        .version("1.0.0")
                        .description("API documentation for the Wipro TalentNext Student Management application using Springdoc OpenAPI and Swagger UI.")
                        .contact(new Contact()
                                .name("Student Management Team")
                                .email("support@example.com")))
                .servers(List.of(
                        new Server().url("http://localhost:8095").description("Local Development Server")
                ));
    }
}
