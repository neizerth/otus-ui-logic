// Controller: принимает действие, вызывает Model, обновляет View.

import { model } from "./model.js";
import { view } from "./view.js";

function refresh() {
  view.render(model.getTodos(), model.getRemainingCount());
}

export const controller = {
  start() {
    view.bindAdd(() => {
      const result = model.add(view.readTitle());
      if (!result.ok) {
        view.showError(result.error);
        return;
      }
      view.clearTitle();
      refresh();
    });

    view.bindToggle((id) => {
      model.toggle(id);
      refresh();
    });

    view.bindRemove((id) => {
      model.remove(id);
      refresh();
    });

    refresh();
  },
};
