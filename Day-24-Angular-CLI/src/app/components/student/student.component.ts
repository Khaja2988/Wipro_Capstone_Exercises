import { Component } from '@angular/core';

interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  students: Student[] = [
    { studentId: 1, studentName: 'Asha', department: 'CSE', email: 'asha@example.com', marks: 88 },
    { studentId: 2, studentName: 'Rahul', department: 'ECE', email: 'rahul@example.com', marks: 74 },
    { studentId: 3, studentName: 'Kiran', department: 'CSE', email: 'kiran@example.com', marks: 95 },
    { studentId: 4, studentName: 'Meera', department: 'IT', email: 'meera@example.com', marks: 82 },
    { studentId: 5, studentName: 'Vikram', department: 'MECH', email: 'vikram@example.com', marks: 36 }
  ];

  get averageMarks(): string {
    const sum = this.students.reduce((acc, s) => acc + s.marks, 0);
    return (sum / this.students.length).toFixed(1);
  }
}
