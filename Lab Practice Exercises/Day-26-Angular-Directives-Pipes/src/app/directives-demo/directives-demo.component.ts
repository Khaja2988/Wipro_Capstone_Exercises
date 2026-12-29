import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  studentId: number;
  studentName: string;
  department: 'CSE' | 'ECE' | 'IT' | 'MECH';
  email: string;
  marks: number;
  tuitionFee: number;
  enrolledDate: Date;
  cgpa: number;
}

@Component({
  selector: 'app-directives-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './directives-demo.component.html',
  styleUrl: './directives-demo.component.css'
})
export class DirectivesDemoComponent {
  selectedDepartment = 'ALL';
  syntaxMode: 'modern' | 'traditional' = 'modern';
  searchText = '';

  departments = ['ALL', 'CSE', 'ECE', 'IT', 'MECH'];

  students: Student[] = [
    {
      studentId: 1,
      studentName: 'Asha Rao',
      department: 'CSE',
      email: 'asha.rao@example.com',
      marks: 92,
      tuitionFee: 75000,
      enrolledDate: new Date(2026, 6, 15),
      cgpa: 9.24
    },
    {
      studentId: 2,
      studentName: 'Rahul Verma',
      department: 'ECE',
      email: 'rahul.verma@example.com',
      marks: 74,
      tuitionFee: 72000,
      enrolledDate: new Date(2026, 6, 18),
      cgpa: 7.45
    },
    {
      studentId: 3,
      studentName: 'Kiran Reddy',
      department: 'CSE',
      email: 'kiran.reddy@example.com',
      marks: 86,
      tuitionFee: 75000,
      enrolledDate: new Date(2026, 6, 20),
      cgpa: 8.62
    },
    {
      studentId: 4,
      studentName: 'Meera Nair',
      department: 'IT',
      email: 'meera.nair@example.com',
      marks: 61,
      tuitionFee: 70000,
      enrolledDate: new Date(2026, 7, 1),
      cgpa: 6.18
    },
    {
      studentId: 5,
      studentName: 'Vikram Singh',
      department: 'MECH',
      email: 'vikram.singh@example.com',
      marks: 36,
      tuitionFee: 68000,
      enrolledDate: new Date(2026, 7, 5),
      cgpa: 4.85
    }
  ];

  // Exercise 5: Filtered student list by department and search keyword
  get filteredStudents(): Student[] {
    const q = this.searchText.trim().toLowerCase();
    return this.students.filter((s) => {
      const deptOk = this.selectedDepartment === 'ALL' || s.department === this.selectedDepartment;
      const searchOk =
        !q ||
        s.studentName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q);
      return deptOk && searchOk;
    });
  }

  getGradeBand(marks: number): 'EXCELLENT' | 'GOOD' | 'PASS' | 'FAIL' {
    if (marks >= 85) return 'EXCELLENT';
    if (marks >= 70) return 'GOOD';
    if (marks >= 40) return 'PASS';
    return 'FAIL';
  }

  getBarColor(marks: number): string {
    if (marks >= 85) return '#059669';
    if (marks >= 70) return '#2563eb';
    if (marks >= 40) return '#d97706';
    return '#dc2626';
  }
}
