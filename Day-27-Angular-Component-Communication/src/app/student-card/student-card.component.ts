import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.css']
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;
  @Output() cardSelected = new EventEmitter<Student>();

  get grade(): string {
    if (this.student.marks >= 90) return 'A+';
    if (this.student.marks >= 80) return 'A';
    if (this.student.marks >= 70) return 'B';
    if (this.student.marks >= 60) return 'C';
    return 'D';
  }

  onSelect(): void {
    this.cardSelected.emit(this.student);
  }
}
