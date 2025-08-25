import { Injectable, computed, signal, inject } from '@angular/core';
import { Todo } from '../../shared/models/todo.model';
import { TodoService as ApiTodoService } from '../../proxy/services/todo.service';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  private api = inject(ApiTodoService);

  readonly todos = signal<Todo[]>([]);
  readonly filter = signal<'all' | 'active' | 'completed'>('all');
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly filteredTodos = computed(() => {
    const f = this.filter();
    const list = this.todos();
    if (f === 'active') return list.filter(t => !t.completed);
    if (f === 'completed') return list.filter(t => t.completed);
    return list;
  });

  readonly counts = computed(() => {
    const list = this.todos();
    return {
      total: list.length,
      active: list.filter(t => !t.completed).length,
      completed: list.filter(t => t.completed).length,
    };
  });

  load() {
    this.loading.set(true);
    this.error.set(null);
    try {
      this.api.getList({ skipCount: 0, maxResultCount: 100, sorting: undefined as any }).subscribe({
        next: (res) => {
          const items: Todo[] = (res.items ?? []).map(d => ({
            id: d.id ?? '',
            title: d.title ?? '',
            completed: !!d.isCompleted,
            priority: 'medium'
          }));
          this.todos.set(items);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Failed to load todos', err);
          this.error.set('Failed to load todos.');
          this.loading.set(false);
        }
      });
    } catch (e) {
      console.error('Failed to load todos (sync throw)', e);
      this.error.set('Failed to load todos.');
      this.loading.set(false);
    }
  }

  create(todo: Omit<Todo, 'id'>) {
    this.loading.set(true);
    this.error.set(null);
    try {
      this.api.create({ title: todo.title, isCompleted: !!todo.completed }).subscribe({
        next: created => {
          const mapped: Todo = {
            id: created.id ?? '',
            title: created.title ?? '',
            completed: !!created.isCompleted,
            priority: 'medium'
          };
          this.todos.update(list => [...list, mapped]);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Failed to create todo', err);
          this.error.set('Failed to create todo. Please try again.');
          this.loading.set(false);
        }
      });
    } catch (e) {
      console.error('Failed to create todo (sync throw)', e);
      this.error.set('Failed to create todo. Please try again.');
      this.loading.set(false);
    }
  }

  toggle(todo: Todo) {
    const next = !todo.completed;
    const prev = this.todos();
    this.todos.update(list => list.map(t => t.id === todo.id ? { ...t, completed: next } : t));
    const updated: Todo = { ...todo, completed: next };
    this.api.update(updated.id, { title: updated.title, isCompleted: !!updated.completed }).subscribe({
      next: () => {},
      error: (err: unknown) => {
        console.error('Failed to toggle todo', err);
        this.error.set('Failed to toggle todo.');
        this.todos.set(prev);
      }
    });
  }

  remove(todo: Todo) {
    const prev = this.todos();
    this.todos.update(list => list.filter(t => t.id !== todo.id));
    this.api.delete(todo.id).subscribe({
      next: () => {},
      error: (err) => {
        console.error('Failed to remove todo', err);
        this.error.set('Failed to remove todo.');
        this.todos.set(prev);
      }
    });
  }

  toggleAll() {
    const allCompleted = this.todos().every(t => t.completed);
    const prev = this.todos();
    const nextList = this.todos().map(t => ({ ...t, completed: !allCompleted }));
    this.todos.set(nextList);
    nextList.forEach(t => {
      const original = prev.find(p => p.id === t.id)!;
      if (original.completed !== t.completed) {
        this.api.update(t.id, { title: t.title, isCompleted: !!t.completed }).subscribe({
          error: (_: unknown) => {
            this.error.set('Some items failed to update.');
            this.todos.set(prev);
          }
        });
      }
    });
  }

  clearCompleted() {
    const prev = this.todos();
    const remaining = this.todos().filter(t => !t.completed);
    const completed = this.todos().filter(t => t.completed);
    this.todos.set(remaining);
    completed.forEach(t => {
      this.api.delete(t.id).subscribe({
        error: () => {
          this.error.set('Some items failed to remove.');
          this.todos.set(prev);
        }
      });
    });
  }
}
