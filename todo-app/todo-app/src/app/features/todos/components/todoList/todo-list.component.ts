import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../../../../shared/models/todo.model';
import { TodoItemComponent } from '../todoItem/todo-item.component';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItemComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  @Input() todos: Todo[] = [];
  @Output() toggle = new EventEmitter<Todo>();
  @Output() remove = new EventEmitter<Todo>();

  trackById = (_: number, t: Todo) => t.id;
}
