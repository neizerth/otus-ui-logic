// Команды меняют данные. Для экрана они ничего не рисуют.

import { store } from "./store.js";

export function addTodo(title) {
  const text = title.trim();
  console.log("команда: addTodo", text);

  if (!text) return { ok: false, error: "Пустую задачу добавить нельзя" };

  store.todos.push({
    id: Date.now(),
    title: text,
    done: false,
  });

  return { ok: true };
}

export function toggleTodo(id) {
  console.log("команда: toggleTodo", id);
  const todo = store.todos.find((entry) => entry.id === id);
  if (todo) todo.done = !todo.done;
}
