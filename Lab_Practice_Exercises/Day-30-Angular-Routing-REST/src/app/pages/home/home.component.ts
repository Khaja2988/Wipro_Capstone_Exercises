import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="stack">
      <section class="card hero">
        <span class="tag">/home</span>
        <h2>Angular Router + Spring Boot REST Integration</h2>
        <p>
          Navigate across <code>/home</code>, <code>/students</code>, <code>/students/:id</code>, and
          <code>/add-student</code> using Angular's <code>Router</code> and <code>HttpClient</code>.
          Requests proxy <code>/api/students</code> to <code>http://localhost:8091/students</code>
          (Day-02 Spring Data JPA + MySQL <code>studentdb</code>) with full loading and error handling.
        </p>
        <div class="actions">
          <a routerLink="/students" class="btn btn-primary">View All Students</a>
          <a routerLink="/add-student" class="btn btn-secondary">+ Add New Student</a>
        </div>
      </section>

      <section class="grid">
        <article class="card route-card">
          <h3>GET /students</h3>
          <p>Fetches student records from MySQL via <code>HttpClient.get()</code>.</p>
          @if (loading()) {
            <span class="count loading-text">Loading MySQL records...</span>
          } @else if (errorMsg()) {
            <div class="err-inline">
              <span>{{ errorMsg() }}</span>
              <button type="button" class="retry-link" (click)="loadCount()">Retry</button>
            </div>
          } @else {
            <span class="count">MySQL Records: {{ studentCount() }}</span>
          }
        </article>
        <article class="card route-card">
          <h3>GET / PUT /students/:id</h3>
          <p>Reads dynamic route param <code>:id</code> via <code>ActivatedRoute</code> and updates via <code>HttpClient.put()</code>.</p>
        </article>
        <article class="card route-card">
          <h3>POST /students</h3>
          <p>Submits new student payload via <code>HttpClient.post()</code> from <code>/add-student</code> and redirects.</p>
        </article>
      </section>
    </div>
  `,
  styles: [`
    .stack { display: flex; flex-direction: column; gap: 18px; }
    .tag { display: inline-block; background: #ccfbf1; color: #0f766e; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px; margin-bottom: 6px; }
    .hero h2 { font-size: 20px; margin-bottom: 8px; }
    .hero p { color: #475569; font-size: 14px; margin-bottom: 14px; }
    code { background: #e2e8f0; padding: 1px 5px; border-radius: 4px; font-size: 12.5px; }
    .actions { display: flex; gap: 10px; flex-wrap: wrap; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
    .route-card h3 { font-size: 15px; color: #0f766e; margin-bottom: 6px; }
    .route-card p { font-size: 13px; color: #475569; }
    .count { display: inline-block; margin-top: 10px; font-size: 12.5px; font-weight: 700; color: #0369a1; }
    .loading-text { color: #64748b; }
    .err-inline { margin-top: 10px; display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: #b91c1c; flex-wrap: wrap; }
    .retry-link { background: #fee2e2; color: #b91c1c; border: none; border-radius: 6px; padding: 3px 9px; font-size: 12px; font-weight: 600; cursor: pointer; }
  `]
})
export class HomeComponent implements OnInit {
  private readonly api = inject(StudentApiService);
  readonly studentCount = signal(0);
  readonly loading = signal(true);
  readonly errorMsg = signal('');

  ngOnInit(): void {
    this.loadCount();
  }

  loadCount(): void {
    this.loading.set(true);
    this.errorMsg.set('');
    this.api.getAllStudents().subscribe({
      next: (list) => {
        this.studentCount.set(list.length);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errorMsg.set(err.message);
        this.loading.set(false);
      }
    });
  }
}
