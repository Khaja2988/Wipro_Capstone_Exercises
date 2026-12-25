# Day 24: Angular Overview and Angular CLI

Covers **Exercises 1–4** from **Angular Overview and Angular CLI** (Pages 11–12 of the PDF — labeled `Day-25-Angular-CLI` in the sample folder tree on Page 19).

## Exercises Covered
- **Exercise 1:** Node.js (`v23.4.0`) + Angular CLI (`@angular/cli@^19.2.0` configured locally in `package.json`).
- **Exercise 2:** Angular standalone application (`student-angular-app`) with `ng serve` and `ng build`.
- **Exercise 3 — Project Structure Explained:**
  | Path | Purpose |
  |---|---|
  | `src/` | Application source code, `index.html`, `styles.css`, `main.ts` |
  | `src/app/` | Root `AppComponent` and feature components |
  | `src/assets/` | Static files (images, icons, JSON) copied at build time |
  | `angular.json` | Angular CLI workspace build/serve configuration |
  | `package.json` | Project scripts and Angular dependencies |
  | `src/main.ts` | Entry point bootstrapping `AppComponent` |
- **Exercise 4 — Components Created (`src/app/components/`):**
  - `HeaderComponent` (`app-header`)
  - `FooterComponent` (`app-footer`)
  - `HomeComponent` (`app-home`)
  - `StudentComponent` (`app-student`)

## Run (`http://localhost:4200`)
```powershell
cd "C:\Users\valik\OneDrive\Desktop\Wipro LabExercises\Day-24-Angular-CLI"
npm install
npm start
```
*(Production build: `npm run build`)*

## Screenshots (4 of 6)

![Day-24-Angular-CLI Screenshot 1](screenshots/Screenshot%202026-12-24%20173051.png)

![Day-24-Angular-CLI Screenshot 2](screenshots/Screenshot%202026-12-24%20173059.png)

![Day-24-Angular-CLI Screenshot 3](screenshots/Screenshot%202026-12-24%20173107.png)

![Day-24-Angular-CLI Screenshot 4](screenshots/Screenshot%202026-12-24%20173114.png)
