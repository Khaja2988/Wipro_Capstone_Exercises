package com.example.monolith;

import java.util.List;

import com.example.monolith.course.Course;
import com.example.monolith.course.CourseService;
import com.example.monolith.department.Department;
import com.example.monolith.department.DepartmentService;
import com.example.monolith.marks.Marks;
import com.example.monolith.marks.MarksService;
import com.example.monolith.student.Student;
import com.example.monolith.student.StudentService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class MonolithStudentApplication {
    public static void main(String[] args) {
        SpringApplication.run(MonolithStudentApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(DepartmentService deptService,
                               CourseService courseService,
                               StudentService studentService,
                               MarksService marksService) {
        return args -> {
            Department cse = deptService.create(new Department(null, "CSE", "Dr. Rao"));
            Department ece = deptService.create(new Department(null, "ECE", "Dr. Nair"));

            Course spring = courseService.create(new Course(null, "Spring Boot", 4));
            Course react = courseService.create(new Course(null, "React JS", 3));

            Student asha = studentService.create(new Student(null, "Asha", "asha@example.com",
                    cse.getId(), List.of(spring.getId(), react.getId())));
            Student rahul = studentService.create(new Student(null, "Rahul", "rahul@example.com",
                    ece.getId(), List.of(react.getId())));
            Student kiran = studentService.create(new Student(null, "Kiran", "kiran@example.com",
                    cse.getId(), List.of(spring.getId())));

            marksService.recordMarks(new Marks(null, asha.getId(), spring.getId(), 88));
            marksService.recordMarks(new Marks(null, asha.getId(), react.getId(), 91));
            marksService.recordMarks(new Marks(null, rahul.getId(), react.getId(), 76));
            marksService.recordMarks(new Marks(null, kiran.getId(), spring.getId(), 95));
        };
    }
}
