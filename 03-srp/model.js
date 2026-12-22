// Ответственность: данные списка и правила.
// Этот файл меняют, когда меняется правило приложения.

const todos = [];

export function addTodo(title) {
  const text = title.trim();

  if (!text) {
    return { ok: false, error: "Пустую задачу добавить нельзя" };
  }

  if (todos.some((todo) => todo.title === text)) {
    return { ok: false, error: "Такая задача уже есть" };
  }

  todos.push({ id: Date.now(), title: text, done: false });
  return { ok: true };
}

export function toggleTodo(id) {
  const todo = todos.find((entry) => entry.id === id);
  if (todo) todo.done = !todo.done;
}

export function removeTodo(id) {
  const index = todos.findIndex((entry) => entry.id === id);
  if (index !== -1) todos.splice(index, 1);
}

export function getTodos() {
  return todos;
}

export function getRemainingCount() {
  return todos.filter((todo) => !todo.done).length;
}
