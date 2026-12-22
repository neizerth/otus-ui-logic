import { createViewModel } from "./view-model.js";
import { bind } from "./bind.js";

let render = () => {};
const vm = createViewModel(() => render());
render = bind(vm);
render();
