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

export function setActiveFilter(filter) {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
}
