import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { Todo } from '../../../../shared/models/todo.model';
import { StatusColorDirective } from '../../../../shared/directives/status-color.directive';

@Component({
  selector: 'app-todo-item',
  imports: [NgClass, NgStyle, StatusColorDirective],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() toggle = new EventEmitter<Todo>();
  @Output() remove = new EventEmitter<Todo>();

  onToggle(){ this.toggle.emit(this.todo); }
  onRemove(){ this.remove.emit(this.todo); }
}
