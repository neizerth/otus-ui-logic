// Ответственность: показать список и сообщить о действиях пользователя.
// Этот файл меняют, когда меняется вёрстка.

const list = document.getElementById("list");
const info = document.getElementById("info");
const template = document.getElementById("todo-item");

export function render(todos, remaining) {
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
}

export function onAdd(handler) {
  document.getElementById("add").addEventListener("click", () => {
    const input = document.getElementById("title");
    handler(input.value);
    input.value = "";
  });
}

export function onToggle(handler) {
  list.addEventListener("change", (event) => {
    const item = event.target.closest("li");
    if (item) handler(Number(item.dataset.id));
  });
}

export function onRemove(handler) {
  list.addEventListener("click", (event) => {
    if (!event.target.matches("button")) return;
    const item = event.target.closest("li");
    if (item) handler(Number(item.dataset.id));
  });
}
