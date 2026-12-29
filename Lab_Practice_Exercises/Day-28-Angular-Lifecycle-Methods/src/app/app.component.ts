import { AfterViewInit, Component, ElementRef, NgZone, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LifecycleDemoComponent } from './lifecycle-demo/lifecycle-demo.component';
import { HookMeta, HookName, HookPhase, LIFECYCLE_HOOKS, LifecycleLogEntry } from './models/lifecycle.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, LifecycleDemoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('liveLogContainer', { static: true }) liveLogContainer?: ElementRef<HTMLDivElement>;

  hooks: HookMeta[] = LIFECYCLE_HOOKS;
  showChild = true;
  studentName = 'Asha Reddy';
  marks = 88;
  cycleCount = 0;
  noteIndex = 0;

  private seq = 0;
  private viewReady = false;
  private pendingEntries: LifecycleLogEntry[] = [];
  private sampleNames = ['Asha Reddy', 'Rahul Sharma', 'Kiran Patel', 'Priya Nair', 'Vikram Rao'];
  private sampleNotes = [
    'Spring Boot & Angular track',
    'Preparing for Wipro TalentNext demo',
    'Testing @ContentChild projection'
  ];
  private hookCounts: Record<HookName, number> = {
    ngOnChanges: 0,
    ngOnInit: 0,
    ngDoCheck: 0,
    ngAfterContentInit: 0,
    ngAfterContentChecked: 0,
    ngAfterViewInit: 0,
    ngAfterViewChecked: 0,
    ngOnDestroy: 0
  };

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.ngZone.runOutsideAngular(() => {
      for (const entry of this.pendingEntries) {
        this.renderEntry(entry);
      }
      this.pendingEntries = [];
    });
  }

  get projectedNoteText(): string {
    return this.sampleNotes[this.noteIndex];
  }

  // Arrow callback keeps `this` bound when passed into LifecycleDemoComponent.
  // DOM updates run outside NgZone so check hooks never trigger NG0100 or infinite CD loops.
  readonly recordLifecycleEvent = (hook: HookName, phase: HookPhase, detail: string): void => {
    this.ngZone.runOutsideAngular(() => {
      this.seq += 1;
      this.hookCounts[hook] += 1;

      const entry: LifecycleLogEntry = {
        seq: this.seq,
        hook,
        phase,
        detail,
        time: new Date().toLocaleTimeString()
      };

      if (!this.viewReady) {
        this.pendingEntries.push(entry);
        return;
      }

      this.renderEntry(entry);
    });
  };

  private renderEntry(entry: LifecycleLogEntry): void {
    const countEl = document.getElementById(`count-${entry.hook}`);
    if (countEl) {
      countEl.textContent = String(this.hookCounts[entry.hook]);
    }

    const container = this.liveLogContainer?.nativeElement;
    if (!container) return;

    const placeholder = container.querySelector('.log-placeholder');
    if (placeholder) {
      placeholder.remove();
    }

    const row = document.createElement('div');
    row.className = `log-entry phase-${entry.phase}`;

    const seqSpan = document.createElement('span');
    seqSpan.className = 'seq';
    seqSpan.textContent = `#${entry.seq}`;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'hook-name';
    nameSpan.textContent = entry.hook;

    const detailSpan = document.createElement('span');
    detailSpan.className = 'hook-detail';
    detailSpan.textContent = entry.detail;

    const timeSpan = document.createElement('span');
    timeSpan.className = 'hook-time';
    timeSpan.textContent = entry.time;

    row.append(seqSpan, nameSpan, detailSpan, timeSpan);
    container.prepend(row);

    while (container.children.length > 40) {
      container.removeChild(container.lastElementChild!);
    }
  }

  toggleChild(): void {
    this.showChild = !this.showChild;
  }

  updateInputs(): void {
    const nextIdx = (this.sampleNames.indexOf(this.studentName) + 1) % this.sampleNames.length;
    this.studentName = this.sampleNames[nextIdx];
    this.marks = 65 + ((this.marks + 11) % 35);
    this.cycleCount += 1;
  }

  rotateProjectedContent(): void {
    this.noteIndex = (this.noteIndex + 1) % this.sampleNotes.length;
  }

  triggerCheckOnly(): void {
    // Runs Angular change detection without mutating @Input properties
    console.log('%c[Host] Triggered manual change detection cycle (no @Input change)', 'color:#475569;font-style:italic');
  }

  clearLog(): void {
    this.seq = 0;
    for (const h of this.hooks) {
      this.hookCounts[h.name] = 0;
      const el = document.getElementById(`count-${h.name}`);
      if (el) el.textContent = '0';
    }
    const container = this.liveLogContainer?.nativeElement;
    if (container) {
      container.innerHTML = '<p class="log-placeholder">Log cleared. Trigger an action above to capture new lifecycle hooks.</p>';
    }
  }
}
