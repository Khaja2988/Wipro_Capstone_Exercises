import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="card">
      <div class="head">
        <div>
          <span class="tag">/add-student</span>
          <h2>Add Student (POST /api/students)</h2>
        </div>
        <a routerLink="/students" class="btn btn-ghost">&larr; Back to Students</a>
      </div>

      @if (errorMsg()) {
        <div class="error" role="alert">{{ errorMsg() }}</div>
      }

      <form class="form-grid" (ngSubmit)="onSubmit()">
        <label>
          Student Name
          <input type="text" name="studentName" [(ngModel)]="studentName" placeholder="e.g. Sneha Verma" required />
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
          <input type="email" name="email" [(ngModel)]="email" placeholder="sneha@example.com" required />
        </label>
        <label>
          Marks (0–100)
          <input type="number" name="marks" min="0" max="100" [(ngModel)]="marks" required />
        </label>
        <div class="actions">
          <button type="submit" class="btn btn-primary" [disabled]="submitting()">
            {{ submitting() ? 'Saving to MySQL...' : 'Create Student' }}
          </button>
          <a routerLink="/students" class="btn btn-ghost">Cancel</a>
        </div>
      </form>
    </section>
  `,
  styles: [`
    .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
    .tag { display: inline-block; background: #ccfbf1; color: #0f766e; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px; margin-bottom: 4px; }
    .error { background: #fef2f2; border: 1px solid #fca5a5; color: #b91c1c; padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; font-size: 13.5px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
    label { display: flex; flex-direction: column; gap: 5px; font-size: 12.5px; font-weight: 600; color: #334155; }
    input, select { padding: 8px 10px; border: 1.5px solid #cbd5e1; border-radius: 8px; font-size: 13.5px; }
    .actions { grid-column: 1 / -1; display: flex; gap: 10px; margin-top: 4px; }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
  `]
})
export class AddStudentComponent {
  private readonly api = inject(StudentApiService);
  private readonly router = inject(Router);

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];
  studentName = '';
  department = 'CSE';
  email = '';
  marks = 85;
  readonly submitting = signal(false);
  readonly errorMsg = signal('');

  onSubmit(): void {
    if (!this.studentName.trim() || !this.email.trim()) {
      this.errorMsg.set('Student name and email are required.');
      return;
    }
    if (this.marks < 0 || this.marks > 100) {
      this.errorMsg.set('Marks must be between 0 and 100.');
      return;
    }
    this.submitting.set(true);
    this.errorMsg.set('');
    this.api
      .createStudent({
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
}
