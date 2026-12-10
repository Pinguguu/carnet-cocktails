// Illustrations SVG générées, style « encre et aquarelle » sur papier.
// viewBox 200×240 ; chaque verre décrit son contour, son bord et son niveau de liquide.
// Les filtres (trait tremblé, lavis, grain) sont partagés : voir FILTER_DEFS, injecté une fois dans la page.

const G = {
  coupe: { bowl: "M38 74 C40 128 70 138 100 138 C130 138 160 128 162 74", rim: [38, 162, 74], fill: 88, stem: [138, 206], base: 36, ice: [70, 96, 130, 130] },
  nicknora: { bowl: "M56 70 C54 126 78 140 100 140 C122 140 146 126 144 70", rim: [56, 144, 70], fill: 84, stem: [140, 206], base: 30, ice: [70, 90, 130, 130] },
  martini: { bowl: "M32 62 L100 142 L168 62", rim: [32, 168, 62], fill: 76, stem: [142, 206], base: 36, ice: [70, 80, 130, 120] },
  rocks: { bowl: "M50 110 L57 214 L143 214 L150 110", rim: [50, 150, 110], fill: 134, foot: 8, ice: [60, 138, 140, 210] },
  highball: { bowl: "M63 48 L67 214 L133 214 L137 48", rim: [63, 137, 48], fill: 66, foot: 8, ice: [68, 70, 132, 210] },
  flute: { bowl: "M80 30 C78 100 84 148 100 152 C116 148 122 100 120 30", rim: [80, 120, 30], fill: 46, stem: [152, 208], base: 28, ice: [84, 50, 116, 140] },
  wine: { bowl: "M54 56 C46 124 70 152 100 152 C130 152 154 124 146 56", rim: [54, 146, 56], fill: 90, stem: [152, 206], base: 36, ice: [64, 94, 136, 145] },
  copa: { bowl: "M44 52 C30 126 62 162 100 162 C138 162 170 126 156 52", rim: [44, 156, 52], fill: 92, stem: [162, 206], base: 36, ice: [56, 96, 144, 150] },
  hurricane: { bowl: "M70 34 C50 76 60 112 80 130 C94 144 86 170 80 186 L120 186 C114 170 106 144 120 130 C140 112 150 76 130 34", rim: [70, 130, 34], fill: 50, stem: [186, 204], base: 30, ice: [70, 56, 130, 126] },
  irish: { bowl: "M58 56 L68 168 L132 168 L142 56", rim: [58, 142, 56], fill: 70, stem: [168, 194], base: 32, handle: true },
  mug: { opaque: "copper", bowl: "M52 90 L57 214 L143 214 L148 90", rim: [52, 148, 90], handle: true },
  julep: { opaque: "silver", bowl: "M58 92 L65 214 L135 214 L142 92", rim: [58, 142, 92] },
  tiki: { opaque: "tiki", bowl: "M60 66 C52 120 56 182 66 214 L134 214 C144 182 148 120 140 66", rim: [60, 140, 66] },
};

const INK = "#1e1c1a";
let seq = 0;

/** Filtres et motifs partagés par toutes les illustrations (à insérer une seule fois dans la page). */
export const FILTER_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <filter id="wc-ink" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="wc-soft-1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.8"/></filter>
  <filter id="wc-soft" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>
