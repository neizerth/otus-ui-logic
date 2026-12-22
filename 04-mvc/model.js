// Model: данные и правила. Ничего не знает про кнопки и HTML.

const todos = [];

export const model = {
  add(title) {
    const text = title.trim();
    if (!text) return { ok: false, error: "Пустую задачу добавить нельзя" };
    if (todos.some((todo) => todo.title === text)) {
      return { ok: false, error: "Такая задача уже есть" };
    }

    todos.push({ id: Date.now(), title: text, done: false });
    return { ok: true };
  },

  toggle(id) {
    const todo = todos.find((entry) => entry.id === id);
    if (todo) todo.done = !todo.done;
  },

  remove(id) {
    const index = todos.findIndex((entry) => entry.id === id);
    if (index !== -1) todos.splice(index, 1);
  },

  getTodos() {
    return todos;
  },

  getRemainingCount() {
    return todos.filter((todo) => !todo.done).length;
  },
};
