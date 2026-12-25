import { Component } from '@angular/core';

interface FolderItem {
  name: string;
  purpose: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title = 'Welcome to Student Angular App';
  subtitle = 'Built with Angular 19 Standalone Components & Angular CLI';

  // Exercise 3: Key Angular project files & folders
  structure: FolderItem[] = [
    { name: 'src/', purpose: 'Contains all application source code, index.html, styles.css, and main.ts.' },
    { name: 'src/app/', purpose: 'Holds Angular components (Header, Footer, Home, Student) and app logic.' },
    { name: 'src/assets/', purpose: 'Stores static assets like images, icons, and JSON files copied on build.' },
    { name: 'angular.json', purpose: 'Angular CLI workspace configuration (build targets, styles, assets, serve).' },
    { name: 'package.json', purpose: 'Project metadata, npm scripts (start, build), and Angular dependencies.' },
    { name: 'src/main.ts', purpose: 'Entry point that bootstraps the root standalone AppComponent.' }
  ];
}
