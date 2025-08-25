import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../shared/models/todo.model';
import { TodoStore } from './todo.store';
import { TodosHeaderComponent } from './components/todoHeader/todos-header.component';
import { TodoAddFormComponent } from './components/form/todo-add-form.component';
import { TodosToolbarComponent } from './components/todoToolbar/todos-toolbar.component';
import { TodoListComponent } from './components/todoList/todo-list.component';
import { TodosEmptyStateComponent } from './components/todoEmpty/todos-empty-state.component';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-todos-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TodosHeaderComponent,
    TodoAddFormComponent,
    TodosToolbarComponent,
    TodoListComponent,
    TodosEmptyStateComponent
  ],
  templateUrl: './todos-page.component.html',
  styleUrl: './todos-page.component.css'
})
export class TodosPageComponent implements OnInit {
  readonly store = inject(TodoStore);

  ngOnInit(): void {
    this.store.load();
  }

  onFilterChange(f: 'all' | 'active' | 'completed') {
    this.store.filter.set(f);
  }

  onCreate(payload: { title: string; priority: 'low' | 'medium' | 'high' }) {
    const newTodo: Omit<Todo, 'id'> = {
      title: payload.title,
      completed: false,
      priority: payload.priority
    };
    this.store.create(newTodo);
  }
}
