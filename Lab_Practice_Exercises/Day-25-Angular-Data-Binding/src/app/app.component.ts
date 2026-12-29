import { Component } from '@angular/core';
import { StudentComponent } from './student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <header class="header">
      <h1>Day 25 &mdash; Angular Components &amp; Data Binding</h1>
      <p>Interpolation &middot; Property Binding &middot; Event Binding &middot; Two-Way Binding (ngModel) &middot; Student Profile</p>
    </header>
    <main class="container">
      <app-student></app-student>
    </main>
  `
})
export class AppComponent {}
