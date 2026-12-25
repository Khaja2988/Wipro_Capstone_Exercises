package com.example.monolith.department;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {
    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    @GetMapping
    public List<Department> getAll() { return departmentService.getAll(); }

    @GetMapping("/{id}")
    public Department getById(@PathVariable Long id) { return departmentService.getById(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Department create(@RequestBody Department input) { return departmentService.create(input); }
}
