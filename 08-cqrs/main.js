// Экран: отправил команду → спросил данные → нарисовал.

import { addTodo, toggleTodo } from "./commands.js";
import { getTodos, getStats } from "./queries.js";

const list = document.getElementById("list");
const info = document.getElementById("info");
const template = document.getElementById("todo-item");

function render() {
  const todos = getTodos();
  const stats = getStats();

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

  info.textContent = stats.remainingText;
}

document.getElementById("add").addEventListener("click", () => {
  const input = document.getElementById("title");
  const result = addTodo(input.value);

  if (!result.ok) {
    alert(result.error);
    return;
  }

  input.value = "";
  render();
});

list.addEventListener("change", (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  toggleTodo(Number(item.dataset.id));
  render();
});

render();
