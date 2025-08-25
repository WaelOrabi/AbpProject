import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todos-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todos-empty-state.component.html',
  styleUrl: './todos-empty-state.component.css'
})
export class TodosEmptyStateComponent {}
