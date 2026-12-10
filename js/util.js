export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const L = {
  cat: {
    unforgettables: "Inoubliables",
    contemporary: "Classiques contemporains",
    "new-era": "Nouvelle ère",
    classics: "Grands classiques",
    sans: "Sans alcool",
    creation: "Mes créations",
  },
  base: {
    gin: "Gin", vodka: "Vodka", rhum: "Rhum", whisky: "Whisky", tequila: "Tequila", mezcal: "Mezcal",
    cognac: "Cognac & brandy", pisco: "Pisco", cachaca: "Cachaça", grappa: "Grappa", vin: "Vins & bulles",
    liqueur: "Liqueurs & amers", sans: "Sans alcool",
  },
  taste: {
    acide: "Acidulé", amer: "Amer", sucre: "Sucré", fort: "Puissant", fruite: "Fruité", frais: "Rafraîchissant",
    cremeux: "Crémeux", petillant: "Pétillant", herbace: "Herbacé", epice: "Épicé",
  },
  glass: {
    coupe: "Coupe", nicknora: "Nick & Nora", martini: "Verre à martini", rocks: "Old fashioned", highball: "Highball", flute: "Flûte",
    wine: "Verre à vin", copa: "Verre ballon", hurricane: "Hurricane", irish: "Verre à Irish coffee", mug: "Mug en cuivre",
    julep: "Timbale à julep", tiki: "Mug tiki",
  },
  method: {
    shake: "Au shaker", stir: "Au verre à mélange", build: "Directement dans le verre", muddle: "Au pilon",
    blend: "Au blender",
  },
  ice: { none: "Sans glace (servi frappé)", cubes: "Glaçons", big: "Gros glaçon", crushed: "Glace pilée" },
  garnish: {
    "lemon-twist": "Zeste de citron", "orange-twist": "Zeste d'orange", "lemon-slice": "Tranche de citron",
    "orange-slice": "Tranche d'orange", "lime-wheel": "Rondelle de citron vert", "lime-wedge": "Quartier de citron vert",
    grapefruit: "Pamplemousse", cherry: "Cerise", olive: "Olive", mint: "Menthe", basil: "Basilic",
    pineapple: "Ananas", berries: "Fruits rouges", cucumber: "Concombre", celery: "Céleri", chili: "Piment",
    ginger: "Gingembre confit", cinnamon: "Bâton de cannelle", passionfruit: "Fruit de la passion",
    onion: "Oignons grelots", rosemary: "Romarin", nutmeg: "Muscade râpée", "coffee-beans": "Grains de café",
    "sugar-rim": "Bord givré au sucre", "salt-rim": "Bord givré au sel", umbrella: "Ombrelle",
  },
};

export const UNITS = ["ml", "cl", "oz", "trait", "goutte", "cuil. bar", "cuil. café", "pièce", "feuille", "brin", "tranche", "pincée", "complément"];
const PLURAL = new Set(["trait", "goutte", "pièce", "feuille", "brin", "tranche", "pincée"]);
const LIQUID = { ml: 1, cl: 10, oz: 30 };

const frac = (v) => {
  const whole = Math.floor(v + 1e-9);
  const rest = Math.round((v - whole) * 4) / 4;
  const sym = { 0.25: "¼", 0.5: "½", 0.75: "¾" }[rest] || "";
  if (rest === 1) return String(whole + 1);
  return whole ? whole + sym : sym || "0";
};

const num = (v, step) => {
  const r = Math.round(v / step) * step;
  return (Math.round(r * 100) / 100).toString().replace(".", ",");
};

/** Formate une quantité mise à l'échelle et convertie dans l'unité de liquide voulue. */
export function fmtQty(q, unit, factor = 1, target = "ml") {
  if (q == null || unit === "complément") return { qty: "", unit: "", top: true };
  let v = q * factor;
  let u = unit;
  if (LIQUID[unit]) {
    const ml = v * LIQUID[unit];
    u = target;
    v = ml / LIQUID[target];
  }
  let qty;
  if (u === "ml") qty = num(v, v < 10 ? 0.5 : v < 200 ? 1 : 5);
  else if (u === "cl") qty = num(v, 0.25);
  else if (u === "oz") qty = frac(v);
  else qty = Number.isInteger(v) ? String(v) : frac(v);
  if (PLURAL.has(u) && v > 1) u += "s";
  return { qty, unit: u };
}

export function totalMl(ing) {
  return ing.reduce((s, [q, u]) => s + (q != null && LIQUID[u] ? q * LIQUID[u] : 0), 0);
}

export const uid = () => "c-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function stars(n, max = 5) {
  const v = Math.round(n || 0);
  return "★".repeat(v) + "☆".repeat(max - v);
}

export const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
