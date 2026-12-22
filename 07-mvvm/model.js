// Model: сами данные списка. Про экран ничего не знает.

const todos = [];

export const model = {
  add(title) {
    const text = title.trim();
    if (!text) return { ok: false, error: "Пустую задачу добавить нельзя" };
    todos.push({ id: Date.now(), title: text, done: false });
    return { ok: true };
  },

  toggle(id) {
    const todo = todos.find((entry) => entry.id === id);
    if (todo) todo.done = !todo.done;
  },

  getTodos() {
    return todos;
  },
};
