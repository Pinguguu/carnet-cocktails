import { BASE } from "/home/user/carnet-cocktails/data/index.js";
import fs from "fs";
const GLASS = { coupe: "a stemmed coupe glass", rocks: "a short rocks (old fashioned) glass", martini: "a classic V-shaped martini glass",
  highball: "a tall highball glass", flute: "a champagne flute", irish: "a stemmed Irish coffee glass mug", wine: "a large stemmed wine glass",
  julep: "a frosted silver julep cup", mug: "a hammered copper mug", hurricane: "a curvy hurricane glass", tiki: "a carved ceramic tiki mug", copa: "a large balloon copa glass", nicknora: "a small stemmed Nick & Nora glass" };
const ICE = { none: "served up with no ice", cubes: "with clear ice cubes", big: "over one large clear ice cube", crushed: "packed with crushed ice" };
const GARN = { nutmeg: "a dusting of grated nutmeg on top", "orange-slice": "an orange slice", "lemon-twist": "a lemon peel twist", cherry: "a cocktail cherry",
  "orange-twist": "an orange peel twist", "sugar-rim": "a sugared rim", berries: "fresh berries", "lime-wheel": "a lime wheel", olive: "green olives on a cocktail pick",
  "lemon-slice": "a lemon slice", mint: "a fresh mint sprig", celery: "a celery stalk", "lime-wedge": "a lime wedge", grapefruit: "a grapefruit slice",
  "salt-rim": "a salted rim", pineapple: "a pineapple wedge and leaves", umbrella: "a small paper cocktail umbrella", "coffee-beans": "three coffee beans floating on top",
  ginger: "a slice of fresh ginger", chili: "a small red chili", onion: "small cocktail onions on a pick", basil: "fresh basil leaves", passionfruit: "half a passion fruit",
  cucumber: "a long cucumber ribbon", cinnamon: "a cinnamon stick", rosemary: "a rosemary sprig" };
const NAMED = [["#ffffff","clear, almost colourless"],["#f4ecd0","pale straw"],["#f0d48a","pale golden yellow"],["#e8c44a","golden yellow"],["#d9a441","amber gold"],
  ["#c07a2a","deep amber"],["#8a4a1e","dark amber brown"],["#4a2a14","dark brown"],["#2a1a10","almost black coffee brown"],["#f4a43a","bright orange"],["#e06a2a","orange-red"],
  ["#c8202a","bright red"],["#8e1424","deep ruby red"],["#f2a7b4","soft pink"],["#e86a8a","vivid pink"],["#b7d77a","pale lime green"],["#5aa84a","bright green"],
  ["#2f8f6a","emerald green"],["#6ec6e8","bright blue"],["#2a5fbf","deep blue"],["#8a4ab0","purple"],["#f6f0e2","creamy white"],["#e8d4b0","creamy beige"],["#c46e3a","copper orange"]];
const rgb = (h) => { h = h.replace("#",""); if (h.length===3) h=[...h].map(x=>x+x).join(""); return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)); };
const name = (h) => { const c = rgb(h); let best; let d=1e9; for (const [n,l] of NAMED){ const k=rgb(n); const e=k.reduce((s,v,i)=>s+(v-c[i])**2,0); if(e<d){d=e;best=l;} } return best; };
const done = new Set(fs.readdirSync("/home/user/carnet-cocktails/images").map(f=>f.replace(".webp","")));
const out = [];
for (const c of BASE) {
  if (done.has(c.id)) continue;
  let liquid = name(c.color || "#d9b56a") + " liquid";
  if (c.color2) liquid = `layered or gradient liquid going from ${name(c.color)} to ${name(c.color2)}`;
  const bits = [liquid, ICE[c.ice] || ""];
  if (c.foam) bits.push(`topped with a ${name(c.foamColor || "#f6f0e2")} foam layer`);
  if (c.bubbles) bits.push("fine sparkling bubbles");
  if (c.method === "muddle") bits.push("muddled fruit and herbs visible inside");
  const g = (c.garnish || []).map(x => GARN[x]).filter(Boolean);
  if (g.length) bits.push("garnished with " + g.join(", "));
  const p = `Professional hand-drawn illustration of the ${c.name} cocktail in ${GLASS[c.glass] || "a cocktail glass"}, isolated on a pure white background. Style: elegant fine black ink outlines drawn by hand, loose watercolor colour fills slightly offset from the lines, crisp white highlights on the glass, pale mint-tinted transparent glass. The drink: ${bits.filter(Boolean).join(", ")}. Centered, full glass visible, no text, no shadow, no background scenery, cookbook illustration quality.`;
  out.push({ id: c.id, prompt: p });
}
fs.writeFileSync("/tmp/claude-0/s/294833853598/scratchpad/illu/prompts.json", JSON.stringify(out, null, 1));
console.log(out.length); console.log(out[0].prompt); console.log(out[5].prompt);
