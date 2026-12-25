import { Injectable, signal } from '@angular/core';

export interface ServiceLog {
  id: number;
  action: 'READ' | 'CREATE' | 'UPDATE' | 'DELETE';
  message: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoggerService {
  private counter = 0;
  readonly logs = signal<ServiceLog[]>([
    {
      id: 0,
      action: 'READ',
      message: 'LoggerService & StudentService singletons initialized via root injector.',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  log(action: ServiceLog['action'], message: string): void {
    this.counter += 1;
    const entry: ServiceLog = {
      id: this.counter,
      action,
      message,
      timestamp: new Date().toLocaleTimeString()
    };
    console.log(`[StudentService:${action}] ${message}`);
    this.logs.update((prev) => [entry, ...prev].slice(0, 12));
  }

  clear(): void {
    this.logs.set([]);
  }
}
