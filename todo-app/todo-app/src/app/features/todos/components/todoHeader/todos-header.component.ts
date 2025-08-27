import { Component, EventEmitter, Input, Output } from '@angular/core';

export type TodosFilter = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todos-header',
  templateUrl: './todos-header.component.html',
  styleUrl: './todos-header.component.css'
})
export class TodosHeaderComponent {
  @Input() counts: { total: number; active: number; completed: number } | null = null;
  @Input() filter: TodosFilter = 'all';
  @Output() filterChange = new EventEmitter<TodosFilter>();

  onFilter(f: TodosFilter){
    if(this.filter !== f){
      this.filterChange.emit(f);
    }
  }
}
