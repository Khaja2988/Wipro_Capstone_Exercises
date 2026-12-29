# React JS & Node.js Hands-On Lab Exercises (Pages 7–11)

Complete **Student Management React JS application** (`student-react-app` built with **Vite**) plus the **Node.js HTTP/JSON servers** (`nodejs-demo/`).

## Exercises Mapped to Pages
| PDF Section | Implemented In |
|---|---|
| Setup & `Welcome` (p. 7) | `student-react-app/`, `src/components/Welcome.jsx` |
| Components & JSX (pp. 7–8) | `Header`, `Footer`, `StudentList`, `StudentDetails`, `StudentCard` (5 records) |
| Props & State (p. 8) | `StudentCard` props, Counter, Marks Calculator, Student Search |
| Events, Refs & Lifecycle (pp. 8–9) | `LabPlaygroundPage.jsx` (`onClick`/`onChange`/`onSubmit`, `useRef`, `useEffect` log) |
| Composable Forms & Validation (p. 9) | Controlled registration form + uncontrolled `useRef` input + email/roll validation |
| HOC & Render Props (p. 9) | `withLogger.jsx` (wraps `StudentList` & `CourseList`), `RenderPropsDemo.jsx`, comparison table |
| Context API & React Router (p. 10) | `AuthContext.jsx`, `ProtectedRoute.jsx`, `Home`/`Students`/`Courses`/`About`/`Dashboard`/`Login` |
| Nested/Dynamic Routing & Node.js (p. 10) | `/students/:id`, `nodejs-demo/basic-server.js`, `nodejs-demo/student-json-server.js` |
| Backend Integration (pp. 10–11) | `StudentsPage.jsx` (`fetch` CRUD against `http://localhost:8090/students` with local fallback) |

## Node.js Concepts (Page 10 Ex 5)
- **Modules:** Built-in (`http`, `fs`, `path`) and custom modules via `require()` / `import`.
- **npm:** Node Package Manager for installing libraries defined in `package.json`.
- **Buffers:** Fixed-size binary memory chunks used for network/file I/O.
- **Streams:** Event-driven pipelines processing data chunk-by-chunk (Readable, Writable, Duplex, Transform).
- **File System (`fs`):** Reading/writing files asynchronously (`fs.readFile`) or synchronously (`fs.readFileSync`).

## Run
### React App (`http://localhost:5174`)
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-14-to-23-React-JS\student-react-app"
npm install
npm run dev
```

### Node.js Servers
```powershell
node "nodejs-demo/basic-server.js"          # http://localhost:3001
node "nodejs-demo/student-json-server.js"   # http://localhost:3002/students
```

## Screenshots (4 of 9)

![Day-14-to-23-React-JS Screenshot 1](screenshots/Screenshot%202026-12-24%20153841.png)

![Day-14-to-23-React-JS Screenshot 2](screenshots/Screenshot%202026-12-24%20153849.png)

![Day-14-to-23-React-JS Screenshot 3](screenshots/Screenshot%202026-12-24%20153915.png)

![Day-14-to-23-React-JS Screenshot 4](screenshots/Screenshot%202026-12-24%20153918.png)
