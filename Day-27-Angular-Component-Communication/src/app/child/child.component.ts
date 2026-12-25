import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() student: Student | null = null;
  @Output() studentSelected = new EventEmitter<Student>();
  @Output() endorse = new EventEmitter<Student>();
  @Output() clearSelection = new EventEmitter<void>();

  sendBackToParent(): void {
    if (this.student) {
      this.studentSelected.emit(this.student);
    }
  }

  onEndorse(): void {
    if (this.student) {
      this.endorse.emit(this.student);
    }
  }

  onClear(): void {
    this.clearSelection.emit();
  }
}
