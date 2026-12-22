// View: рисует готовые данные и сообщает о действиях пользователя.
// Сама не решает, можно ли добавить задачу.

const list = document.getElementById("list");
const info = document.getElementById("info");
const titleInput = document.getElementById("title");
const template = document.getElementById("todo-item");

export const view = {
  render(todos, remaining) {
    list.innerHTML = "";

    todos.forEach((todo) => {
      const node = template.content.cloneNode(true);
      const item = node.querySelector("li");

      item.dataset.id = String(todo.id);
      item.querySelector(".title").textContent = todo.title;
      item.querySelector("input").checked = todo.done;
      if (todo.done) item.classList.add("done");

      list.appendChild(node);
    });

    info.textContent = "Осталось: " + remaining;
  },

  readTitle() {
    return titleInput.value;
  },

  clearTitle() {
    titleInput.value = "";
  },

  showError(message) {
    alert(message);
  },

  bindAdd(handler) {
    document.getElementById("add").addEventListener("click", handler);
  },

  bindToggle(handler) {
    list.addEventListener("change", (event) => {
      const item = event.target.closest("li");
      if (item) handler(Number(item.dataset.id));
    });
  },

  bindRemove(handler) {
    list.addEventListener("click", (event) => {
      if (!event.target.matches("button")) return;
      const item = event.target.closest("li");
      if (item) handler(Number(item.dataset.id));
    });
  },
};
