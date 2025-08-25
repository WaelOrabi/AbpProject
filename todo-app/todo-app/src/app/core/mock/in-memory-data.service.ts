import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({ providedIn: 'root' })
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const todos = [
      { id: 1, title: 'Learn Angular signals', completed: false, priority: 'high' },
      { id: 2, title: 'Build Todo app', completed: true, priority: 'medium' },
      { id: 3, title: 'Wire HttpClient with mock API', completed: false, priority: 'low' },
    ];
    return { todos };
  }

  genId<T extends { id: number }>(collection: T[]): number {
    return collection.length ? Math.max(...collection.map(item => item.id)) + 1 : 1;
  }
}
