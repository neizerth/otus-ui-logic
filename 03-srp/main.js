// Ответственность: связать экран и модель.
// Сам не хранит правила и не собирает HTML задачи.

import {
  addTodo,
  toggleTodo,
  removeTodo,
  getTodos,
  getRemainingCount,
} from "./model.js";
import { render, onAdd, onToggle, onRemove } from "./view.js";

function refresh() {
  render(getTodos(), getRemainingCount());
}

onAdd((title) => {
  const result = addTodo(title);
  if (!result.ok) alert(result.error);
  refresh();
});

onToggle((id) => {
  toggleTodo(id);
  refresh();
});

onRemove((id) => {
  removeTodo(id);
  refresh();
});

refresh();