</defs></svg>`;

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
const ink = (w = 1.2) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------------- Garnitures ---------------- */
function wheel(x, y, r, peel, flesh) {
  let seg = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    seg += `M${x} ${y} L${(x + Math.cos(a) * (r - 4.5)).toFixed(1)} ${(y + Math.sin(a) * (r - 4.5)).toFixed(1)} `;
  }
  return `<g filter="url(#wc-ink)">
    <circle cx="${x}" cy="${y}" r="${r}" fill="${peel}" ${ink(1.5)}/>
    <circle cx="${x}" cy="${y}" r="${r - 2.6}" fill="#fbf5e2"/>
    <circle cx="${x}" cy="${y}" r="${r - 4.2}" fill="${flesh}"/>
    <path d="${seg}" stroke="#fbf5e2" stroke-width="1.4"/>
    <circle cx="${x}" cy="${y}" r="${r - 4.2}" fill="none" ${ink(0.6)} opacity=".5"/>
    <path d="M${x - r * 0.55} ${y - r * 0.5} a ${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.6} ${-r * 0.25}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>
  </g>`;
}

const CITRUS = {
  "lemon-slice": ["#e9c335", "#f4dc72"],
  "orange-slice": ["#e0781c", "#f2a046"],
  "lime-wheel": ["#5a952c", "#acd270"],
  grapefruit: ["#e27a56", "#f29c86"],
  cucumber: ["#3d7436", "#d2e8b8"],
};

function leaf(x, y, a, s, fill) {
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 C7 -6 7 -17 0 -24 C-7 -17 -7 -6 0 0 Z" fill="${fill}" ${ink(1.1 / s)}/><path d="M0 -2 V-21 M0 -9 l3.5 -3 M0 -14 l-3.5 -3" fill="none" stroke="${INK}" stroke-width="${0.6 / s}" opacity=".6"/></g>`;
}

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
      return `<g transform="translate(${r - 8} ${y - 6}) rotate(-20)" filter="url(#wc-ink)"><path d="M0 0 L30 -6 A30 30 0 0 1 14 22 Z" fill="#5a952c" ${ink(1.4)}/><path d="M4.5 1 L26.5 -4 A25 25 0 0 1 13.5 17.5 Z" fill="#b5d77a"/><path d="M5 1 L22 6 M5 1 L16 13" stroke="#eef6d8" stroke-width="1.2"/></g>`;
    case "lemon-twist": case "orange-twist": {
      const c = key === "lemon-twist" ? "#ecc93a" : "#e8862a";
      const d = `M${r - 4} ${y + 4} c 10 -6 18 -20 8 -26 c -9 -5 -16 6 -6 12 c 8 5 18 -4 18 -16`;
      return `<g filter="url(#wc-ink)"><path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".55" transform="translate(-1 -1)"/></g>`;
    }
    case "cherry":
      return `<g filter="url(#wc-ink)"><path d="M${l + 26} ${y - 4} q 3 -18 18 -26" fill="none" ${ink(1.6)}/><circle cx="${l + 24}" cy="${y}" r="8.5" fill="#9a1026" ${ink(1.4)}/><path d="M${l + 19} ${y - 3} a5 5 0 0 1 5 -4" stroke="#f7c4cc" stroke-width="2" fill="none"/></g>`;
    case "olive": case "onion": {
      const bx = cx + 4, by = ctx.fill + 22;
      const fillC = key === "olive" ? "#7d9636" : "#f3efe2";
      const dot = (x, yy) => (key === "olive" ? `<circle cx="${x - 3}" cy="${yy - 3}" r="2.4" fill="#c4362a"/>` : `<path d="M${x - 3} ${yy - 4} q3 -2 6 0" stroke="#fff" fill="none"/>`);
      return `<g filter="url(#wc-ink)"><line x1="${r + 6}" y1="${y - 28}" x2="${cx - 14}" y2="${ctx.fill + 40}" ${ink(1.6)}/>
        <ellipse cx="${bx}" cy="${by}" rx="8" ry="6.5" fill="${fillC}" ${ink(1.2)} transform="rotate(-50 ${bx} ${by})"/>${dot(bx, by)}
        <ellipse cx="${bx + 13}" cy="${by - 16}" rx="8" ry="6.5" fill="${fillC}" ${ink(1.2)} transform="rotate(-50 ${bx + 13} ${by - 16})"/>${dot(bx + 13, by - 16)}</g>`;
    }
    case "mint": case "basil": {
      const c1 = key === "mint" ? "#3d8a46" : "#2f6b31", c2 = key === "mint" ? "#6ab872" : "#57a052";
      const s = key === "basil" ? 1.15 : 0.95;
      const bx = cx + 18, by = y - 2;
      return `<g filter="url(#wc-ink)"><path d="M${bx} ${by + 8} q 1 -14 -1 -26" fill="none" ${ink(1.2)}/>${leaf(bx, by, -55, s, c1)}${leaf(bx, by, 40, s, c2)}${leaf(bx - 1, by - 10, -18, s * 0.9, c2)}${leaf(bx - 1, by - 10, 22, s * 0.8, c1)}${leaf(bx, by - 18, 0, s * 0.7, c2)}</g>`;
    }
    case "rosemary": {
      const bx = cx + 20;
      let s = `<path d="M${bx - 8} ${y + 14} L${bx + 8} ${y - 40}" ${ink(1.4)}/>`;
      for (let i = 0; i < 9; i++) {
        const t = i / 9, px = bx - 8 + 16 * t, py = y + 14 - 54 * t;
        s += `<path d="M${px} ${py} l-8 -2 M${px} ${py} l7 -5" stroke="#4f7a4a" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      return `<g filter="url(#wc-ink)">${s}</g>`;
    }
    case "pineapple":
      return `<g transform="translate(${r - 4} ${y - 2})" filter="url(#wc-ink)"><path d="M-6 -10 l4 -24 l5 19 l5 -22 l3 22 l8 -17 l-4 22z" fill="#4a8a3c" ${ink(1.2)}/><path d="M-15 -8 h36 l-6 27 h-24z" fill="#f0c03c" ${ink(1.4)}/><path d="M-12 0 l10 10 M-4 -6 l16 16 M6 -7 l10 10 M-10 10 l14 -14 M0 14 l16 -18" stroke="#c8901a" stroke-width="1" opacity=".8"/></g>`;
    case "berries": {
      let s = "";
      const pts = [[0, 0], [9, -3], [4, -9], [-7, -5], [13, 5]];
      for (const [dx, dy] of pts) s += `<circle cx="${cx - 2 + dx}" cy="${y - 8 + dy}" r="5.6" fill="#4b1438" ${ink(1)}/><circle cx="${cx - 4 + dx}" cy="${y - 10 + dy}" r="1.5" fill="#c37aa8"/>`;
      return `<g filter="url(#wc-ink)">${s}</g>`;
    }
    case "passionfruit":
      return `<g filter="url(#wc-ink)"><ellipse cx="${cx}" cy="${ctx.fill - 2}" rx="17" ry="7" fill="#6a2a4a" ${ink(1.4)}/><ellipse cx="${cx}" cy="${ctx.fill - 3}" rx="13" ry="4.6" fill="#f0b23a"/>${[-7, -2, 3, 8, -4, 5].map((dx, i) => `<circle cx="${cx + dx}" cy="${ctx.fill - 3 + (i % 2 ? 1.5 : -1)}" r="1.3" fill="${INK}"/>`).join("")}</g>`;
    case "celery":
      return `<g filter="url(#wc-ink)"><path d="M${cx + 14} ${ctx.fill + 40} L${cx + 26} ${y - 46}" stroke="${INK}" stroke-width="10.5" stroke-linecap="round"/><path d="M${cx + 14} ${ctx.fill + 40} L${cx + 26} ${y - 46}" stroke="#b6d27a" stroke-width="8" stroke-linecap="round"/>${leaf(cx + 26, y - 44, -40, 0.9, "#5f9e3a")}${leaf(cx + 26, y - 44, 10, 1, "#4f8a30")}${leaf(cx + 26, y - 44, 55, 0.8, "#6aa844")}</g>`;
    case "chili":
      return `<g filter="url(#wc-ink)"><path d="M${r - 10} ${y - 2} c 4 -10 18 -14 30 -6 c -10 0 -20 6 -26 12z" fill="#c22a1e" ${ink(1.3)}/><path d="M${r + 20} ${y - 8} l6 -4" stroke="#3f7a3a" stroke-width="3" stroke-linecap="round"/></g>`;
    case "ginger":
      return `<g filter="url(#wc-ink)"><line x1="${r - 2}" y1="${y + 6}" x2="${r + 14}" y2="${y - 34}" ${ink(1.6)}/><rect x="${r + 2}" y="${y - 24}" width="12" height="12" rx="2" fill="#e8c57a" ${ink(1.2)} transform="rotate(20 ${r + 8} ${y - 18})"/></g>`;
    case "cinnamon":
      return `<g transform="translate(${r - 18} ${y - 34}) rotate(18)" filter="url(#wc-ink)"><rect x="0" y="0" width="9" height="56" rx="3" fill="#8a4a24" ${ink(1.3)}/><path d="M4.5 2 V54" stroke="#5a2e14" stroke-width="1"/></g>`;
    case "umbrella":
      return `<g transform="translate(${l + 18} ${y - 6}) rotate(-25)" filter="url(#wc-ink)"><line x1="0" y1="12" x2="0" y2="-34" ${ink(1.6)}/><path d="M-27 -30 Q0 -60 27 -30 Q13 -36 0 -30 Q-13 -36 -27 -30z" fill="#d24a6a" ${ink(1.4)}/><path d="M0 -30 L0 -46 M-13 -33 Q-7 -50 0 -46 M13 -33 Q7 -50 0 -46" stroke="#f6d36a" stroke-width="1.5" fill="none"/></g>`;
    case "nutmeg": {
      const rnd = rng("n" + ctx.seed);
      let s = "";
      for (let i = 0; i < 18; i++) s += `<circle cx="${(cx - 26 + rnd() * 52).toFixed(1)}" cy="${(ctx.fill + 1 + rnd() * 4).toFixed(1)}" r="${(0.7 + rnd()).toFixed(1)}" fill="#6a3e1e"/>`;
      return `<g>${s}</g>`;
    }
    case "coffee-beans": {
      let s = "";
      for (const dx of [-14, 0, 14]) s += `<g transform="rotate(${dx * 2} ${cx + dx} ${ctx.fill + 3})"><ellipse cx="${cx + dx}" cy="${ctx.fill + 3}" rx="5.5" ry="3.8" fill="#4a2a16" ${ink(1)}/><path d="M${cx + dx - 4} ${ctx.fill + 3} q4 -2 8 0" stroke="#c49a6a" stroke-width="1" fill="none"/></g>`;
      return `<g filter="url(#wc-ink)">${s}</g>`;
    }
    default:
      return "";
  }
}

/* ---------------- Verre ---------------- */
const MINT = "#bfe4da";

import { ILLUSTRATED } from "../data/illustrations.js";

/** Illustration peinte si elle existe, sinon le dessin automatique. */
export function cocktailVisual(c, opts = {}) {
  if (c && ILLUSTRATED.has(c.id) && c.cat !== "creation") {
    const alt = "Illustration : " + String(c.name || "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
    return `<img class="illu" src="images/${c.id}.webp" alt="${alt}" width="800" height="840"${opts.animate === false ? ' loading="lazy"' : ""}>`;
  }
  return cocktailSVG(c, opts);
}

export function cocktailSVG(c, { size = "", animate = true } = {}) {
  const g = G[c.glass] || G.coupe;
  const id = "v" + ++seq;
  const col = safeColor(c.color, "#d9b56a");
  const dark = shade(col, -0.32);
  const rnd = rng(c.id || c.name || "x");
  const [l, r, ry] = g.rim;
  const cx = (l + r) / 2;
  const w = r - l;
  const bottom = g.stem ? g.stem[0] : 214;
  const fill = g.opaque ? ry + 6 : g.fill;
  const clip = g.bowl + " Z";
  const garn = c.garnish || [];
  const ctx = { slot: 0, fill, seed: c.id || c.name };
  const p = [];

  p.push(`<defs>
    <clipPath id="${id}b"><path d="${clip}"/></clipPath>
    <clipPath id="${id}l"><rect x="0" y="${fill}" width="200" height="240"/></clipPath>
    <clipPath id="${id}r"><rect x="0" y="${ry - 3}" width="200" height="12"/></clipPath>
    <linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="${fill}" x2="0" y2="${bottom}"><stop offset="0" stop-color="${shade(col, 0.12)}"/><stop offset=".6" stop-color="${col}"/><stop offset="1" stop-color="${c.color2 ? safeColor(c.color2, col) : shade(col, -0.1)}"/></linearGradient>
    <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="0">${metal(g.opaque)}</linearGradient>
  </defs>`);

  // Pied et tige : lavis vert d'eau + trait fin
  if (g.stem) {
    const [s0, s1] = g.stem;
    p.push(`<ellipse cx="102" cy="${s1 + 5}" rx="${g.base}" ry="5.5" fill="${MINT}" opacity=".9" filter="url(#wc-ink)"/>
      <path d="M97 ${s0} C97 ${(s0 + s1) / 2} 96 ${s1 - 5} 93 ${s1 + 1} L107 ${s1 + 1} C104 ${s1 - 5} 103 ${(s0 + s1) / 2} 103 ${s0} Z" fill="${MINT}" opacity=".75"/>
      <g filter="url(#wc-ink)" fill="none">
        <ellipse cx="100" cy="${s1 + 4}" rx="${g.base}" ry="5.5" ${ink(1.2)}/>
        <path d="M${100 - g.base + 6} ${s1 + 5.5} Q100 ${s1 + 9} ${100 + g.base - 6} ${s1 + 5.5}" ${ink(0.7)} opacity=".7"/>
        <path d="M97.5 ${s0} C97 ${(s0 + s1) / 2} 96.5 ${s1 - 6} 94 ${s1 + 1} M102.5 ${s0} C103 ${(s0 + s1) / 2} 103.5 ${s1 - 6} 106 ${s1 + 1}" ${ink(1.1)}/>
      </g>`);
  }

  // Paille et garnitures piquées derrière
  const tallIce = c.ice === "crushed" && ["highball", "rocks", "tiki", "julep", "mug", "hurricane", "copa"].includes(c.glass);
  if (tallIce || garn.includes("straw")) {
    const st = `M${cx - 4} ${fill + 70} L${cx + 26} ${ry - 44}`;
    p.push(`<g filter="url(#wc-ink)"><path d="${st}" stroke="${INK}" stroke-width="7.4" stroke-linecap="round"/><path d="${st}" stroke="#e2475e" stroke-width="5.4" stroke-linecap="round"/><path d="${st}" stroke="#fff" stroke-width="1.2" opacity=".6" transform="translate(-1.6 0)"/></g>`);
  }
  for (const k of garn) if (["celery", "olive", "onion", "umbrella", "cinnamon"].includes(k)) p.push(garnishSVG(k, g, ctx));

  if (g.opaque) {
    if (g.handle) p.push(`<path d="M${r - 3} ${ry + 26} c 30 0 30 66 0 66" fill="none" stroke="${INK}" stroke-width="11" filter="url(#wc-ink)"/><path d="M${r - 3} ${ry + 26} c 30 0 30 66 0 66" fill="none" stroke="url(#${id}m)" stroke-width="8.6"/>`);
    p.push(`<path d="${clip}" fill="url(#${id}m)" transform="translate(1.5 1)"/>`);
    p.push(`<g clip-path="url(#${id}b)"><path d="M${l + 13} ${ry + 14} L${l + 18} 204" stroke="#fff" stroke-width="7" opacity=".55" stroke-linecap="round"/>
      <path d="M${l + 26} ${ry + 20} l2 30" stroke="#fff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/></g>`);
    if (g.opaque === "tiki") p.push(tikiFace(cx, ry));
    if (g.opaque === "silver") p.push(frost(g, rnd));
    p.push(hatch(r - 18, bottom - 30, 6, 1));
    p.push(`<path d="${g.bowl}" fill="none" ${ink(1.5)} filter="url(#wc-ink)"/>`);
    p.push(`<ellipse cx="${cx}" cy="${ry}" rx="${w / 2}" ry="6.5" fill="${col}" ${ink(1.3)} filter="url(#wc-ink)"/>`);
    if (c.ice && c.ice !== "none") p.push(iceTop(cx, ry, w / 2 - 6, c.ice === "crushed", rnd));
  } else {
    // Lavis vert d'eau sur les bords du verre
    let glass = `<path d="${clip}" fill="none" stroke="${MINT}" stroke-width="10" opacity=".8"/>`;
    // Liquide : aplat légèrement décalé du trait, reflet blanc, remous plus foncés
    let liquid = `<g transform="translate(1.8 1.2)" filter="url(#wc-ink)"><rect x="0" y="${fill}" width="200" height="240" fill="url(#${id}g)"/></g>`;
    const hx = l + w * 0.2;
    liquid += `<path d="M${hx} ${fill + 8} C${hx - 2} ${fill + 40} ${hx + 2} ${bottom - 40} ${hx + 6} ${bottom - 6}" stroke="#fff" stroke-width="${Math.max(5, w * 0.07)}" opacity=".75" fill="none" stroke-linecap="round" filter="url(#wc-ink)"/>`;
    for (let i = 0; i < 3; i++) {
      const x0 = l + w * (0.38 + rnd() * 0.35), y0 = fill + 10 + rnd() * Math.max(10, bottom - fill - 30);
      liquid += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} q ${(8 + rnd() * 10).toFixed(1)} ${(-4 - rnd() * 6).toFixed(1)} ${(14 + rnd() * 10).toFixed(1)} ${(4 + rnd() * 6).toFixed(1)}" stroke="${dark}" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>`;
    }
    let inside = "";
    if (c.ice === "cubes" || c.ice === "big") inside += cubes(g, c.ice === "big", rnd);
    if (c.ice === "crushed" && c.method !== "blend") inside += crushed(g, fill, rnd);
    if (c.method === "muddle") inside += muddled(g, fill, bottom, garn, rnd);
    if (c.bubbles) inside += bubbles(g, fill, rnd, animate);
    if (c.foam) {
      const fd = c.foamDepth || 9;
      const fc = safeColor(c.foamColor, "#fbf7ee");
      const pts = [];
      for (let x = 0; x <= 200; x += 10) pts.push([x, fill + fd + (rnd() * 6 - 1)]);
      let wave = `M0 ${fill + fd}`;
      for (let i = 1; i < pts.length; i++) wave += ` Q${pts[i][0] - 5} ${pts[i][1].toFixed(1)} ${pts[i][0]} ${fill + fd}`;
      let back = `M0 ${fill - 1} H200 V${fill + fd}`;
      for (let i = pts.length - 2; i >= 0; i--) back += ` Q${pts[i + 1][0] - 5} ${pts[i + 1][1].toFixed(1)} ${pts[i][0]} ${fill + fd}`;
      inside += `<path d="${back} Z" fill="${fc}"/>`;
      inside += `<path d="${wave}" fill="none" ${ink(0.8)} opacity=".75" filter="url(#wc-ink)"/>`;
      for (let i = 0; i < 7; i++) inside += `<circle cx="${(l + 12 + rnd() * (w - 24)).toFixed(1)}" cy="${(fill + 2 + rnd() * (fd - 3)).toFixed(1)}" r="${(0.8 + rnd() * 1.1).toFixed(1)}" fill="none" ${ink(0.6)} opacity=".7"/>`;
    }
    p.push(`<g clip-path="url(#${id}b)">${glass}
      <g clip-path="url(#${id}l)">${liquid}${inside}
        <path d="M${l - 4} ${fill} Q${cx} ${fill + 3.5} ${r + 4} ${fill}" fill="none" ${ink(0.9)} opacity=".8" filter="url(#wc-ink)"/>
      </g>
      ${c.ice === "crushed" ? crushedTop(cx, fill, w, rnd) : ""}
      <path d="M${l + 7} ${ry + 8} Q${l + 9} ${(ry + bottom) / 2} ${l + 15} ${bottom - 10}" stroke="#fff" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/>
      ${hatch(rightEdge(g, bottom - 20) - 10, bottom - 34, 5, 0.9)}
    </g>`);
    // Fond épais (verres droits)
    if (g.foot) p.push(`<path d="M${l + 7} 214 L${r - 7} 214 L${r - 7.5} ${214 + g.foot} L${l + 7.5} ${214 + g.foot} Z" fill="${MINT}" ${ink(1.1)} filter="url(#wc-ink)"/><path d="M${l + 12} ${214 + g.foot / 2} H${r - 30}" ${ink(0.6)} opacity=".6"/>`);
    if (g.handle) p.push(`<path d="M${r - 4} ${ry + 18} c 34 2 34 70 -6 72" fill="none" stroke="${MINT}" stroke-width="6"/><g filter="url(#wc-ink)" fill="none"><path d="M${r - 4} ${ry + 15} c 38 2 38 76 -6 78" ${ink(1.2)}/><path d="M${r - 4} ${ry + 23} c 28 2 28 60 -5 62" ${ink(1.1)}/></g>`);
    // Traits d'ombre, contour fin et double bord (épaisseur du verre)
    p.push(`<g filter="url(#wc-ink)" fill="none">
      <path d="${g.bowl}" ${ink(1.45)}/>
      <ellipse cx="${cx}" cy="${ry}" rx="${w / 2}" ry="4.2" ${ink(1.2)}/>
      <path d="M${l + 4} ${ry + 1} Q${cx} ${ry + 6} ${r - 4} ${ry + 1}" ${ink(0.7)} opacity=".8"/>
    </g>`);
  }

  // Bord givré sucre / sel : bande granuleuse sur le bord
  for (const k of garn) {
    if (k === "sugar-rim" || k === "salt-rim") {
      const tint = k === "salt-rim" ? "#ffffff" : "#fbf0d2";
      let grains = "";
      for (let i = 0; i < 46; i++) {
        const a = Math.PI * (0.02 + 0.96 * (i / 46)), gx = cx + Math.cos(a) * (w / 2), gy = ry + Math.sin(a) * 4.2 + (rnd() * 3 - 1.5);
        grains += `<circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="${(0.35 + rnd() * 0.5).toFixed(2)}" fill="${INK}" opacity=".6"/>`;
      }
      p.push(`<g filter="url(#wc-ink)"><ellipse cx="${cx}" cy="${ry + 1}" rx="${w / 2 + 1}" ry="5.2" fill="none" stroke="${INK}" stroke-width="6.6"/><ellipse cx="${cx}" cy="${ry + 1}" rx="${w / 2 + 1}" ry="5.2" fill="none" stroke="${tint}" stroke-width="4.8"/></g>${grains}`);
    }
  }

  for (const k of garn) if (!["celery", "olive", "onion", "umbrella", "cinnamon", "sugar-rim", "salt-rim", "straw"].includes(k)) p.push(garnishSVG(k, g, ctx));

  const label = `Illustration : ${c.name || "cocktail"}`;
  return `<svg class="cocktail-svg ${size}" viewBox="0 0 200 240" role="img" aria-label="${label.replace(/"/g, "")}" xmlns="http://www.w3.org/2000/svg">${p.join("")}</svg>`;
}

