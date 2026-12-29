import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentApiService } from '../../services/student-api.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="card">
      <div class="head">
        <div>
          <span class="tag">/students/{{ studentId() }}</span>
          <h2>Student Details &amp; Update</h2>
        </div>
        <a routerLink="/students" class="btn btn-ghost">&larr; Back to Students</a>
      </div>

      @if (errorMsg()) {
        <div class="error-banner" role="alert">
          <span>{{ errorMsg() }}</span>
          <button type="button" class="btn-retry" (click)="fetchStudent(studentId())">Retry</button>
        </div>
      }

      @if (loading()) {
        <div class="loading-box">
          <span class="spinner"></span>
          <span>Loading student #{{ studentId() }} from MySQL...</span>
        </div>
      } @else if (student()) {
        <form class="form-grid" (ngSubmit)="onUpdate()">
          <label>
            Student Name
            <input type="text" name="studentName" [(ngModel)]="studentName" required />
          </label>
          <label>
            Department
            <select name="department" [(ngModel)]="department">
              @for (d of departments; track d) {
                <option [value]="d">{{ d }}</option>
              }
            </select>
          </label>
          <label>
            Email
            <input type="email" name="email" [(ngModel)]="email" required />
          </label>
          <label>
            Marks
            <input type="number" name="marks" min="0" max="100" [(ngModel)]="marks" required />
          </label>
          <div class="actions">
            <button type="submit" class="btn btn-primary" [disabled]="submitting()">
              {{ submitting() ? 'Updating...' : 'Update via PUT /students/' + studentId() }}
            </button>
            <button type="button" class="btn btn-danger" [disabled]="submitting()" (click)="onDelete()">
              Delete
            </button>
          </div>
        </form>
      }
    </section>
  `,
  styles: [`
    .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
    .tag { display: inline-block; background: #ede9fe; color: #6d28d9; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px; margin-bottom: 4px; }
    .error-banner { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: #fef2f2; border: 1px solid #fca5a5; color: #b91c1c; padding: 10px 14px; border-radius: 8px; font-size: 13.5px; margin-bottom: 14px; }
    .btn-retry { background: #dc2626; color: #ffffff; border: none; border-radius: 6px; padding: 5px 12px; font-size: 12.5px; font-weight: 600; cursor: pointer; flex-shrink: 0; }
    .loading-box { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 28px; color: #0369a1; font-weight: 600; font-size: 14px; }
    .spinner { width: 18px; height: 18px; border: 2.5px solid #bae6fd; border-top-color: #0369a1; border-radius: 50%; animation: spin 0.7s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
    label { display: flex; flex-direction: column; gap: 5px; font-size: 12.5px; font-weight: 600; color: #334155; }
    input, select { padding: 8px 10px; border: 1.5px solid #cbd5e1; border-radius: 8px; font-size: 13.5px; }
    .actions { grid-column: 1 / -1; display: flex; gap: 10px; flex-wrap: wrap; margin-top: 4px; }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
  `]
})
export class StudentDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(StudentApiService);

  readonly studentId = signal(0);
  readonly student = signal<Student | null>(null);
  readonly loading = signal(true);
  readonly submitting = signal(false);
  readonly errorMsg = signal('');

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];
  studentName = '';
  department = 'CSE';
  email = '';
  marks = 0;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      this.studentId.set(id);
      this.fetchStudent(id);
    });
  }

  fetchStudent(id: number): void {
    this.loading.set(true);
    this.errorMsg.set('');
    this.api.getStudentById(id).subscribe({
      next: (found) => {
        this.student.set(found);
        this.studentName = found.studentName;
        this.department = found.department;
        this.email = found.email;
        this.marks = found.marks;
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.student.set(null);
        this.errorMsg.set(err.message);
        this.loading.set(false);
      }
    });
  }

  onUpdate(): void {
    this.submitting.set(true);
    this.errorMsg.set('');
    this.api
      .updateStudent(this.studentId(), {
        studentName: this.studentName.trim(),
        department: this.department,
        email: this.email.trim(),
        marks: Number(this.marks)
      })
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/students']);
        },
        error: (err: Error) => {
          this.submitting.set(false);
          this.errorMsg.set(err.message);
        }
      });
  }

  onDelete(): void {
    this.submitting.set(true);
    this.errorMsg.set('');
    this.api.deleteStudent(this.studentId()).subscribe({
      next: () => {
        this.submitting.set(false);
        this.router.navigate(['/students']);
      },
      error: (err: Error) => {
        this.submitting.set(false);
        this.errorMsg.set(err.message);
      }
    });
  }
}
