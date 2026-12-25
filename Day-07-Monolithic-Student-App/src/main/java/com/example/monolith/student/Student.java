package com.example.monolith.student;

import java.util.ArrayList;
import java.util.List;

public class Student {
    private Long id;
    private String name;
    private String email;
    private Long departmentId;
    private List<Long> courseIds = new ArrayList<>();

    public Student() {}

    public Student(Long id, String name, String email, Long departmentId, List<Long> courseIds) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.departmentId = departmentId;
        this.courseIds = courseIds != null ? new ArrayList<>(courseIds) : new ArrayList<>();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
    public List<Long> getCourseIds() { return courseIds; }
    public void setCourseIds(List<Long> courseIds) { this.courseIds = courseIds; }
}
