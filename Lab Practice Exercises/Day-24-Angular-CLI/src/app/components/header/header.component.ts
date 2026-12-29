import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() activePage: 'home' | 'student' = 'home';
  @Output() pageChange = new EventEmitter<'home' | 'student'>();

  selectPage(page: 'home' | 'student'): void {
    this.pageChange.emit(page);
  }
}
