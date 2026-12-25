# Day 28 — Angular Lifecycle Methods (Angular 19)

Covers **Pages 13–14** of *Wipro TalentNext – Day-wise Lab Practice Exercises*.

## Lifecycle Hooks Implemented
All 8 Angular lifecycle hooks are implemented in `LifecycleDemoComponent` with styled `console.log()` output **and** a live on-screen execution stream (updated outside `NgZone` to avoid `NG0100` or infinite change-detection loops):

1. `ngOnChanges` — logs `SimpleChanges` (`previousValue -> currentValue`) whenever `@Input()` changes.
2. `ngOnInit` — runs once after the first `ngOnChanges` and starts an active interval timer.
3. `ngDoCheck` — runs during every change detection cycle.
4. `ngAfterContentInit` — inspects projected `<ng-content>` via `@ContentChild('projectedNote')`.
5. `ngAfterContentChecked` — runs after each projected content check.
6. `ngAfterViewInit` — inspects the rendered DOM heading via `@ViewChild('viewHeading')`.
7. `ngAfterViewChecked` — runs after each view check.
8. `ngOnDestroy` — clears the interval timer and logs cleanup before component teardown.

## Execution Flow
```mermaid
flowchart LR
  C[constructor] --> OC[ngOnChanges]
  OC --> OI[ngOnInit]
  OI --> DC[ngDoCheck]
  DC --> ACI[ngAfterContentInit]
  ACI --> ACC[ngAfterContentChecked]
  ACC --> AVI[ngAfterViewInit]
  AVI --> AVC[ngAfterViewChecked]
  AVC --> OD[ngOnDestroy]
```

## Run Locally
```powershell
npm install
npm start
```
Open **http://localhost:4204/** and press `F12` → **Console** to view colored hook logs alongside the in-page stream.

## Build
```powershell
npm run build
```

## Screenshots (4 of 12)

![Day-28-Angular-Lifecycle-Methods Screenshot 1](screenshots/Screenshot%202026-12-25%20083829.png)

![Day-28-Angular-Lifecycle-Methods Screenshot 2](screenshots/Screenshot%202026-12-25%20083834.png)

![Day-28-Angular-Lifecycle-Methods Screenshot 3](screenshots/Screenshot%202026-12-25%20083836.png)

![Day-28-Angular-Lifecycle-Methods Screenshot 4](screenshots/Screenshot%202026-12-25%20083845.png)