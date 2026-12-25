import { AfterViewInit, Component, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Student } from './models/student.model';
import { StudentDashboardService } from './services/student-dashboard.service';
import { StudentDialogComponent } from './student-dialog/student-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly service = inject(StudentDashboardService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['studentId', 'studentName', 'department', 'email', 'marks', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);

  readonly students = signal<Student[]>([]);
  readonly activeView = signal<'dashboard' | 'students'>('dashboard');
  readonly sourceMode = this.service.sourceMode;

  readonly totalStudents = computed(() => this.students().length);
  readonly averageMarks = computed(() => {
    const list = this.students();
    if (list.length === 0) return 0;
    return Math.round((list.reduce((sum, s) => sum + s.marks, 0) / list.length) * 10) / 10;
  });
  readonly topStudent = computed(() => {
    const list = this.students();
    if (list.length === 0) return null;
    return list.reduce((best, s) => (s.marks > best.marks ? s : best), list[0]);
  });

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadStudents(): void {
    this.service.getStudents().subscribe((list) => {
      this.students.set(list);
      this.dataSource.data = list;
    });
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openStudentDialog(student: Student | null = null): void {
    const ref = this.dialog.open(StudentDialogComponent, {
      width: '420px',
      data: student
    });

    ref.afterClosed().subscribe((payload) => {
      if (!payload) return;
      if (student) {
        this.service.updateStudent(student.studentId, payload).subscribe(() => {
          this.loadStudents();
          this.snackBar.open(`Updated ${payload.studentName}`, 'OK', { duration: 2500 });
        });
      } else {
        this.service.addStudent(payload).subscribe(() => {
          this.loadStudents();
          this.snackBar.open(`Added ${payload.studentName}`, 'OK', { duration: 2500 });
        });
      }
    });
  }

  deleteStudent(student: Student): void {
    this.service.deleteStudent(student.studentId).subscribe(() => {
      this.loadStudents();
      this.snackBar.open(`Deleted ${student.studentName}`, 'OK', { duration: 2500 });
    });
  }
}
