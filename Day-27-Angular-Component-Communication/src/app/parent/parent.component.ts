import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../models/student.model';
import { StudentCardComponent } from '../student-card/student-card.component';
import { ChildComponent } from '../child/child.component';

interface CommEvent {
  time: string;
  direction: 'INPUT' | 'OUTPUT';
  message: string;
}

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, StudentCardComponent, ChildComponent],
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {
  students: Student[] = [
    {
      studentId: 101,
      studentName: 'Asha Reddy',
      department: 'CSE',
      email: 'asha.reddy@example.com',
      marks: 92,
      endorsements: 3
    },
    {
      studentId: 102,
      studentName: 'Rahul Sharma',
      department: 'ECE',
      email: 'rahul.sharma@example.com',
      marks: 78,
      endorsements: 1
    },
    {
      studentId: 103,
      studentName: 'Kiran Patel',
      department: 'IT',
      email: 'kiran.patel@example.com',
      marks: 86,
      endorsements: 2
    },
    {
      studentId: 104,
      studentName: 'Priya Nair',
      department: 'CSE',
      email: 'priya.nair@example.com',
      marks: 95,
      endorsements: 4
    },
    {
      studentId: 105,
      studentName: 'Vikram Rao',
      department: 'MECH',
      email: 'vikram.rao@example.com',
      marks: 69,
      endorsements: 0
    }
  ];

  selectedStudent: Student | null = this.students[0];
  lastReportedStudent: Student | null = null;

  eventLog: CommEvent[] = [
    {
      time: new Date().toLocaleTimeString(),
      direction: 'INPUT',
      message: 'Parent initialized ChildComponent with Asha Reddy (#101).'
    }
  ];

  get totalEndorsements(): number {
    return this.students.reduce((sum, s) => sum + s.endorsements, 0);
  }

  onCardSelected(student: Student): void {
    this.selectedStudent = student;
    this.logEvent(
      'OUTPUT',
      `StudentCard emitted "${student.studentName}" (#${student.studentId}) -> Parent updated [student] @Input.`
    );
  }

  onChildReportedStudent(student: Student): void {
    this.lastReportedStudent = student;
    this.logEvent(
      'OUTPUT',
      `ChildComponent emitted "${student.studentName}" (${student.department}, ${student.marks} marks) to Parent via EventEmitter.`
    );
  }

  onEndorseStudent(student: Student): void {
    const target = this.students.find((s) => s.studentId === student.studentId);
    if (!target) return;
    target.endorsements += 1;
    this.lastReportedStudent = target;
    this.logEvent(
      'OUTPUT',
      `ChildComponent triggered endorse for "${target.studentName}" (total endorsements: ${target.endorsements}).`
    );
  }

  onClearSelection(): void {
    this.selectedStudent = null;
    this.logEvent('INPUT', 'ChildComponent requested clearSelection -> Parent passed [student]="null".');
  }

  clearLog(): void {
    this.eventLog = [];
  }

  private logEvent(direction: 'INPUT' | 'OUTPUT', message: string): void {
    this.eventLog.unshift({
      time: new Date().toLocaleTimeString(),
      direction,
      message
    });
    if (this.eventLog.length > 10) {
      this.eventLog.pop();
    }
  }
}
