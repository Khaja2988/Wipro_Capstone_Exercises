// Exercise 6: Create an array of Student objects and display the details
import { Student } from './student';

console.log('\n=== Exercise 6: Array of Student Objects ===');

const students: Student[] = [
  new Student(1, 'Asha', 'CSE', 'asha@example.com', 88),
  new Student(2, 'Rahul', 'ECE', 'rahul@example.com', 74),
  new Student(3, 'Kiran', 'CSE', 'kiran@example.com', 95),
  new Student(4, 'Meera', 'IT', 'meera@example.com', 82),
  new Student(5, 'Vikram', 'MECH', 'vikram@example.com', 68)
];

console.log(`Total Students: ${students.length}\n`);
students.forEach((student) => student.displayDetails());

const averageMarks =
  students.reduce((sum, s) => sum + s.marks, 0) / students.length;
const topScorer = students.reduce((top, s) => (s.marks > top.marks ? s : top), students[0]);

console.log(`\nClass Average: ${averageMarks.toFixed(2)}`);
console.log(`Top Scorer: ${topScorer.studentName} (${topScorer.marks} marks)`);
