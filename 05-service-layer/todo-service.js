// Сервисный слой: правила приложения.
// Экран не знает, как хранятся задачи и как считается фильтр.

const todos = [
  { id: 1, title: "Разобрать почту", done: false },
  { id: 2, title: "Купить хлеб", done: true },
];

let nextId = 3;

export const todoService = {
  add(title) {
    const text = title.trim();
    if (!text) return { ok: false, error: "Пустую задачу добавить нельзя" };
    if (todos.some((todo) => todo.title === text)) {
      return { ok: false, error: "Такая задача уже есть" };
    }

    todos.push({ id: nextId++, title: text, done: false });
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

  list(filter) {
    if (filter === "active") return todos.filter((todo) => !todo.done);
    if (filter === "done") return todos.filter((todo) => todo.done);
    return todos;
  },

  remaining() {
    return todos.filter((todo) => !todo.done).length;
  },
};
