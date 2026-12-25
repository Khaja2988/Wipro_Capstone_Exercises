import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

// main.ts bootstraps the standalone root AppComponent
bootstrapApplication(AppComponent)
  .catch((err) => console.error(err));
