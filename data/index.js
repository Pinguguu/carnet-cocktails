import unforgettables from "./unforgettables.js";
import contemporary from "./contemporary.js";
import newEra from "./new-era.js";

const tag = (list, cat) => list.map((c) => ({ ...c, cat, iba: true }));

export const BASE = [
  ...tag(unforgettables, "unforgettables"),
  ...tag(contemporary, "contemporary"),
  ...tag(newEra, "new-era"),
];
