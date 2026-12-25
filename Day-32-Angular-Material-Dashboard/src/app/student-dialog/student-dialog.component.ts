import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Student, StudentPayload } from '../models/student.model';

@Component({
  selector: 'app-student-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Student #' + data.studentId : 'Add New Student' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline">
          <mat-label>Student Name</mat-label>
          <input matInput formControlName="studentName" placeholder="e.g. Asha Reddy" />
          @if (form.controls.studentName.invalid && form.controls.studentName.touched) {
            <mat-error>Name is required (min 3 chars)</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Department</mat-label>
          <mat-select formControlName="department">
            @for (d of departments; track d) {
              <mat-option [value]="d">{{ d }}</mat-option>
            }
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" placeholder="asha@example.com" />
          @if (form.controls.email.invalid && form.controls.email.touched) {
            <mat-error>Enter a valid email address</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Marks (0–100)</mat-label>
          <input matInput type="number" formControlName="marks" />
          @if (form.controls.marks.invalid && form.controls.marks.touched) {
            <mat-error>Marks must be between 0 and 100</mat-error>
          }
        </mat-form-field>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-flat-button color="primary" (click)="save()">
        {{ data ? 'Update' : 'Create' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form { display: flex; flex-direction: column; gap: 12px; min-width: 320px; padding-top: 8px; }
  `]
})
export class StudentDialogComponent {
  departments = ['CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];
  form;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Student | null
  ) {
    this.form = this.fb.nonNullable.group({
      studentName: [data?.studentName ?? '', [Validators.required, Validators.minLength(3)]],
      department: [data?.department ?? 'CSE', [Validators.required]],
      email: [data?.email ?? '', [Validators.required, Validators.email]],
      marks: [data?.marks ?? 85, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload: StudentPayload = {
      studentName: raw.studentName.trim(),
      department: raw.department,
      email: raw.email.trim(),
      marks: Number(raw.marks)
    };
    this.dialogRef.close(payload);
  }
}
