import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todos-toolbar',
  standalone: true,
  imports: [CommonModule],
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
