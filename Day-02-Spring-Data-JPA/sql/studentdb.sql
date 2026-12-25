-- Exercise 1: Create the studentdb database
CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

-- Note: Hibernate (spring.jpa.hibernate.ddl-auto=update) automatically creates
-- the `students` table when the Spring Boot application starts.

-- Exercise 3: Verify the records in MySQL
SHOW TABLES;
DESCRIBE students;
SELECT * FROM students;

-- Custom finder equivalents (Exercise 2)
SELECT * FROM students WHERE department = 'CSE';
SELECT * FROM students WHERE student_name = 'Asha';
SELECT * FROM students WHERE marks > 80;
