export type HookName =
  | 'ngOnChanges'
  | 'ngOnInit'
  | 'ngDoCheck'
  | 'ngAfterContentInit'
  | 'ngAfterContentChecked'
  | 'ngAfterViewInit'
  | 'ngAfterViewChecked'
  | 'ngOnDestroy';

export type HookPhase = 'init' | 'change' | 'check' | 'destroy';

export interface LifecycleLogEntry {
  seq: number;
  hook: HookName;
  phase: HookPhase;
  detail: string;
  time: string;
}

export interface HookMeta {
  name: HookName;
  phase: HookPhase;
  when: string;
  tip: string;
}

export const LIFECYCLE_HOOKS: HookMeta[] = [
  {
    name: 'ngOnChanges',
    phase: 'change',
    when: 'Runs before ngOnInit and whenever an @Input() binding changes.',
    tip: 'Receives SimpleChanges with previousValue and currentValue.'
  },
  {
    name: 'ngOnInit',
    phase: 'init',
    when: 'Runs once after the first ngOnChanges.',
    tip: 'Best place for initial API calls and setup logic.'
  },
  {
    name: 'ngDoCheck',
    phase: 'check',
    when: 'Runs during every change detection cycle.',
    tip: 'Useful for custom change detection logic; keep it lightweight.'
  },
  {
    name: 'ngAfterContentInit',
    phase: 'init',
    when: 'Runs once after projected <ng-content> is initialized.',
    tip: 'Safe to access @ContentChild / @ContentChildren here.'
  },
  {
    name: 'ngAfterContentChecked',
    phase: 'check',
    when: 'Runs after every check of projected <ng-content>.',
    tip: 'Called right after ngDoCheck on each cycle.'
  },
  {
    name: 'ngAfterViewInit',
    phase: 'init',
    when: 'Runs once after the component view and child views initialize.',
    tip: 'Safe to access @ViewChild DOM elements here.'
  },
  {
    name: 'ngAfterViewChecked',
    phase: 'check',
    when: 'Runs after every check of the component view and child views.',
    tip: 'Avoid mutating template-bound state directly here (NG0100).'
  },
  {
    name: 'ngOnDestroy',
    phase: 'destroy',
    when: 'Runs once right before Angular destroys the component.',
    tip: 'Unsubscribe Observables, clear timers, and release resources.'
  }
];
