import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  ContentChild,
  DoCheck,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HookName, HookPhase } from '../models/lifecycle.model';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lifecycle-demo.component.html',
  styleUrls: ['./lifecycle-demo.component.css']
})
export class LifecycleDemoComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() studentName = 'Asha Reddy';
  @Input() marks = 88;
  @Input() cycleCount = 0;
  @Input() logCallback?: (hook: HookName, phase: HookPhase, detail: string) => void;

  @ContentChild('projectedNote') projectedNote?: ElementRef<HTMLElement>;
  @ViewChild('viewHeading') viewHeading?: ElementRef<HTMLElement>;

  private timerId: number | null = null;
  aliveSeconds = 0;

  constructor() {
    console.log('%c[LifecycleDemo] constructor()', 'color:#64748b;font-weight:bold', 'Instance created (before @Input values are set).');
  }

  ngOnChanges(changes: SimpleChanges): void {
    const summary = Object.keys(changes)
      .filter((k) => k !== 'logCallback')
      .map((key) => {
        const c = changes[key];
        const prev = c.firstChange ? 'firstChange' : JSON.stringify(c.previousValue);
        return `${key}: ${prev} -> ${JSON.stringify(c.currentValue)}`;
      })
      .join(', ');

    if (summary) {
      this.emitHook('ngOnChanges', 'change', summary);
    }
  }

  ngOnInit(): void {
    this.emitHook('ngOnInit', 'init', `Initialized for student "${this.studentName}" (marks=${this.marks}).`);
    this.timerId = window.setInterval(() => {
      this.aliveSeconds += 1;
    }, 1000);
  }

  ngDoCheck(): void {
    this.emitHook('ngDoCheck', 'check', `Change detection cycle checked (cycleCount=${this.cycleCount}).`);
  }

  ngAfterContentInit(): void {
    const text = this.projectedNote?.nativeElement.textContent?.trim() || 'no projected content';
    this.emitHook('ngAfterContentInit', 'init', `Projected <ng-content> ready: "${text}".`);
  }

  ngAfterContentChecked(): void {
    const hasContent = Boolean(this.projectedNote?.nativeElement);
    this.emitHook('ngAfterContentChecked', 'check', `Projected content checked (present=${hasContent}).`);
  }

  ngAfterViewInit(): void {
    const heading = this.viewHeading?.nativeElement.textContent?.trim() || 'n/a';
    this.emitHook('ngAfterViewInit', 'init', `View DOM ready — heading="${heading}".`);
  }

  ngAfterViewChecked(): void {
    const heading = this.viewHeading?.nativeElement.textContent?.trim() || 'n/a';
    this.emitHook('ngAfterViewChecked', 'check', `View DOM checked — heading="${heading}".`);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.emitHook('ngOnDestroy', 'destroy', `Component destroyed after ${this.aliveSeconds}s; interval timer cleaned up.`);
  }

  private emitHook(hook: HookName, phase: HookPhase, detail: string): void {
    const colorMap: Record<HookPhase, string> = {
      init: '#16a34a',
      change: '#d97706',
      check: '#0284c7',
      destroy: '#dc2626'
    };
    console.log(`%c[LifecycleDemo] ${hook}`, `color:${colorMap[phase]};font-weight:bold`, detail);
    this.logCallback?.(hook, phase, detail);
  }
}
