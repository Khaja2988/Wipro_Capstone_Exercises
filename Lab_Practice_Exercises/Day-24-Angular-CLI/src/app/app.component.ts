import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './components/home/home.component';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, HomeComponent, StudentComponent],
  template: `
    <div class="app-shell">
      <app-header [activePage]="activePage" (pageChange)="activePage = $event"></app-header>
      <main class="container">
        @if (activePage === 'home') {
          <app-home></app-home>
        } @else {
          <app-student></app-student>
        }
      </main>
      <app-footer></app-footer>
    </div>
  `
})
export class AppComponent {
  activePage: 'home' | 'student' = 'home';
}
