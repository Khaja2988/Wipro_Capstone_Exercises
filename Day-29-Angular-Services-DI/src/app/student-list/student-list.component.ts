import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {
  readonly studentService = inject(StudentService);
  readonly searchTerm = signal('');

  readonly filteredStudents = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    const list = this.studentService.students();
    if (!q) return list;
    return list.filter(
      (s) =>
        s.studentName.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
    );
  });

  onEdit(student: Student): void {
    this.studentService.startEdit(student);
  }

  onDelete(id: number): void {
    this.studentService.deleteStudent(id);
  }
}