function rightEdge(g, y) {
  // Approximation du bord droit du verre à la hauteur y (verres droits / évasés).
  const [, r, ry] = g.rim;
  const bottom = g.stem ? g.stem[0] : 214;
  const t = Math.min(1, Math.max(0, (y - ry) / (bottom - ry)));
  const shrink = g.stem ? (r - 100) * t * 0.85 : 7 * t;
  return r - shrink;
}

function muddled(g, fill, bottom, garn, rnd) {
  const [l, r] = g.rim;
  const lime = garn.includes("lime-wedge") || garn.includes("lime-wheel");
  const herb = garn.includes("mint") || garn.includes("basil");
  let s = "";
  for (let i = 0; i < 3 && herb; i++) {
    const x = l + 18 + rnd() * (r - l - 36), y = bottom - 14 - rnd() * Math.max(10, (bottom - fill) * 0.5);
    s += leaf(x, y, Math.round(rnd() * 160 - 80), 0.85, i % 2 ? "#4f9a52" : "#3d7f40");
  }
  for (let i = 0; i < 2 && lime; i++) {
    const x = l + 22 + rnd() * (r - l - 50), y = bottom - 12 - rnd() * 24;
    s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(rnd() * 90 - 45)})"><path d="M-12 0 A12 12 0 0 1 12 0 Z" fill="#5a952c" ${ink(1)}/><path d="M-9.5 -0.5 A9.5 9.5 0 0 1 9.5 -0.5 Z" fill="#c4e08a"/><path d="M0 -0.5 V-8 M0 -0.5 L-6 -6 M0 -0.5 L6 -6" stroke="#eef6d8" stroke-width="1"/></g>`;
  }
  return `<g filter="url(#wc-ink)">${s}</g>`;
}

