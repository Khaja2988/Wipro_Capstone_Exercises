import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RegisteredStudent } from '../models/student-registration.model';

function noOnlyWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const val = String(control.value ?? '');
  if (val.length > 0 && val.trim().length === 0) {
    return { whitespaceOnly: true };
  }
  return null;
}

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.css']
})
export class ReactiveFormComponent {
  private readonly fb = inject(FormBuilder);

  @Output() studentRegistered = new EventEmitter<Omit<RegisteredStudent, 'id' | 'submittedAt'>>();

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];

  studentForm = this.fb.nonNullable.group({
    studentName: ['', [Validators.required, Validators.minLength(3), noOnlyWhitespaceValidator]],
    department: ['CSE', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    marks: [90, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  get f() {
    return this.studentForm.controls;
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const raw = this.studentForm.getRawValue();
    this.studentRegistered.emit({
      formType: 'Reactive',
      studentName: raw.studentName.trim(),
      department: raw.department,
      email: raw.email.trim(),
      marks: Number(raw.marks)
    });

    this.onReset();
  }

  onReset(): void {
    this.studentForm.reset({
      studentName: '',
      department: 'CSE',
      email: '',
      marks: 90
    });
  }
}
