import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentApiService } from '../../services/student-api.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="card">
      <div class="top-row">
        <div>
          <span class="tag">/students</span>
          <h2>Students Directory ({{ filtered().length }})</h2>
        </div>
        <div class="toolbar">
          <input
            type="search"
            class="search"
            [ngModel]="query()"
            (ngModelChange)="query.set($event)"
            placeholder="Filter by name or dept..."
          />
          <button type="button" class="btn btn-ghost" [disabled]="loading()" (click)="loadStudents()">
            {{ loading() ? 'Loading...' : 'Refresh' }}
          </button>
          <a routerLink="/add-student" class="btn btn-primary">+ Add Student</a>
        </div>
      </div>

      @if (errorMsg()) {
        <div class="error-banner" role="alert">
          <span>{{ errorMsg() }}</span>
          <button type="button" class="btn-retry" (click)="loadStudents()">Retry</button>
        </div>
      }

      @if (loading()) {
        <div class="loading-box">
          <span class="spinner"></span>
          <span>Fetching student records from MySQL...</span>
        </div>
      } @else if (!errorMsg() && filtered().length === 0) {
        <p class="muted">No students found in MySQL.</p>
      } @else if (filtered().length > 0) {
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (s of filtered(); track s.studentId) {
                <tr>
                  <td>#{{ s.studentId }}</td>
                  <td><strong>{{ s.studentName }}</strong></td>
                  <td><span class="dept">{{ s.department }}</span></td>
                  <td>{{ s.email }}</td>
                  <td>{{ s.marks }}/100</td>
                  <td class="actions">
                    <a [routerLink]="['/students', s.studentId]" class="btn-sm btn-view">Details / Edit</a>
                    <button
                      type="button"
                      class="btn-sm btn-del"
                      [disabled]="deletingId() === s.studentId"
                      (click)="onDelete(s.studentId)"
                    >
                      {{ deletingId() === s.studentId ? 'Deleting...' : 'Delete' }}
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
  styles: [`
    .top-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px; }
    .tag { display: inline-block; background: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px; margin-bottom: 4px; }
    .toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .search { padding: 8px 10px; border: 1.5px solid #cbd5e1; border-radius: 8px; font-size: 13px; min-width: 200px; }
    .error-banner { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: #fef2f2; border: 1px solid #fca5a5; color: #b91c1c; padding: 10px 14px; border-radius: 8px; font-size: 13.5px; margin-bottom: 14px; }
    .btn-retry { background: #dc2626; color: #ffffff; border: none; border-radius: 6px; padding: 5px 12px; font-size: 12.5px; font-weight: 600; cursor: pointer; flex-shrink: 0; }
    .loading-box { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 28px; color: #0369a1; font-weight: 600; font-size: 14px; }
    .spinner { width: 18px; height: 18px; border: 2.5px solid #bae6fd; border-top-color: #0369a1; border-radius: 50%; animation: spin 0.7s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
    th { font-size: 11.5px; text-transform: uppercase; color: #64748b; background: #f8fafc; }
    .dept { background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 600; }
    .actions { display: flex; gap: 6px; }
    .btn-sm { border: none; border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 600; cursor: pointer; text-decoration: none; }
    .btn-sm:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-view { background: #e0f2fe; color: #0369a1; }
    .btn-del { background: #fee2e2; color: #b91c1c; }
    .muted { padding: 20px; text-align: center; color: #64748b; }
  `]
})
export class StudentsComponent implements OnInit {
  private readonly api = inject(StudentApiService);

  readonly students = signal<Student[]>([]);
  readonly loading = signal(true);
  readonly deletingId = signal<number | null>(null);
  readonly errorMsg = signal('');
  readonly query = signal('');

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.students();
    if (!q) return list;
    return list.filter(
      (s) =>
        s.studentName.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
    );
  });

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading.set(true);
    this.errorMsg.set('');
    this.api.getAllStudents().subscribe({
      next: (list) => {
        this.students.set(list);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMsg.set(err.message);
        this.loading.set(false);
      }
    });
  }

  onDelete(id: number): void {
    this.deletingId.set(id);
    this.errorMsg.set('');
    this.api.deleteStudent(id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.loadStudents();
      },
      error: (err: Error) => {
        this.deletingId.set(null);
        this.errorMsg.set(err.message);
      }
    });
  }
}
