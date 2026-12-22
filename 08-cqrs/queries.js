// Запросы только читают. Повторный вызов ничего не меняет.

import { store } from "./store.js";

export function getTodos() {
  console.log("запрос: getTodos");
  return store.todos.map((todo) => ({ ...todo }));
}

export function getStats() {
  console.log("запрос: getStats");
  const remaining = store.todos.filter((todo) => !todo.done).length;
  return {
    remaining,
    remainingText: "Осталось: " + remaining,
  };
}
