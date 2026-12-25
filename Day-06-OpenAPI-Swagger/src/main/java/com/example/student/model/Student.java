package com.example.student.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Represents a student record in the Student Management system")
public class Student {

    @Schema(description = "Unique auto-generated student ID", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long studentId;

    @NotBlank(message = "Student name cannot be empty")
    @Schema(description = "Full name of the student", example = "Asha", requiredMode = Schema.RequiredMode.REQUIRED)
    private String studentName;

    @NotBlank(message = "Department cannot be empty")
    @Schema(description = "Academic department code", example = "CSE", requiredMode = Schema.RequiredMode.REQUIRED)
    private String department;

    @NotBlank(message = "Email cannot be empty")
    @Email(message = "Email must be valid")
    @Schema(description = "Valid email address of the student", example = "asha@example.com", requiredMode = Schema.RequiredMode.REQUIRED)
    private String email;

    @Min(value = 0, message = "Marks must be between 0 and 100")
    @Max(value = 100, message = "Marks must be between 0 and 100")
    @Schema(description = "Student marks between 0 and 100", example = "85.0", minimum = "0", maximum = "100")
    private double marks;

    public Student() {
    }

    public Student(Long studentId, String studentName, String department,
                   String email, double marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public double getMarks() {
        return marks;
    }

    public void setMarks(double marks) {
        this.marks = marks;
    }
}
