# Day 22: ReactJS Evaluation and Backend Integration

Complete **React Student Management mini-project** integrated with the **Spring Boot REST API** (`Day-01-Spring-REST` on port `8090`), covering **Exercises 1–4** on **Pages 10–11** of the PDF.

## Exercises Covered
- **Exercise 1 (`src/services/studentApi.js`):** Connects React to Spring Boot REST APIs using `fetch()` (with Vite dev proxy `/api → http://localhost:8090` to eliminate CORS errors).
- **Exercise 2 (`StudentForm.jsx`, `App.jsx`):**
  - Student Registration (`POST /students`)
  - Student List (`GET /students`)
  - Student Update (`PUT /students/{id}`)
  - Student Delete (`DELETE /students/{id}`)
  - Student Search & Department Filter
- **Exercise 3:** Loading indicator, success toast banners, error banners with **Retry** button, and live **Backend Status** KPI card (`Connected` / `Offline`).
- **Exercise 4:** Full mini-project with validation and summary KPIs (`Total Students`, `Passed`, `Average Marks`).

## Run
1. Start the **Spring Boot backend** (`Day-01-Spring-REST`, port **`8090`**):
   ```powershell
   cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-01-Spring-REST\Day-01-Spring-REST"
   & "C:\Users\valik\.m2\wrapper\dists\apache-maven-3.9.16\0daed3be3ebd1c706f0e69e8b07c6b73f5cc4ea3dfce72a8d0ec2e849ca2ddb0\bin\mvn.cmd" spring-boot:run
   ```
2. Start the **React frontend** (port **`5182`**):
   ```powershell
   cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-22-React-Backend-Integration"
   npm install
   npm run dev
   ```
Open **`http://localhost:5182`**.

## Screenshots (4 of 7)

![Day-22-React-Backend-Integration Screenshot 1](screenshots/Screenshot%202026-12-24%20171559.png)

![Day-22-React-Backend-Integration Screenshot 2](screenshots/Screenshot%202026-12-24%20171606.png)

![Day-22-React-Backend-Integration Screenshot 3](screenshots/Screenshot%202026-12-24%20171628.png)

![Day-22-React-Backend-Integration Screenshot 4](screenshots/Screenshot%202026-12-24%20171637.png)
