import { Injectable, computed, inject, signal } from '@angular/core';
import { Student, StudentInput } from '../models/student.model';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly logger = inject(LoggerService);
  private nextId = 106;

  private readonly _students = signal<Student[]>([
    { studentId: 101, studentName: 'Asha Reddy', department: 'CSE', email: 'asha.reddy@example.com', marks: 92 },
    { studentId: 102, studentName: 'Rahul Sharma', department: 'ECE', email: 'rahul.sharma@example.com', marks: 78 },
    { studentId: 103, studentName: 'Kiran Patel', department: 'IT', email: 'kiran.patel@example.com', marks: 86 },
    { studentId: 104, studentName: 'Priya Nair', department: 'CSE', email: 'priya.nair@example.com', marks: 95 },
    { studentId: 105, studentName: 'Vikram Rao', department: 'MECH', email: 'vikram.rao@example.com', marks: 69 }
  ]);

  private readonly _editingStudent = signal<Student | null>(null);

  readonly students = this._students.asReadonly();
  readonly editingStudent = this._editingStudent.asReadonly();

  readonly totalCount = computed(() => this._students().length);
  readonly averageMarks = computed(() => {
    const list = this._students();
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, s) => acc + s.marks, 0);
    return Math.round((sum / list.length) * 10) / 10;
  });
  readonly topScorer = computed(() => {
    const list = this._students();
    if (list.length === 0) return null;
    return list.reduce((best, s) => (s.marks > best.marks ? s : best), list[0]);
  });

  getStudents(): Student[] {
    return this._students();
  }

  getStudentById(id: number): Student | undefined {
    return this._students().find((s) => s.studentId === id);
  }

  addStudent(payload: StudentInput): Student {
    const created: Student = {
      studentId: this.nextId++,
      studentName: payload.studentName.trim(),
      department: payload.department,
      email: payload.email.trim(),
      marks: Number(payload.marks)
    };
    this._students.update((list) => [...list, created]);
    this.logger.log('CREATE', `Added #${created.studentId} ${created.studentName} (${created.department}, ${created.marks} marks).`);
    return created;
  }

  updateStudent(id: number, payload: StudentInput): void {
    this._students.update((list) =>
      list.map((s) =>
        s.studentId === id
          ? {
              ...s,
              studentName: payload.studentName.trim(),
              department: payload.department,
              email: payload.email.trim(),
              marks: Number(payload.marks)
            }
          : s
      )
    );
    this._editingStudent.set(null);
    this.logger.log('UPDATE', `Updated #${id} ${payload.studentName.trim()} (${payload.department}, ${payload.marks} marks).`);
  }

  deleteStudent(id: number): void {
    const target = this.getStudentById(id);
    this._students.update((list) => list.filter((s) => s.studentId !== id));
    if (this._editingStudent()?.studentId === id) {
      this._editingStudent.set(null);
    }
    this.logger.log('DELETE', `Deleted #${id}${target ? ' (' + target.studentName + ')' : ''}.`);
  }

  startEdit(student: Student): void {
    this._editingStudent.set({ ...student });
    this.logger.log('READ', `Loaded #${student.studentId} (${student.studentName}) into form for editing.`);
  }

  cancelEdit(): void {
    this._editingStudent.set(null);
  }
}
