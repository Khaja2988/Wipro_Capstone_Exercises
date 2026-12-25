import { Component } from '@angular/core';
import { DirectivesDemoComponent } from './directives-demo/directives-demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DirectivesDemoComponent],
  template: `
    <header class="header">
      <h1>Day 26 &mdash; Angular Directives &amp; Pipes</h1>
      <p>Control Flow (&#64;if, &#64;for, &#64;switch) &middot; *ngIf / *ngFor / *ngSwitch &middot; ngClass &amp; ngStyle &middot; Built-in Pipes &middot; Dept Filtering</p>
    </header>
    <main class="container">
      <app-directives-demo></app-directives-demo>
    </main>
  `
})
export class AppComponent {}
