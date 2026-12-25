# Day 27 — Nested Components and Component Communication (Angular 19)

Covers **Page 13** of *Wipro TalentNext – Day-wise Lab Practice Exercises*.

## Exercises Implemented
| Exercise | Requirement | Implementation |
|---|---|---|
| Ex 1 | Create `ParentComponent` and `ChildComponent` | `src/app/parent/`, `src/app/child/` |
| Ex 2 | Pass student info from parent to child using `@Input` | `<app-child [student]="selectedStudent">` |
| Ex 3 | Send selected student info from child to parent using `@Output` and `EventEmitter` | `(studentSelected)`, `(endorse)`, `(clearSelection)` |
| Ex 4 | Create a reusable `StudentCard` component | `src/app/student-card/` (`@Input() student`, `@Input() isSelected`, `@Output() cardSelected`) |
| Ex 5 | Display multiple student cards using parent component | `@for` renders 5 `<app-student-card>` cards inside `ParentComponent` |

## Component Hierarchy
```mermaid
flowchart TD
  App[AppComponent] --> Parent[ParentComponent]
  Parent -->|"@Input() student, isSelected"| Card["StudentCardComponent (x5)"]
  Card -->|"@Output() cardSelected"| Parent
  Parent -->|"@Input() student"| Child[ChildComponent]
  Child -->|"@Output() studentSelected, endorse, clearSelection"| Parent
```

## Run Locally
```powershell
npm install
npm start
```
Open **http://localhost:4203/**.

## Build
```powershell
npm run build
```

## Screenshots (4 of 10)

![Day-27-Angular-Component-Communication Screenshot 1](screenshots/Screenshot%202026-12-25%20083047.png)

![Day-27-Angular-Component-Communication Screenshot 2](screenshots/Screenshot%202026-12-25%20083054.png)

![Day-27-Angular-Component-Communication Screenshot 3](screenshots/Screenshot%202026-12-25%20083057.png)

![Day-27-Angular-Component-Communication Screenshot 4](screenshots/Screenshot%202026-12-25%20083101.png)