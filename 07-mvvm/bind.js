// Простая связка View и ViewModel.
// В Vue или Angular похожую работу делает фреймворк.

export function bind(vm) {
  const titleInput = document.getElementById("title");
  const list = document.getElementById("list");
  const template = document.getElementById("todo-item");
  const remaining = document.querySelector("[data-bind-text='remainingText']");

  titleInput.addEventListener("input", () => {
    vm.draft = titleInput.value;
  });

  document.querySelector("[data-command='add']").addEventListener("click", () => {
    vm.add();
  });

  list.addEventListener("change", (event) => {
    const item = event.target.closest("li");
    if (item) vm.toggle(Number(item.dataset.id));
  });

  return function render() {
    titleInput.value = vm.draft;
    remaining.textContent = vm.remainingText;
    list.innerHTML = "";

    vm.todos.forEach((todo) => {
      const node = template.content.cloneNode(true);
      const item = node.querySelector("li");
      item.dataset.id = String(todo.id);
      item.querySelector(".title").textContent = todo.title;
      item.querySelector("input").checked = todo.done;
      if (todo.done) item.classList.add("done");
      list.appendChild(node);
    });
  };
}
