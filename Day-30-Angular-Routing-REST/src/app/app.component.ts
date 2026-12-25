import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StudentApiService } from './services/student-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <div class="container nav-inner">
        <div>
          <h1>Day 30 — Angular Routing &amp; REST API</h1>
          <p>Routes: <code>/home</code>, <code>/students</code>, <code>/students/:id</code>, <code>/add-student</code></p>
        </div>
        <nav class="links">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/students" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Students</a>
          <a routerLink="/add-student" routerLinkActive="active">Add Student</a>
        </nav>
      </div>
    </header>

    <div class="container">
      <div class="status-bar" [class.error-bar]="api.backendMode() === 'error'">
        <span class="dot"></span>
        <span>{{ api.lastStatusMessage() }}</span>
      </div>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .navbar { background: linear-gradient(120deg, #0f766e, #0369a1); color: #ffffff; padding: 16px 0; }
    .nav-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; padding-top: 0; padding-bottom: 0; }
    h1 { font-size: 20px; }
    p { font-size: 13px; color: #ccfbf1; margin-top: 2px; }
    code { background: rgba(255,255,255,0.2); padding: 1px 5px; border-radius: 4px; }
    .links { display: flex; gap: 8px; flex-wrap: wrap; }
    .links a { color: #e2e8f0; text-decoration: none; padding: 7px 14px; border-radius: 8px; font-size: 13.5px; font-weight: 600; background: rgba(255,255,255,0.12); }
    .links a.active { background: #ffffff; color: #0f766e; }
    .status-bar { display: flex; align-items: center; gap: 8px; background: #ecfdf5; border: 1px solid #6ee7b7; color: #065f46; padding: 9px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; margin-bottom: 18px; }
    .status-bar.error-bar { background: #fef2f2; border-color: #fca5a5; color: #b91c1c; }
    .dot { width: 9px; height: 9px; border-radius: 50%; background: #10b981; flex-shrink: 0; }
    .status-bar.error-bar .dot { background: #ef4444; }
  `]
})
export class AppComponent {
  readonly api = inject(StudentApiService);
}
