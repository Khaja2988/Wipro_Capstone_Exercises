import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import { Student, StudentPayload } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/students';

  readonly backendMode = signal<'live' | 'error'>('live');
  readonly lastStatusMessage = signal('Connected to MySQL via Spring Boot (:8091)');

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseUrl).pipe(
      tap((list) => {
        this.backendMode.set('live');
        this.lastStatusMessage.set(`GET /api/students succeeded — ${list.length} record(s) from MySQL (:8091)`);
      }),
      catchError((err: HttpErrorResponse) => this.handleError('Failed to load students', err))
    );
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        this.backendMode.set('live');
        this.lastStatusMessage.set(`GET /api/students/${id} succeeded (MySQL :8091)`);
      }),
      catchError((err: HttpErrorResponse) => this.handleError(`Failed to load student #${id}`, err))
    );
  }

  createStudent(payload: StudentPayload): Observable<Student> {
    return this.http.post<Student>(this.baseUrl, payload).pipe(
      tap((created) => {
        this.backendMode.set('live');
        this.lastStatusMessage.set(`POST /api/students created #${created.studentId} in MySQL`);
      }),
      catchError((err: HttpErrorResponse) => this.handleError('Failed to create student', err))
    );
  }

  updateStudent(id: number, payload: StudentPayload): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/${id}`, payload).pipe(
      tap(() => {
        this.backendMode.set('live');
        this.lastStatusMessage.set(`PUT /api/students/${id} updated in MySQL`);
      }),
      catchError((err: HttpErrorResponse) => this.handleError(`Failed to update student #${id}`, err))
    );
  }

  deleteStudent(id: number): Observable<boolean> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      map(() => true),
      tap(() => {
        this.backendMode.set('live');
        this.lastStatusMessage.set(`DELETE /api/students/${id} removed from MySQL`);
      }),
      catchError((err: HttpErrorResponse) => this.handleError(`Failed to delete student #${id}`, err))
    );
  }

  private handleError(context: string, err: HttpErrorResponse): Observable<never> {
    let reason = 'Unexpected server error.';
    if (err.status === 0) {
      reason = 'Cannot reach backend API (http://localhost:8091). Make sure Spring Boot & MySQL are running.';
    } else if (err.status === 404) {
      reason = 'Record not found (404).';
    } else if (err.status === 400 || err.status === 409) {
      reason = err.error?.message || 'Validation or duplicate email conflict.';
    } else if (err.error?.message) {
      reason = err.error.message;
    } else if (err.statusText) {
      reason = `${err.status} ${err.statusText}`;
    }

    const fullMessage = `${context}: ${reason}`;
    this.backendMode.set('error');
    this.lastStatusMessage.set(fullMessage);
    return throwError(() => new Error(fullMessage));
  }
}
