import { BASE } from "../data/index.js";
import * as db from "./db.js";
import { uid } from "./util.js";

const baseById = new Map(BASE.map((c) => [c.id, c]));
const records = new Map(); // modifications des classiques + créations
const photos = new Map(); // id -> objectURL
let hidden = new Set();
let favs = new Set();
let menu = { title: "La Carte", subtitle: "Cocktails de la maison", ids: [], prices: {} };
let prefs = { unit: "ml" };
const listeners = new Set();

export const onChange = (fn) => listeners.add(fn);
const emit = () => listeners.forEach((fn) => fn());

export async function init() {
  for (const [k, v] of await db.entries("records")) records.set(k, v);
  for (const [k, v] of await db.entries("photos")) photos.set(k, URL.createObjectURL(v));
  hidden = new Set((await db.get("kv", "hidden")) || []);
  favs = new Set((await db.get("kv", "favs")) || []);
  menu = { ...menu, ...((await db.get("kv", "menu")) || {}) };
  prefs = { ...prefs, ...((await db.get("kv", "prefs")) || {}) };
}

/* ---------- Lecture ---------- */
export function all() {
  const out = [];
  for (const c of BASE) if (!hidden.has(c.id)) out.push(records.get(c.id) || c);
  for (const r of records.values()) if (!baseById.has(r.id)) out.push(r);
  return out;
}
export const get = (id) => (hidden.has(id) ? null : records.get(id) || baseById.get(id) || null);
export const original = (id) => baseById.get(id) || null;
export const isBase = (id) => baseById.has(id);
export const isModified = (id) => baseById.has(id) && records.has(id);
export const hiddenList = () => [...hidden].map((id) => baseById.get(id)).filter(Boolean);
export const photoURL = (id) => photos.get(id) || null;

/* ---------- Écriture ---------- */
const RECIPE_KEYS = ["ing", "steps"];
const sameRecipe = (a, b) => RECIPE_KEYS.every((k) => JSON.stringify(a[k]) === JSON.stringify(b[k]));

export async function save(c) {
  const prev = get(c.id);
  const now = new Date().toISOString();
  const rec = { ...c, id: c.id || uid(), updated: now };
  rec.created ??= prev?.created || now;
  // Carnet de création : on archive la recette précédente quand elle change.
  if (rec.cat === "creation" && prev && !sameRecipe(prev, rec)) {
    const snap = { date: prev.updated || prev.created || now, ing: prev.ing, steps: prev.steps, note: prev.versionNote || "" };
    rec.versions = [snap, ...(prev.versions || [])].slice(0, 30);
  }
  records.set(rec.id, rec);
  await db.put("records", rec.id, rec);
  emit();
  return rec;
}

export async function patch(id, fields) {
  const cur = get(id);
  if (!cur) return;
  const rec = { ...cur, ...fields };
  records.set(id, rec);
  await db.put("records", id, rec);
  emit();
  return rec;
}

export async function remove(id) {
  if (baseById.has(id)) {
    hidden.add(id);
    await db.put("kv", "hidden", [...hidden]);
  }
  records.delete(id);
  await db.del("records", id);
  await setPhoto(id, null);
  favs.delete(id);
  await db.put("kv", "favs", [...favs]);
  if (menu.ids.includes(id)) await setMenu({ ids: menu.ids.filter((x) => x !== id) });
  emit();
}

export async function unhide(id) {
  hidden.delete(id);
  await db.put("kv", "hidden", [...hidden]);
  emit();
}

export async function resetOriginal(id) {
  records.delete(id);
  await db.del("records", id);
  emit();
}

export async function setPhoto(id, blob) {
  if (photos.has(id)) URL.revokeObjectURL(photos.get(id));
  photos.delete(id);
  if (blob) {
    await db.put("photos", id, blob);
    photos.set(id, URL.createObjectURL(blob));
  } else {
    await db.del("photos", id);
  }
  emit();
}

/* ---------- Favoris, carte, préférences ---------- */
export const isFav = (id) => favs.has(id);
export async function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  await db.put("kv", "favs", [...favs]);
  emit();
}

export const getMenu = () => menu;
export async function setMenu(m) {
  menu = { ...menu, ...m };
  await db.put("kv", "menu", menu);
  emit();
}
export const onMenu = (id) => menu.ids.includes(id);
export async function toggleMenu(id) {
  await setMenu({ ids: onMenu(id) ? menu.ids.filter((x) => x !== id) : [...menu.ids, id] });
}

export const getPrefs = () => prefs;
export async function setPrefs(p) {
  prefs = { ...prefs, ...p };
  await db.put("kv", "prefs", prefs);
}

/* ---------- Sauvegarde / restauration ---------- */
const blobToDataURL = (b) =>
  new Promise((res) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.readAsDataURL(b);
  });

export async function exportAll() {
  const ph = {};
  for (const [k, v] of await db.entries("photos")) ph[k] = await blobToDataURL(v);
  return {
    app: "carnet-cocktails",
    version: 1,
    exported: new Date().toISOString(),
    records: [...records.values()],
    hidden: [...hidden],
    favs: [...favs],
    menu,
    prefs,
    photos: ph,
  };
}

export async function importAll(data, { replace = false } = {}) {
  if (data?.app !== "carnet-cocktails") throw new Error("Ce fichier n'est pas une sauvegarde du Carnet.");
  if (replace) await wipe(false);
  for (const r of data.records || []) {
    records.set(r.id, r);
    await db.put("records", r.id, r);
  }
  for (const [id, url] of Object.entries(data.photos || {})) {
    const blob = await (await fetch(url)).blob();
    await setPhoto(id, blob);
  }
  hidden = new Set([...(replace ? [] : hidden), ...(data.hidden || [])]);
  favs = new Set([...(replace ? [] : favs), ...(data.favs || [])]);
  await db.put("kv", "hidden", [...hidden]);
  await db.put("kv", "favs", [...favs]);
  if (data.menu) await setMenu(data.menu);
  if (data.prefs) await setPrefs(data.prefs);
  emit();
  return (data.records || []).length;
}

export async function wipe(notify = true) {
  for (const s of ["records", "photos", "kv"]) await db.clear(s);
  photos.forEach((u) => URL.revokeObjectURL(u));
  records.clear();
  photos.clear();
  hidden = new Set();
  favs = new Set();
  menu = { title: "La Carte", subtitle: "Cocktails de la maison", ids: [], prices: {} };
  if (notify) emit();
}
