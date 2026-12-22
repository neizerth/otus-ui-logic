// Плохой пример: логика и представление смешаны.
// Один обработчик и хранит данные, и проверяет правила, и рисует экран.

const todos = [];

const titleInput = document.getElementById("title");
const addButton = document.getElementById("add");
const list = document.getElementById("list");
const info = document.getElementById("info");

addButton.addEventListener("click", () => {
  const title = titleInput.value.trim();

  // Правило приложения спрятано рядом с работой DOM
  if (!title) {
    alert("Пустую задачу добавить нельзя");
    return;
  }

  if (todos.some((todo) => todo.title === title)) {
    alert("Такая задача уже есть");
    return;
  }

  todos.push({
    id: Date.now(),
    title,
    done: false,
  });

  titleInput.value = "";
  render();
});

function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    if (todo.done) item.classList.add("done");

    // Разметка собирается прямо здесь
    item.innerHTML = `
      <input type="checkbox" ${todo.done ? "checked" : ""} />
      <span>${todo.title}</span>
      <button class="ghost">Удалить</button>
    `;

    item.querySelector("input").addEventListener("change", () => {
      todo.done = !todo.done;
      render();
    });

    item.querySelector("button").addEventListener("click", () => {
      const index = todos.findIndex((entry) => entry.id === todo.id);
      todos.splice(index, 1);
      render();
    });

    list.appendChild(item);
  });

  // Счётчик считается во время отрисовки
  const left = todos.filter((todo) => !todo.done).length;
  info.textContent = "Осталось: " + left;
}
