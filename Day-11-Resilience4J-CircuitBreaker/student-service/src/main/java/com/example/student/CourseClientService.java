package com.example.student;

import java.util.List;
import java.util.Map;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class CourseClientService {

    private static final Logger log = LoggerFactory.getLogger(CourseClientService.class);

    private final RestTemplate restTemplate;
    private final String courseServiceUrl;

    public CourseClientService(RestTemplate restTemplate,
                               @Value("${course-service.url}") String courseServiceUrl) {
        this.restTemplate = restTemplate;
        this.courseServiceUrl = courseServiceUrl;
    }

    @CircuitBreaker(name = "courseService", fallbackMethod = "getCoursesFallback")
    public List<Map<String, Object>> getCourses() {
        log.info("Calling Course Service at {}/api/courses", courseServiceUrl);
        return restTemplate.exchange(
                courseServiceUrl + "/api/courses",
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<Map<String, Object>>>() {}
        ).getBody();
    }

    // Exercise 2 & 4: Fallback method invoked when Course Service fails or circuit is OPEN
    public List<Map<String, Object>> getCoursesFallback(Throwable ex) {
        log.warn("Fallback triggered for Course Service: {}", ex.getMessage());
        return List.of(Map.of(
                "id", 0L,
                "name", "Course Service Unavailable — Fallback Response",
                "credits", 0,
                "fallback", true,
                "reason", ex.getMessage() != null ? ex.getMessage() : ex.getClass().getSimpleName()
        ));
    }
}
