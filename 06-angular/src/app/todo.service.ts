import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

// Сервисный слой: данные и правила списка.
// Компонент вызывает методы сервиса и показывает результат.

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Разобрать почту', done: false },
    { id: 2, title: 'Купить хлеб', done: true },
  ];

  private nextId = 3;

  getTodos(): Todo[] {
    return this.todos;
  }

  getRemainingCount(): number {
    return this.todos.filter((todo) => !todo.done).length;
  }

  add(title: string): { ok: boolean; error?: string } {
    const text = title.trim();

    if (!text) {
      return { ok: false, error: 'Пустую задачу добавить нельзя' };
    }

    if (this.todos.some((todo) => todo.title === text)) {
      return { ok: false, error: 'Такая задача уже есть' };
    }

    this.todos = [...this.todos, { id: this.nextId++, title: text, done: false }];
    return { ok: true };
  }

  toggle(id: number): void {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  remove(id: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}
