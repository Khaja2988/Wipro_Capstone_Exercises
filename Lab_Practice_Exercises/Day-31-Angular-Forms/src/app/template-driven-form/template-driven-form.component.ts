import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RegisteredStudent } from '../models/student-registration.model';

@Component({
  selector: 'app-template-driven-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './template-driven-form.component.html',
  styleUrls: ['./template-driven-form.component.css']
})
export class TemplateDrivenFormComponent {
  @Output() studentRegistered = new EventEmitter<Omit<RegisteredStudent, 'id' | 'submittedAt'>>();

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];
  model = {
    studentName: '',
    department: 'CSE',
    email: '',
    marks: 85
  };

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.studentRegistered.emit({
      formType: 'Template-Driven',
      studentName: this.model.studentName.trim(),
      department: this.model.department,
      email: this.model.email.trim(),
      marks: Number(this.model.marks)
    });

    form.resetForm({
      studentName: '',
      department: 'CSE',
      email: '',
      marks: 85
    });
  }
}
