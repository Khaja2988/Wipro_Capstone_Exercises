package com.example.studentservice;

import java.util.List;
import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Exercise 6: Calls course-service by Eureka service ID via OpenFeign + Spring Cloud LoadBalancer.
 */
@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/api/courses")
    List<Map<String, Object>> getAllCourses();
}
