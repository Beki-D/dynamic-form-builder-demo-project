import { formHandlers } from "./handlers/form/index.js";
import { mapHandlers } from "./handlers/map/index.js";

export const handlers = [
  ...formHandlers,
  ...mapHandlers,
];
