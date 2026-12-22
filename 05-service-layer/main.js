// Экран тонкий: читает действие пользователя, вызывает сервис, рисует ответ.

import { todoService } from "./todo-service.js";
import { render, setActiveFilter } from "./view.js";

let filter = "all";

function refresh() {
  render(todoService.list(filter), todoService.remaining());
  setActiveFilter(filter);
}

document.getElementById("add").addEventListener("click", () => {
  const input = document.getElementById("title");
  const result = todoService.add(input.value);

  if (!result.ok) {
    alert(result.error);
    return;
  }

  input.value = "";
  refresh();
});

document.getElementById("list").addEventListener("change", (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  todoService.toggle(Number(item.dataset.id));
  refresh();
});

document.getElementById("list").addEventListener("click", (event) => {
  if (!event.target.matches("button")) return;
  const item = event.target.closest("li");
  if (!item) return;
  todoService.remove(Number(item.dataset.id));
  refresh();
});

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  filter = button.dataset.filter;
  refresh();
});

refresh();
