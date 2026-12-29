# Day 32 — Angular Material & Student Management Dashboard (Angular 19)

Covers **Page 15** (*Angular Material and Angular Evaluation*) of *Wipro TalentNext – Day-wise Lab Practice Exercises*.

## Angular Material Components Used
- `MatToolbar`, `MatSidenav`, `MatList` — responsive dashboard shell & navigation drawer
- `MatCard` — summary KPI cards (Total Students, Average Marks, Top Scorer)
- `MatTable`, `MatPaginator`, `MatSort` — sortable, paginated student records table
- `MatFormField`, `MatInput`, `MatSelect`, `MatButton`, `MatIcon` — search filter & form controls
- `MatDialog`, `MatSnackBar` — modal Add/Edit student dialog & toast notifications

## Backend Integration
Proxies `/api/students` to `http://localhost:8091/students` (`Day-02-Spring-Data-JPA` + MySQL `studentdb`), with an automatic in-memory demo fallback if `:8091` is offline.

## Run Locally
```powershell
npm install
npm start
```
Open **http://localhost:4208/**.

## Build
```powershell
npm run build
```

## Screenshots (4 of 8)

![Day-32-Angular-Material-Dashboard Screenshot 1](screenshots/Screenshot%202026-12-25%20090821.png)

![Day-32-Angular-Material-Dashboard Screenshot 2](screenshots/Screenshot%202026-12-25%20090823.png)

![Day-32-Angular-Material-Dashboard Screenshot 3](screenshots/Screenshot%202026-12-25%20090846.png)

![Day-32-Angular-Material-Dashboard Screenshot 4](screenshots/Screenshot%202026-12-25%20090849.png)