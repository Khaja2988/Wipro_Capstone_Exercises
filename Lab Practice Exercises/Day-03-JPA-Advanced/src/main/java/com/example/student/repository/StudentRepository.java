package com.example.student.repository;

import java.util.List;

import com.example.student.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // Exercise 1.4: Students belonging to a particular department
    List<Student> findByDepartmentDepartmentNameIgnoreCase(String departmentName);

    Page<Student> findByDepartmentDepartmentNameIgnoreCase(String departmentName, Pageable pageable);

    // Exercise 3: Custom JPQL queries
    @Query("SELECT s FROM Student s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
    List<Student> findTopScorers(@Param("minMarks") double minMarks);

    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByName(@Param("keyword") String keyword);

    @Query("SELECT s FROM Student s JOIN s.department d WHERE LOWER(d.departmentName) = LOWER(:deptName)")
    List<Student> findByDepartmentJpql(@Param("deptName") String deptName);

    @Query("SELECT DISTINCT s FROM Student s JOIN s.courses c WHERE LOWER(c.courseName) = LOWER(:courseName)")
    List<Student> findByCourseNameJpql(@Param("courseName") String courseName);

    @Query("SELECT AVG(s.marks) FROM Student s")
    Double findAverageMarks();
}
