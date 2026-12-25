package com.example.studentservice;

import java.util.List;
import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * Exercise 6: Calls marks-service by Eureka service ID via OpenFeign + Spring Cloud LoadBalancer.
 */
@FeignClient(name = "marks-service")
public interface MarksClient {
    @GetMapping("/api/marks/student/{studentId}")
    List<Map<String, Object>> getMarksByStudentId(@PathVariable("studentId") Long studentId);
}
