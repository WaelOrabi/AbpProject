import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-todos-toolbar',
  imports: [],
  templateUrl: './todos-toolbar.component.html',
  styleUrl: './todos-toolbar.component.css'
})
export class TodosToolbarComponent {
  @Input() counts: { total: number; active: number; completed: number } | null = null;
  @Input() loading: boolean | null = false;
  @Input() error: string | null = null;
  @Output() toggleAll = new EventEmitter<void>();
  @Output() clearCompleted = new EventEmitter<void>();
}
