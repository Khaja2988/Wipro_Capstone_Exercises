import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TemplateDrivenFormComponent } from './template-driven-form/template-driven-form.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { RegisteredStudent } from './models/student-registration.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TemplateDrivenFormComponent, ReactiveFormComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private nextId = 1;
  readonly submissions = signal<RegisteredStudent[]>([]);

  onStudentRegistered(payload: Omit<RegisteredStudent, 'id' | 'submittedAt'>): void {
    const record: RegisteredStudent = {
      id: this.nextId++,
      ...payload,
      submittedAt: new Date().toLocaleTimeString()
    };
    this.submissions.update((list) => [record, ...list]);
  }

  clearSubmissions(): void {
    this.submissions.set([]);
  }
}
