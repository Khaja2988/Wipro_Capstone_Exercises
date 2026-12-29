# Day 30 — Angular Routing and REST API Integration (Angular 19)

Covers **Pages 14–15** of *Wipro TalentNext – Day-wise Lab Practice Exercises*.

## Routes Implemented
- `/home` → `HomeComponent`
- `/students` → `StudentsComponent` (`GET /api/students`, `DELETE /api/students/:id`)
- `/students/:id` → `StudentDetailComponent` (`ActivatedRoute` `:id`, `GET` & `PUT /api/students/:id`)
- `/add-student` → `AddStudentComponent` (`POST /api/students` + `Router.navigate(['/students'])`)

## Backend Integration (`HttpClient` + Proxy)
`proxy.conf.json` forwards `/api/*` to `http://localhost:8091/*` (`Day-02-Spring-Data-JPA` backed by MySQL `studentdb`). If the Spring Boot backend is offline, `StudentApiService` automatically switches to an in-memory fallback store so all routes and CRUD flows remain testable.

## Run Locally
```powershell
npm install
npm start
```
Open **http://localhost:4206/**.

## Build
```powershell
npm run build
```

## Screenshots (4 of 7)

![Day-30-Angular-Routing-REST Screenshot 1](screenshots/Screenshot%202026-12-25%20085320.png)

![Day-30-Angular-Routing-REST Screenshot 2](screenshots/Screenshot%202026-12-25%20085409.png)

![Day-30-Angular-Routing-REST Screenshot 3](screenshots/Screenshot%202026-12-25%20085414.png)

![Day-30-Angular-Routing-REST Screenshot 4](screenshots/Screenshot%202026-12-25%20085417.png)