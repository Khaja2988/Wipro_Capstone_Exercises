import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Exercises 1–6: StudentComponent + all 4 data binding types + Student Profile page
@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  // Exercise 2: Interpolation properties
  studentId = 'WTN-2026-101';
  studentName = 'Asha Rao';
  department = 'CSE';
  email = 'asha.rao@example.com';
  marks = 86;
  bio = 'Full-stack learner building Java Spring Boot microservices and Angular frontends.';

  // Exercise 3: Property Binding targets
  avatarUrl =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%234f46e5'/><text x='60' y='74' font-family='Arial' font-size='46' font-weight='bold' fill='white' text-anchor='middle'>AR</text></svg>";
  profileLocked = false;
  avatarTooltip = 'Student avatar bound via [src] and [title]';

  // Exercise 4: Event Binding state
  endorsements = 12;
  lastEventLog = 'Waiting for user interaction...';

  get grade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 40) return 'C';
    return 'F';
  }

  get passed(): boolean {
    return this.marks >= 40;
  }

  endorseStudent(): void {
    this.endorsements++;
    this.lastEventLog = `(click) fired -> Endorsements incremented to ${this.endorsements}`;
  }

  addBonusMarks(): void {
    this.marks = Math.min(100, Number(this.marks) + 5);
    this.lastEventLog = `(click) fired -> Added +5 bonus marks (now ${this.marks})`;
  }

  toggleLock(): void {
    this.profileLocked = !this.profileLocked;
    this.lastEventLog = `(click) fired -> Profile editing ${this.profileLocked ? 'LOCKED' : 'UNLOCKED'}`;
  }

  resetProfile(): void {
    this.studentName = 'Asha Rao';
    this.department = 'CSE';
    this.email = 'asha.rao@example.com';
    this.marks = 86;
    this.bio = 'Full-stack learner building Java Spring Boot microservices and Angular frontends.';
    this.profileLocked = false;
    this.lastEventLog = '(click) fired -> Profile reset to defaults';
  }
}