function hatch(x, y, n, wgt) {
  let d = "";
  for (let i = 0; i < n; i++) d += `M${x - i * 0.6} ${y + i * 4.5} l6 -4 `;
  return `<path d="${d}" ${ink(wgt * 0.8)} opacity=".75"/>`;
}

function metalBase(kind) {
  return kind === "copper" ? "#c0703f" : kind === "silver" ? "#c4c8cc" : "#8a5a32";
}
function metal(kind) {
  const b = metalBase(kind || "copper");
  return `<stop offset="0" stop-color="${shade(b, -0.25)}"/><stop offset=".28" stop-color="${shade(b, 0.35)}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${shade(b, -0.4)}"/>`;
}

function tikiFace(cx, ry) {
  const y = ry + 40;
  return `<g ${ink(2.4)} fill="none" opacity=".85" filter="url(#wc-ink)">
    <path d="M${cx - 30} ${y} h22 M${cx + 8} ${y} h22"/>
    <rect x="${cx - 26}" y="${y + 6}" width="14" height="10" rx="2"/><rect x="${cx + 12}" y="${y + 6}" width="14" height="10" rx="2"/>
    <path d="M${cx} ${y + 10} v26 h-8"/>
    <rect x="${cx - 26}" y="${y + 50}" width="52" height="18" rx="4"/>
    <path d="M${cx - 13} ${y + 50} v18 M${cx} ${y + 50} v18 M${cx + 13} ${y + 50} v18"/>
  </g>`;
}

