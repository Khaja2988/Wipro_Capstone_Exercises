import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { Student, StudentPayload } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentDashboardService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/students';

  readonly sourceMode = signal<'mysql' | 'demo'>('mysql');

  private demoData: Student[] = [
    { studentId: 101, studentName: 'Asha Reddy', department: 'CSE', email: 'asha.reddy@example.com', marks: 92 },
    { studentId: 102, studentName: 'Rahul Sharma', department: 'ECE', email: 'rahul.sharma@example.com', marks: 78 },
    { studentId: 103, studentName: 'Kiran Patel', department: 'IT', email: 'kiran.patel@example.com', marks: 86 },
    { studentId: 104, studentName: 'Priya Nair', department: 'CSE', email: 'priya.nair@example.com', marks: 95 },
    { studentId: 105, studentName: 'Vikram Rao', department: 'MECH', email: 'vikram.rao@example.com', marks: 69 },
    { studentId: 106, studentName: 'Sneha Verma', department: 'ECE', email: 'sneha.verma@example.com', marks: 84 }
  ];
  private nextId = 107;

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseUrl).pipe(
      tap(() => this.sourceMode.set('mysql')),
      catchError(() => {
        this.sourceMode.set('demo');
        return of([...this.demoData]);
      })
    );
  }

  addStudent(payload: StudentPayload): Observable<Student> {
    return this.http.post<Student>(this.baseUrl, payload).pipe(
      tap(() => this.sourceMode.set('mysql')),
      catchError(() => {
        this.sourceMode.set('demo');
        const created: Student = { studentId: this.nextId++, ...payload };
        this.demoData = [...this.demoData, created];
        return of(created);
      })
    );
  }

  updateStudent(id: number, payload: StudentPayload): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/${id}`, payload).pipe(
      tap(() => this.sourceMode.set('mysql')),
      catchError(() => {
        this.sourceMode.set('demo');
        const updated: Student = { studentId: id, ...payload };
        this.demoData = this.demoData.map((s) => (s.studentId === id ? updated : s));
        return of(updated);
      })
    );
  }

  deleteStudent(id: number): Observable<boolean> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      map(() => true),
      tap(() => this.sourceMode.set('mysql')),
      catchError(() => {
        this.sourceMode.set('demo');
        this.demoData = this.demoData.filter((s) => s.studentId !== id);
        return of(true);
      })
    );
  }
}
