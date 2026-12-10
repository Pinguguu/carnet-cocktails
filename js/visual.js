// Illustrations SVG générées : verre + liquide + glace + garnitures.
// viewBox 200×240 ; chaque verre décrit son contour, son bord et son niveau de liquide.

const G = {
  coupe: { bowl: "M38 74 C40 128 70 138 100 138 C130 138 160 128 162 74", rim: [38, 162, 74], fill: 88, stem: [138, 206], base: 36, ice: [70, 96, 130, 130] },
  martini: { bowl: "M32 62 L100 142 L168 62", rim: [32, 168, 62], fill: 76, stem: [142, 206], base: 36, ice: [70, 80, 130, 120] },
  rocks: { bowl: "M50 110 L57 214 L143 214 L150 110", rim: [50, 150, 110], fill: 134, foot: 8, ice: [60, 138, 140, 210] },
  highball: { bowl: "M63 48 L67 214 L133 214 L137 48", rim: [63, 137, 48], fill: 66, foot: 8, ice: [68, 70, 132, 210] },
  flute: { bowl: "M80 30 C78 100 84 148 100 152 C116 148 122 100 120 30", rim: [80, 120, 30], fill: 46, stem: [152, 208], base: 28, ice: [84, 50, 116, 140] },
  wine: { bowl: "M54 56 C46 124 70 152 100 152 C130 152 154 124 146 56", rim: [54, 146, 56], fill: 90, stem: [152, 206], base: 36, ice: [64, 94, 136, 145] },
  hurricane: { bowl: "M70 34 C50 76 60 112 80 130 C94 144 86 170 80 186 L120 186 C114 170 106 144 120 130 C140 112 150 76 130 34", rim: [70, 130, 34], fill: 50, stem: [186, 204], base: 30, ice: [70, 56, 130, 126] },
  irish: { bowl: "M58 56 L68 168 L132 168 L142 56", rim: [58, 142, 56], fill: 70, stem: [168, 194], base: 32, handle: true },
  mug: { opaque: "copper", bowl: "M52 90 L57 214 L143 214 L148 90", rim: [52, 148, 90], handle: true },
  julep: { opaque: "silver", bowl: "M58 92 L65 214 L135 214 L142 92", rim: [58, 142, 92] },
  tiki: { opaque: "tiki", bowl: "M60 66 C52 120 56 182 66 214 L134 214 C144 182 148 120 140 66", rim: [60, 140, 66] },
};

const GLASS_STROKE = "#eadfc8";
let seq = 0;