function frost(g, rnd) {
  let s = "";
  for (let i = 0; i < 60; i++) s += `<circle cx="${(g.rim[0] + 10 + rnd() * (g.rim[1] - g.rim[0] - 20)).toFixed(1)}" cy="${(g.rim[2] + 12 + rnd() * 110).toFixed(1)}" r="${(0.6 + rnd() * 1.4).toFixed(1)}" fill="#fff" opacity=".7"/>`;
  return s;
}

function cube(x, y, s, rot) {
  const cxx = x + s / 2, cyy = y + s / 2;
  return `<g transform="rotate(${rot} ${cxx.toFixed(1)} ${cyy.toFixed(1)})" filter="url(#wc-ink)"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s}" height="${s}" rx="${(s * 0.28).toFixed(1)}" fill="#fff" fill-opacity=".28" stroke="${INK}" stroke-width=".9"/><path d="M${(x + s * 0.62).toFixed(1)} ${(y + s - 3).toFixed(1)} q${(s * 0.3).toFixed(1)} -2 ${(s * 0.32).toFixed(1)} ${(-s * 0.4).toFixed(1)}" stroke="${MINT}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M${(x + 5).toFixed(1)} ${(y + s * 0.4).toFixed(1)} q1 -${(s * 0.22).toFixed(1)} ${(s * 0.25).toFixed(1)} -${(s * 0.25).toFixed(1)}" stroke="${INK}" stroke-width=".6" fill="none" opacity=".7"/></g>`;
}

