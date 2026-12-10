import * as S from "../store.js";
import { esc } from "../util.js";
import { icon, toast } from "../ui.js";
import { refresh } from "../app.js";

// Liste courte des ingrédients pour la carte : sans bitters ni garnitures, en minuscules.
const SKIP = /bitters?|sirop de sucre|eau gazeuse|^eau$|blanc d'œuf|sucre|sel|poivre/i;
function blurb(c) {
  const names = (c.ing || []).map((i) => i[2].replace(/\s*\(.*?\)\s*/g, "").trim()).filter((n) => n && !SKIP.test(n));
  return names.map((n, i) => (i ? n.charAt(0).toLowerCase() + n.slice(1) : n)).join(", ");
}

export function renderMenu(el) {
  const m = S.getMenu();
  const items = m.ids.map((id) => S.get(id)).filter(Boolean);
  const available = S.all().filter((c) => !m.ids.includes(c.id)).sort((a, b) => a.name.localeCompare(b.name, "fr"));

  el.innerHTML = `
    <div class="list-head no-print">
      <div><p class="eyebrow">Pour tes soirées</p><h1 class="page-title">Carte de bar</h1></div>
      <button class="btn btn-primary" data-print ${items.length ? "" : "disabled"}>${icon.print} Imprimer la carte</button>
    </div>
    <div class="menu-layout">
      <section class="panel no-print">
        <div class="field"><label for="m-title">Titre</label><input class="input" id="m-title" value="${esc(m.title)}"></div>
        <div class="field"><label for="m-sub">Sous-titre</label><input class="input" id="m-sub" value="${esc(m.subtitle)}"></div>
        <div class="field"><label for="m-add">Ajouter un cocktail</label>
          <select id="m-add"><option value="">Choisir…</option>${available.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}${c.cat === "creation" ? " (création)" : ""}</option>`).join("")}</select></div>
        <div class="label muted" style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;margin:6px 0">Sur la carte · prix facultatif</div>
        ${items.length ? items.map((c, i) => `
          <div class="menu-item-edit">
            <span class="name">${esc(c.name)}</span>
            <input class="input" data-price="${esc(c.id)}" value="${esc(m.prices[c.id] || "")}" placeholder="Prix" aria-label="Prix de ${esc(c.name)}">
            <span style="display:flex;gap:2px">
              <button class="btn btn-icon btn-sm" data-move="${i}" data-dir="-1" aria-label="Monter ${esc(c.name)}" ${i ? "" : "disabled"}>${icon.up}</button>
              <button class="btn btn-icon btn-sm" data-move="${i}" data-dir="1" aria-label="Descendre ${esc(c.name)}" ${i < items.length - 1 ? "" : "disabled"}>${icon.down}</button>
              <button class="btn btn-icon btn-sm" data-remove="${esc(c.id)}" aria-label="Retirer ${esc(c.name)} de la carte">${icon.x}</button>
            </span>
          </div>`).join("") : `<p class="muted">Ajoute des cocktails ici, ou depuis une fiche avec « Ajouter à la carte ».</p>`}
      </section>
      <div class="menu-sheet-wrap">
        <div class="menu-sheet">
          <h1>${esc(m.title || "La Carte")}</h1>
          <p class="sub">${esc(m.subtitle || "")}</p>
          <div class="menu-columns">
            ${items.map((c) => `<div class="menu-entry"><h3>${esc(c.name)}</h3><span class="price">${esc(m.prices[c.id] || "")}</span><p>${esc(blurb(c))}</p></div>`).join("") || `<p style="text-align:center;font-style:italic">Ta carte est vide pour l'instant.</p>`}
          </div>
        </div>
      </div>
    </div>`;

  const save = (patch) => S.setMenu(patch).then(refresh);
  let t;
  const later = (fn) => {
    clearTimeout(t);
    t = setTimeout(fn, 400);
  };
  el.oninput = (e) => {
    const sheet = el.querySelector(".menu-sheet");
    if (e.target.id === "m-title") {
      sheet.querySelector("h1").textContent = e.target.value || "La Carte";
      later(() => S.setMenu({ title: e.target.value }));
    } else if (e.target.id === "m-sub") {
      sheet.querySelector(".sub").textContent = e.target.value;
      later(() => S.setMenu({ subtitle: e.target.value }));
    } else if (e.target.dataset.price) {
      const id = e.target.dataset.price;
      const idx = m.ids.indexOf(id);
      sheet.querySelectorAll(".price")[idx].textContent = e.target.value;
      later(() => S.setMenu({ prices: { ...m.prices, [id]: e.target.value } }));
    }
  };
  el.onchange = (e) => {
    if (e.target.id === "m-add" && e.target.value) {
      save({ ids: [...m.ids, e.target.value] });
      toast("Ajouté à la carte");
    }
  };
  el.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.print != null) {
      document.body.classList.add("print-menu");
      window.print();
      setTimeout(() => document.body.classList.remove("print-menu"), 500);
    } else if (b.dataset.remove) {
      save({ ids: m.ids.filter((x) => x !== b.dataset.remove) });
    } else if (b.dataset.move) {
      const i = Number(b.dataset.move), j = i + Number(b.dataset.dir);
      const ids = [...m.ids];
      [ids[i], ids[j]] = [ids[j], ids[i]];
      save({ ids });
    }
  };
}
