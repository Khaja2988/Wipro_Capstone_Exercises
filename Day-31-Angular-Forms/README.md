# Day 31 — Angular Forms (Angular 19)

Covers **Page 15** of *Wipro TalentNext – Day-wise Lab Practice Exercises*.

## Forms Implemented
1. **Template-Driven Form (`FormsModule`)**: Uses `[(ngModel)]`, `#tdForm="ngForm"`, `#nameCtrl="ngModel"`, `required`, `minlength="3"`, `email`, and `min="0"` / `max="100"`.
2. **Reactive Form (`ReactiveFormsModule`)**: Uses `FormBuilder` (`FormGroup`), `Validators.required`, `Validators.minLength(3)`, `Validators.email`, `Validators.min(0)`, `Validators.max(100)`, plus a custom `noOnlyWhitespaceValidator`, and displays live `dirty` / `touched` / `status` flags.

## Run Locally
```powershell
npm install
npm start
```
Open **http://localhost:4207/**.

## Build
```powershell
npm run build
```

## Screenshots
Save captured screenshots in `screenshots/` and link 3–4 representative images here.
