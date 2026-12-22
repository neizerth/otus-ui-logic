// ViewModel: состояние экрана и команды.
// View не считает остаток сама — она берёт готовый remainingText.

import { model } from "./model.js";

export function createViewModel(onChange) {
  const vm = {
    draft: "",
    todos: [],
    remainingText: "Осталось: 0",

    sync() {
      vm.todos = model.getTodos();
      const left = vm.todos.filter((todo) => !todo.done).length;
      vm.remainingText = "Осталось: " + left;
      onChange();
    },

    add() {
      const result = model.add(vm.draft);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      vm.draft = "";
      vm.sync();
    },

    toggle(id) {
      model.toggle(id);
      vm.sync();
    },
  };

  vm.sync();
  return vm;
}
