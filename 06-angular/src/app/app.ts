import { Component } from '@angular/core';
import { BadTodo } from './bad-todo';
import { GoodTodo } from './good-todo';

@Component({
  selector: 'app-root',
  imports: [BadTodo, GoodTodo],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  mode: 'bad' | 'good' = 'bad';
}
