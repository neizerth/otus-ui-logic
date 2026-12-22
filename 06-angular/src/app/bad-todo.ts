import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from './todo.model';

// Плохой пример: компонент сам хранит данные, сам проверяет правила,
// сам считает остаток. Шаблон смешан с логикой приложения.

@Component({
  selector: 'app-bad-todo',
  imports: [FormsModule],
  templateUrl: './bad-todo.html',
})
export class BadTodo {
  title = '';
  todos: Todo[] = [
    { id: 1, title: 'Разобрать почту', done: false },
    { id: 2, title: 'Купить хлеб', done: true },
  ];

  add(): void {
    const text = this.title.trim();

    if (!text) {
      alert('Пустую задачу добавить нельзя');
      return;
    }

    if (this.todos.some((todo) => todo.title === text)) {
      alert('Такая задача уже есть');
      return;
    }

    this.todos = [
      ...this.todos,
      { id: Date.now(), title: text, done: false },
    ];
    this.title = '';
  }

  toggle(id: number): void {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo,
    );
  }

  remove(id: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  remaining(): number {
    return this.todos.filter((todo) => !todo.done).length;
  }
}
