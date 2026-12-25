-- Day 3 database (separate schema so Day 2 tables remain intact)
CREATE DATABASE IF NOT EXISTS studentdb_day3;
USE studentdb_day3;

-- Hibernate automatically creates: addresses, departments, courses, students, student_courses
SHOW TABLES;

SELECT * FROM departments;
SELECT * FROM courses;
SELECT * FROM addresses;
SELECT * FROM students;
SELECT * FROM student_courses;

-- Joined view verifying all three relationships (1:1, 1:N, M:N)
SELECT s.student_id, s.student_name, s.marks,
       d.department_name,
       a.city, a.state,
       c.course_name
FROM students s
LEFT JOIN departments d ON s.department_id = d.department_id
LEFT JOIN addresses a ON s.address_id = a.address_id
LEFT JOIN student_courses sc ON s.student_id = sc.student_id
LEFT JOIN courses c ON sc.course_id = c.course_id
ORDER BY s.student_id;
