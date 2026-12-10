import unforgettables from "./unforgettables.js";
import contemporary from "./contemporary.js";
import newEra from "./new-era.js";
import classics from "./classics.js";
import mocktails from "./mocktails.js";

const tag = (list, cat, iba = false) => list.map((c) => ({ ...c, cat, iba }));

export const BASE = [
  ...tag(unforgettables, "unforgettables", true),
  ...tag(contemporary, "contemporary", true),
  ...tag(newEra, "new-era", true),
  ...tag(classics, "classics"),
  ...tag(mocktails, "sans"),
];
