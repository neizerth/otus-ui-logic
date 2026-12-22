import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';

// Хороший пример: компонент — экран.
// Правила списка живут в TodoService.

@Component({
  selector: 'app-good-todo',
  imports: [FormsModule],
  templateUrl: './good-todo.html',
})
export class GoodTodo {
  private readonly todoService = inject(TodoService);

  title = '';

  get todos() {
    return this.todoService.getTodos();
  }

  get remaining() {
    return this.todoService.getRemainingCount();
  }

  add(): void {
    const result = this.todoService.add(this.title);

    if (!result.ok) {
      alert(result.error);
      return;
    }

    this.title = '';
  }

  toggle(id: number): void {
    this.todoService.toggle(id);
  }

  remove(id: number): void {
    this.todoService.remove(id);
  }
}
