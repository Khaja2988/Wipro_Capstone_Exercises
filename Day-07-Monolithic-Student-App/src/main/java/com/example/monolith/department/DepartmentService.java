package com.example.monolith.department;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class DepartmentService {
    private final Map<Long, Department> departments = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong();

    public List<Department> getAll() {
        return new ArrayList<>(departments.values());
    }

    public Department getById(Long id) {
        Department d = departments.get(id);
        if (d == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Department not found: " + id);
        }
        return d;
    }

    public Department create(Department input) {
        Long id = nextId.incrementAndGet();
        Department d = new Department(id, input.getName(), input.getHeadOfDepartment());
        departments.put(id, d);
        return d;
    }
}
