import { Component, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent {
  readonly studentService = inject(StudentService);

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];
  studentName = '';
  department = 'CSE';
  email = '';
  marks = 80;
  errorMsg = '';

  constructor() {
    effect(() => {
      const editing = this.studentService.editingStudent();
      if (editing) {
        this.studentName = editing.studentName;
        this.department = editing.department;
        this.email = editing.email;
        this.marks = editing.marks;
        this.errorMsg = '';
      }
    });
  }

  get isEditMode(): boolean {
    return this.studentService.editingStudent() !== null;
  }

  onSubmit(): void {
    if (!this.studentName.trim() || !this.email.trim()) {
      this.errorMsg = 'Student name and email are required.';
      return;
    }
    if (this.marks < 0 || this.marks > 100) {
      this.errorMsg = 'Marks must be between 0 and 100.';
      return;
    }

    this.errorMsg = '';
    const editing = this.studentService.editingStudent();
    const payload = {
      studentName: this.studentName,
      department: this.department,
      email: this.email,
      marks: this.marks
    };

    if (editing) {
      this.studentService.updateStudent(editing.studentId, payload);
    } else {
      this.studentService.addStudent(payload);
    }
    this.resetForm();
  }

  onCancelEdit(): void {
    this.studentService.cancelEdit();
    this.resetForm();
  }

  private resetForm(): void {
    this.studentName = '';
    this.department = 'CSE';
    this.email = '';
    this.marks = 80;
    this.errorMsg = '';
  }
}