function rng(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

function shade(hex, amt) {
  const n = parseInt(hex.replace("#", ""), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

const safeColor = (c, d) => (/^#[0-9a-f]{6}$/i.test(c || "") ? c : d);

/* ---------------- Garnitures ---------------- */
function wheel(x, y, r, peel, flesh) {
  let seg = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    seg += `<line x1="${x}" y1="${y}" x2="${(x + Math.cos(a) * (r - 4)).toFixed(1)}" y2="${(y + Math.sin(a) * (r - 4)).toFixed(1)}"/>`;
  }
  return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${peel}"/><circle cx="${x}" cy="${y}" r="${r - 2.5}" fill="#fbf3d9"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="${flesh}"/><g stroke="#fbf3d9" stroke-width="1.2" opacity=".85">${seg}</g></g>`;
}

const CITRUS = {
  "lemon-slice": ["#f1cf3a", "#f6e27a"],
  "orange-slice": ["#e8801c", "#f5a640"],
  "lime-wheel": ["#5f9e2f", "#a9d36b"],
  grapefruit: ["#e8805a", "#f4a08a"],
  cucumber: ["#3f7a3a", "#cfe7b5"],
};

function garnishSVG(key, g, ctx) {
  const [l, r, y] = g.rim;
  const cx = (l + r) / 2;
  switch (key) {
    case "lemon-slice": case "orange-slice": case "lime-wheel": case "grapefruit": case "cucumber": {
      const [p, f] = CITRUS[key];
      const k = ctx.slot++;
      return wheel(r - 6 - k * 22, y - 4 - k * 2, 16, p, f);
    }
    case "lime-wedge":
      return `<g transform="translate(${r - 8} ${y - 6}) rotate(-20)"><path d="M0 0 L30 -6 A30 30 0 0 1 14 22 Z" fill="#5f9e2f"/><path d="M4 1 L27 -4 A26 26 0 0 1 13 18 Z" fill="#b5dc78"/></g>`;
    case "lemon-twist": case "orange-twist": {
      const c = key === "lemon-twist" ? "#f1cf3a" : "#ea8a24";
      return `<path d="M${r - 4} ${y + 4} c 10 -6 18 -20 8 -26 c -9 -5 -16 6 -6 12 c 8 5 18 -4 18 -16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    }
    case "cherry":
      return `<g><path d="M${l + 26} ${y - 4} q 4 -18 18 -24" fill="none" stroke="#5b3a1a" stroke-width="2"/><circle cx="${l + 24}" cy="${y}" r="8" fill="#a3122a"/><circle cx="${l + 21}" cy="${y - 3}" r="2.4" fill="#f6b4bf" opacity=".8"/></g>`;
    case "olive": {
      const bx = cx + 4, by = ctx.fill + 22;
      return `<g><line x1="${r + 6}" y1="${y - 28}" x2="${cx - 14}" y2="${ctx.fill + 40}" stroke="#c9a66b" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="${bx}" cy="${by}" rx="8" ry="6.5" fill="#6f8a2c" transform="rotate(-50 ${bx} ${by})"/><circle cx="${bx - 3}" cy="${by - 3}" r="2.4" fill="#c4362a"/><ellipse cx="${bx + 13}" cy="${by - 16}" rx="8" ry="6.5" fill="#7d9933" transform="rotate(-50 ${bx + 13} ${by - 16})"/><circle cx="${bx + 10}" cy="${by - 19}" r="2.4" fill="#c4362a"/></g>`;
    }
    case "mint": case "basil": {
      const c1 = key === "mint" ? "#3f8f4a" : "#2f6e32", c2 = key === "mint" ? "#64b56c" : "#4d9a4a";
      const s = key === "basil" ? 1.2 : 1;
      const bx = cx + 18, by = y - 6;
      const leaf = (a, d, c) => `<ellipse cx="${bx}" cy="${by - d}" rx="${6 * s}" ry="${11 * s}" fill="${c}" transform="rotate(${a} ${bx} ${by})"/>`;
      return `<g>${leaf(-40, 12, c1)}${leaf(30, 12, c2)}${leaf(-5, 16, c1)}${leaf(-70, 8, c2)}${leaf(60, 8, c1)}<line x1="${bx}" y1="${by + 6}" x2="${bx}" y2="${by - 18}" stroke="#2c5e2e" stroke-width="1.5"/></g>`;
    }
    case "pineapple":
      return `<g transform="translate(${r - 4} ${y - 2})"><path d="M-6 -10 l6 -22 l4 18 l6 -20 l2 22 l8 -16 l-4 22z" fill="#3f8a3a"/><path d="M-14 -8 h34 l-6 26 h-22z" fill="#f2c33a"/><path d="M-12 0 h30 M-10 8 h26" stroke="#d99a1a" stroke-width="1.5"/></g>`;
    case "berries": {
      let s = "";
      const pts = [[0, 0], [9, -3], [4, -9], [-7, -5], [13, 5]];
      for (const [dx, dy] of pts) s += `<circle cx="${cx - 2 + dx}" cy="${y - 8 + dy}" r="5.5" fill="#4a1236"/><circle cx="${cx - 3.5 + dx}" cy="${y - 9.5 + dy}" r="1.6" fill="#a04a80"/>`;
      return `<g>${s}</g>`;
    }
    case "celery":
      return `<g><path d="M${cx + 14} ${ctx.fill + 40} L${cx + 26} ${y - 46}" stroke="#a8c86a" stroke-width="9" stroke-linecap="round"/><path d="M${cx + 26} ${y - 46} l-12 -14 M${cx + 26} ${y - 46} l4 -18 M${cx + 26} ${y - 46} l14 -10" stroke="#5f9e3a" stroke-width="5" stroke-linecap="round"/></g>`;
    case "chili":
      return `<path d="M${r - 10} ${y - 2} c 4 -10 18 -14 30 -6 c -10 0 -20 6 -26 12z" fill="#c4241e"/><path d="M${r + 20} ${y - 8} l6 -4" stroke="#3f7a3a" stroke-width="3" stroke-linecap="round"/>`;
    case "ginger":
      return `<g><line x1="${r - 2}" y1="${y + 6}" x2="${r + 14}" y2="${y - 34}" stroke="#c9a66b" stroke-width="2.4"/><rect x="${r + 2}" y="${y - 24}" width="12" height="12" rx="2" fill="#e8c57a" transform="rotate(20 ${r + 8} ${y - 18})"/></g>`;
    case "umbrella":
      return `<g transform="translate(${l + 18} ${y - 6}) rotate(-25)"><line x1="0" y1="10" x2="0" y2="-34" stroke="#d8c8a0" stroke-width="2"/><path d="M-26 -30 Q0 -58 26 -30 Q13 -36 0 -30 Q-13 -36 -26 -30z" fill="#d24a6a"/><path d="M0 -30 Q0 -52 0 -44" stroke="#f6d36a" stroke-width="2"/><path d="M-13 -33 Q-6 -50 0 -46 M13 -33 Q6 -50 0 -46" stroke="#f6d36a" stroke-width="1.5" fill="none"/></g>`;
    case "nutmeg": {
      const rnd = rng("n" + ctx.seed);
      let s = "";
      for (let i = 0; i < 16; i++) s += `<circle cx="${(cx - 26 + rnd() * 52).toFixed(1)}" cy="${(ctx.fill + 1 + rnd() * 4).toFixed(1)}" r="${(0.8 + rnd()).toFixed(1)}" fill="#7a4a24"/>`;
      return `<g>${s}</g>`;
    }
    case "coffee-beans": {
      let s = "";
      for (const dx of [-14, 0, 14]) s += `<g transform="rotate(${dx * 2} ${cx + dx} ${ctx.fill + 3})"><ellipse cx="${cx + dx}" cy="${ctx.fill + 3}" rx="5.5" ry="3.6" fill="#3b2012"/><path d="M${cx + dx - 4} ${ctx.fill + 3} q4 -2 8 0" stroke="#8a5a34" stroke-width="1" fill="none"/></g>`;
      return `<g>${s}</g>`;
    }
    default:
      return "";
  }
}

/* ---------------- Verre ---------------- */
export function cocktailSVG(c, { size = "", animate = true } = {}) {
  const g = G[c.glass] || G.coupe;
  const id = "v" + ++seq;
  const col = safeColor(c.color, "#d9b56a");
  const col2 = safeColor(c.color2, shade(col, -0.25));
  const rnd = rng(c.id || c.name || "x");
  const [l, r, ry] = g.rim;
  const cx = (l + r) / 2;
  const fill = g.opaque ? ry + 6 : g.fill;
  const clip = g.bowl + " Z";
  const garn = c.garnish || [];
  const ctx = { slot: 0, fill, seed: c.id || c.name };
  const back = [], front = [];
  const parts = [];

  parts.push(`<defs>
    <clipPath id="${id}b"><path d="${clip}"/></clipPath>
    <clipPath id="${id}l"><rect x="0" y="${fill}" width="200" height="240"/></clipPath>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(col, 0.08)}"/><stop offset="1" stop-color="${c.color2 ? col2 : shade(col, -0.22)}"/></linearGradient>
    <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="0">${metal(g.opaque)}</linearGradient>
  </defs>`);

  // Ombre au sol
  parts.push(`<ellipse cx="100" cy="222" rx="54" ry="6" fill="#000" opacity=".35"/>`);

  // Pied / tige
  if (g.stem) {
    parts.push(`<path d="M100 ${g.stem[0]} V${g.stem[1]}" stroke="${GLASS_STROKE}" stroke-width="3.2" opacity=".7"/>`);
    parts.push(`<ellipse cx="100" cy="${g.stem[1] + 4}" rx="${g.base}" ry="5.5" fill="${GLASS_STROKE}" fill-opacity=".14" stroke="${GLASS_STROKE}" stroke-opacity=".6" stroke-width="1.6"/>`);
  }

  // Garnitures piquées derrière (paille)
  const tallIce = c.ice === "crushed" && ["highball", "rocks", "tiki", "julep", "mug", "hurricane"].includes(c.glass);
  if (tallIce) back.push(`<path d="M${cx - 6} ${fill + 60} L${cx + 26} ${ry - 44}" stroke="#1b1410" stroke-width="7" stroke-linecap="round"/><path d="M${cx - 6} ${fill + 60} L${cx + 26} ${ry - 44}" stroke="#d4af6a" stroke-width="7" stroke-dasharray="6 8" stroke-linecap="round" opacity=".8"/>`);
  for (const k of garn) if (["celery", "olive", "umbrella"].includes(k)) back.push(garnishSVG(k, g, ctx));
  parts.push(back.join(""));

  if (g.opaque) {
    // Liquide visible en surface + corps opaque
    if (g.handle) parts.push(`<path d="M${r - 3} ${ry + 26} c 30 0 30 66 0 66" fill="none" stroke="url(#${id}m)" stroke-width="10"/>`);
    parts.push(`<path d="${clip}" fill="url(#${id}m)"/>`);
    if (g.opaque === "tiki") parts.push(tikiFace(cx, ry));
    if (g.opaque === "silver") parts.push(frost(g, rnd));
    parts.push(`<ellipse cx="${cx}" cy="${ry}" rx="${(r - l) / 2}" ry="7" fill="${shade(col, -0.1)}" stroke="${shade(metalBase(g.opaque), 0.25)}" stroke-width="2"/>`);
    if (c.ice && c.ice !== "none") parts.push(iceTop(cx, ry, (r - l) / 2 - 6, c.ice === "crushed", rnd));
  } else {
    // Verre transparent : liquide découpé par le verre
    parts.push(`<path d="${clip}" fill="#fff" fill-opacity=".045"/>`);
    let liquid = `<rect x="0" y="${fill}" width="200" height="240" fill="url(#${id}g)" opacity=".93"/>`;
    liquid += `<ellipse cx="${cx}" cy="${fill}" rx="${r - l}" ry="4" fill="${shade(col, 0.28)}" opacity=".9"/>`;
    let inside = "";
    if (c.ice === "cubes" || c.ice === "big") inside += cubes(g, c.ice === "big", rnd);
    if (c.ice === "crushed") inside += crushed(g, fill, rnd);
    if (c.bubbles) inside += bubbles(g, fill, rnd, animate);
    if (c.foam) {
      const fd = c.foamDepth || 9;
      inside += `<rect x="0" y="${fill - 1}" width="200" height="${fd}" fill="${safeColor(c.foamColor, "#f6eedb")}" opacity=".95"/>`;
      inside += `<rect x="0" y="${fill + fd - 2}" width="200" height="3" fill="${safeColor(c.foamColor, "#f6eedb")}" opacity=".45"/>`;
    }
    parts.push(`<g clip-path="url(#${id}b)"><g clip-path="url(#${id}l)">${liquid}${inside}</g>`);
    if (c.ice === "crushed") parts.push(crushedTop(cx, fill, r - l, rnd));
    // Reflet
    parts.push(`<path d="M${l + 9} ${ry + 10} Q${l + 12} ${(ry + (g.stem ? g.stem[0] : 214)) / 2} ${l + 20} ${(g.stem ? g.stem[0] : 214) - 12}" stroke="#fff" stroke-width="3.5" fill="none" opacity=".16" stroke-linecap="round"/></g>`);
    // Fond épais
    if (g.foot) parts.push(`<path d="M${l + 7} 214 L${r - 7} 214 L${r - 7.5} ${214 + g.foot} L${l + 7.5} ${214 + g.foot} Z" fill="${GLASS_STROKE}" fill-opacity=".18" stroke="${GLASS_STROKE}" stroke-opacity=".5" stroke-width="1.4"/>`);
    if (g.handle) parts.push(`<path d="M${r - 4} ${ry + 18} c 34 2 34 70 -6 72" fill="none" stroke="${GLASS_STROKE}" stroke-opacity=".55" stroke-width="5"/>`);
    // Contour
    parts.push(`<path d="${g.bowl}" fill="none" stroke="${GLASS_STROKE}" stroke-opacity=".72" stroke-width="2.2" stroke-linejoin="round"/>`);
    parts.push(`<ellipse cx="${cx}" cy="${ry}" rx="${(r - l) / 2}" ry="4.5" fill="none" stroke="${GLASS_STROKE}" stroke-opacity=".6" stroke-width="1.6"/>`);
  }

  // Bord givré sucre/sel
  for (const k of garn) {
    if (k === "sugar-rim" || k === "salt-rim") {
      const tint = k === "salt-rim" ? "#ffffff" : "#f8ecd0";
      parts.push(`<g clip-path="url(#${id}r)"><path d="${g.bowl}" fill="none" stroke="${tint}" stroke-width="7" stroke-dasharray="1.5 2.2" stroke-linecap="round" opacity=".95"/></g>`);
      parts[0] = parts[0].replace("</defs>", `<clipPath id="${id}r"><rect x="0" y="${ry - 3}" width="200" height="12"/></clipPath></defs>`);
      parts.push(`<ellipse cx="${cx}" cy="${ry}" rx="${(r - l) / 2}" ry="4.5" fill="none" stroke="${tint}" stroke-width="4" stroke-dasharray="1.5 2.2" stroke-linecap="round"/>`);
    }
  }

  for (const k of garn) if (!["celery", "olive", "umbrella", "sugar-rim", "salt-rim"].includes(k)) front.push(garnishSVG(k, g, ctx));
  parts.push(front.join(""));

  const label = `Illustration : ${c.name || "cocktail"}`;
  return `<svg class="cocktail-svg ${size}" viewBox="0 0 200 240" role="img" aria-label="${label.replace(/"/g, "")}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg>`;
}

function metalBase(kind) {
  return kind === "copper" ? "#b8643a" : kind === "silver" ? "#b9bcc0" : "#7a4a2a";
}
function metal(kind) {
  const b = metalBase(kind || "copper");
  return `<stop offset="0" stop-color="${shade(b, -0.35)}"/><stop offset=".3" stop-color="${shade(b, 0.25)}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${shade(b, -0.45)}"/>`;
}

function tikiFace(cx, ry) {
  const y = ry + 40;
  return `<g stroke="#3a1f10" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85">
    <path d="M${cx - 30} ${y} h22 M${cx + 8} ${y} h22"/>
    <rect x="${cx - 26}" y="${y + 6}" width="14" height="10" rx="2"/><rect x="${cx + 12}" y="${y + 6}" width="14" height="10" rx="2"/>
    <path d="M${cx} ${y + 10} v26 h-8"/>
    <rect x="${cx - 26}" y="${y + 50}" width="52" height="18" rx="4"/>
    <path d="M${cx - 13} ${y + 50} v18 M${cx} ${y + 50} v18 M${cx + 13} ${y + 50} v18"/>
  </g>`;
}

function frost(g, rnd) {
  let s = "";
  for (let i = 0; i < 60; i++) s += `<circle cx="${(g.rim[0] + 10 + rnd() * (g.rim[1] - g.rim[0] - 20)).toFixed(1)}" cy="${(g.rim[2] + 12 + rnd() * 110).toFixed(1)}" r="${(0.6 + rnd() * 1.4).toFixed(1)}" fill="#fff" opacity=".55"/>`;
  return s;
}

function cubes(g, big, rnd) {
  const [x1, y1, x2, y2] = g.ice || [70, 100, 130, 200];
  if (big) {
    const s = Math.min(x2 - x1 - 6, 62);
    const x = (x1 + x2) / 2 - s / 2, y = Math.max(y1, y2 - s - 6);
    return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="5" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" transform="rotate(-6 ${x + s / 2} ${y + s / 2})"/>`;
  }
  let out = "";
  const s = Math.min(30, (x2 - x1) / 2.2);
  const n = Math.max(2, Math.floor((y2 - y1) / (s * 0.9)));
  for (let i = 0; i < n; i++) {
    const x = x1 + rnd() * (x2 - x1 - s);
    const y = y1 + 4 + i * ((y2 - y1 - s) / Math.max(1, n - 1));
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s}" height="${s}" rx="4" fill="#fff" fill-opacity=".13" stroke="#fff" stroke-opacity=".42" stroke-width="1.3" transform="rotate(${(rnd() * 40 - 20).toFixed(0)} ${(x + s / 2).toFixed(1)} ${(y + s / 2).toFixed(1)})"/>`;
  }
  return out;
}

function crushed(g, fill, rnd) {
  let out = "";
  const [x1, , x2] = g.ice || [60, 0, 140];
  for (let i = 0; i < 70; i++) {
    const x = x1 + rnd() * (x2 - x1), y = fill + rnd() * 140, s = 4 + rnd() * 6;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${(s * 0.8).toFixed(1)}" rx="1.5" fill="#fff" opacity="${(0.12 + rnd() * 0.25).toFixed(2)}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return out;
}

function crushedTop(cx, y, w, rnd) {
  let out = "";
  for (let i = 0; i < 26; i++) {
    const x = cx - w / 2.6 + rnd() * (w / 1.3), yy = y - 3 - rnd() * 8, s = 4 + rnd() * 5;
    out += `<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${s.toFixed(1)}" height="${(s * 0.8).toFixed(1)}" rx="1.5" fill="#f4f8fa" opacity="${(0.55 + rnd() * 0.4).toFixed(2)}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${yy.toFixed(1)})"/>`;
  }
  return out;
}

function iceTop(cx, y, w, crushedIce, rnd) {
  if (crushedIce) return crushedTop(cx, y + 2, w * 2, rnd);
  return `<rect x="${cx - 26}" y="${y - 14}" width="22" height="20" rx="3" fill="#eef6f8" opacity=".75" transform="rotate(-12 ${cx - 15} ${y - 4})"/><rect x="${cx + 4}" y="${y - 12}" width="20" height="18" rx="3" fill="#eef6f8" opacity=".6" transform="rotate(14 ${cx + 14} ${y - 3})"/>`;
}

function bubbles(g, fill, rnd, animate) {
  let out = "";
  const [x1, , x2] = g.ice || [g.rim[0] + 10, 0, g.rim[1] - 10];
  for (let i = 0; i < 14; i++) {
    const x = x1 + rnd() * (x2 - x1), y = fill + 10 + rnd() * 140;
    const d = (rnd() * 4).toFixed(2);
    out += `<circle class="${animate ? "bubble" : ""}" style="animation-delay:-${d}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + rnd() * 1.8).toFixed(1)}" fill="#fff" opacity=".55"/>`;
  }
  return out;
}

export const GLASS_KEYS = Object.keys(G);