function cubes(g, big, rnd) {
  const [x1, y1, x2, y2] = g.ice || [70, 100, 130, 200];
  if (big) {
    const s = Math.min(x2 - x1 - 6, 62);
    return cube((x1 + x2) / 2 - s / 2, Math.max(y1, y2 - s - 6), s, -6);
  }
  let out = "";
  const s = Math.min(30, (x2 - x1) / 2.2);
  const n = Math.max(2, Math.floor((y2 - y1) / (s * 0.9)));
  for (let i = 0; i < n; i++) {
    const x = x1 + rnd() * (x2 - x1 - s);
    const y = y1 + 4 + i * ((y2 - y1 - s) / Math.max(1, n - 1));
    out += cube(x, y, s, Math.round(rnd() * 40 - 20));
  }
  return out;
}

function crushed(g, fill, rnd) {
  let out = "";
  const [x1, , x2] = g.ice || [60, 0, 140];
  for (let i = 0; i < 60; i++) {
    const x = x1 + rnd() * (x2 - x1), y = fill + rnd() * 140, s = 4 + rnd() * 6;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${(s * 0.8).toFixed(1)}" rx="2.5" fill="#fff" fill-opacity="${(0.35 + rnd() * 0.3).toFixed(2)}" stroke="${INK}" stroke-opacity=".6" stroke-width=".6" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return out;
}

function crushedTop(cx, y, w, rnd) {
  let out = "";
  for (let i = 0; i < 26; i++) {
    const x = cx - w / 2.6 + rnd() * (w / 1.3), yy = y - 3 - rnd() * 8, s = 4 + rnd() * 5;
    out += `<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${s.toFixed(1)}" height="${(s * 0.8).toFixed(1)}" rx="2.5" fill="#fff" stroke="${INK}" stroke-opacity=".7" stroke-width=".7" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${yy.toFixed(1)})"/>`;
  }
  return out;
}

function iceTop(cx, y, w, crushedIce, rnd) {
  if (crushedIce) return crushedTop(cx, y + 2, w * 2, rnd);
  return `<g filter="url(#wc-ink)">${cube(cx - 26, y - 14, 21, -12)}${cube(cx + 4, y - 12, 19, 14)}</g>`;
}

function bubbles(g, fill, rnd, animate) {
  let out = "";
  const [x1, , x2] = g.ice || [g.rim[0] + 10, 0, g.rim[1] - 10];
  for (let i = 0; i < 14; i++) {
    const x = x1 + rnd() * (x2 - x1), y = fill + 10 + rnd() * 140;
    const d = (rnd() * 4).toFixed(2);
    out += `<circle class="${animate ? "bubble" : ""}" style="animation-delay:-${d}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.1 + rnd() * 1.8).toFixed(1)}" fill="none" stroke="${INK}" stroke-opacity=".75" stroke-width=".7"/>`;
  }
  return out;
}

export const GLASS_KEYS = Object.keys(G);
