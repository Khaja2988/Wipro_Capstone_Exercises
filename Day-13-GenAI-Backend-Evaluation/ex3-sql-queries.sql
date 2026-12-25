-- Exercise 3: Verified SQL Queries for Student Management Databases

-- ============================================================
-- Part A: Day 2 Schema (studentdb.students)
-- ============================================================
USE studentdb;

-- 1. Retrieve all students ordered by marks descending
SELECT student_id, student_name, department, email, marks
FROM students
ORDER BY marks DESC;

-- 2. Filter students in CSE scoring above 80
SELECT student_name, marks
FROM students
WHERE department = 'CSE' AND marks > 80;

-- 3. Count students and compute average marks per department
SELECT department,
       COUNT(*) AS total_students,
       ROUND(AVG(marks), 2) AS avg_marks,
       MAX(marks) AS top_score
FROM students
GROUP BY department
HAVING COUNT(*) >= 1
ORDER BY avg_marks DESC;

-- 4. Find students scoring above the overall class average (subquery)
SELECT student_name, department, marks
FROM students
WHERE marks > (SELECT AVG(marks) FROM students);

-- ============================================================
-- Part B: Day 3 Normalized Schema (studentdb_day3)
-- ============================================================
USE studentdb_day3;

-- 5. Full student profile joining 1:1 Address, 1:N Department, and M:N Courses
SELECT s.student_id,
       s.student_name,
       s.marks,
       d.department_name,
       a.city,
       a.state,
       GROUP_CONCAT(c.course_name ORDER BY c.course_name SEPARATOR ', ') AS enrolled_courses
FROM students s
LEFT JOIN departments d ON s.department_id = d.department_id
LEFT JOIN addresses a ON s.address_id = a.address_id
LEFT JOIN student_courses sc ON s.student_id = sc.student_id
LEFT JOIN courses c ON sc.course_id = c.course_id
GROUP BY s.student_id, s.student_name, s.marks, d.department_name, a.city, a.state
ORDER BY s.student_id;

-- 6. Number of enrolled students per course
SELECT c.course_name,
       COUNT(sc.student_id) AS enrolled_count
FROM courses c
LEFT JOIN student_courses sc ON c.course_id = sc.course_id
GROUP BY c.course_id, c.course_name
ORDER BY enrolled_count DESC;
