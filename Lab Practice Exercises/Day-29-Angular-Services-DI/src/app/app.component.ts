import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from './services/student.service';
import { LoggerService } from './services/logger.service';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentListComponent } from './student-list/student-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StudentFormComponent, StudentListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // Constructor injection alongside inject() in child components demonstrates both Angular DI patterns
  constructor(
    public readonly studentService: StudentService,
    public readonly loggerService: LoggerService
  ) {}
}
