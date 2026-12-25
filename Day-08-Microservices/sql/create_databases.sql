-- Exercise 3: Separate databases for each microservice
CREATE DATABASE IF NOT EXISTS student_service_db;
CREATE DATABASE IF NOT EXISTS course_service_db;
CREATE DATABASE IF NOT EXISTS marks_service_db;

-- Verification queries
USE student_service_db;
SELECT * FROM students;

USE course_service_db;
SELECT * FROM courses;

USE marks_service_db;
SELECT * FROM marks;
