# Day 29 — Angular Services and Dependency Injection (Angular 19)

Covers **Page 14** of *Wipro TalentNext – Day-wise Lab Practice Exercises*.

## Concepts Implemented
- **`StudentService` (`@Injectable({ providedIn: 'root' })`)**: Singleton CRUD service (`getStudents`, `getStudentById`, `addStudent`, `updateStudent`, `deleteStudent`) backed by Angular Signals.
- **Service-to-Service DI**: `LoggerService` is injected into `StudentService` via `inject(LoggerService)` to record every CRUD operation.
- **Shared State Across Components**: `AppComponent` (constructor DI), `StudentFormComponent` (`inject()`), and `StudentListComponent` (`inject()`) all share the exact same `StudentService` instance without passing `@Input` / `@Output` props between siblings.

## DI Architecture
```mermaid
flowchart TD
  Root[Root Injector] --> Logger[LoggerService]
  Root --> StudentSvc[StudentService]
  Logger -->|"inject(LoggerService)"| StudentSvc
  StudentSvc -->|"constructor DI"| App[AppComponent Stats & Logs]
  StudentSvc -->|"inject(StudentService)"| Form[StudentFormComponent]
  StudentSvc -->|"inject(StudentService)"| List[StudentListComponent]
```

## Run Locally
```powershell
npm install
npm start
```
Open **http://localhost:4205/**.

## Build
```powershell
npm run build
```

## Screenshots
Save captured screenshots in `screenshots/` and link 3–4 representative images here.
