import * as S from "../store.js";
import { cocktailVisual } from "../visual.js";
import { esc, L, normalize, avg, stars } from "../util.js";
import { icon } from "../ui.js";
import { refresh } from "../app.js";

const DEFAULT = { q: "", cat: "", base: "", taste: "", glass: "", method: "", fav: false, sort: "cat" };
const key = (mode) => "list-state-" + mode;
const load = (mode) => ({ ...DEFAULT, ...(JSON.parse(sessionStorage.getItem(key(mode)) || "{}")) });
const persist = (mode, st) => sessionStorage.setItem(key(mode), JSON.stringify(st));

function haystack(c) {
  return normalize([c.name, c.origin, ...(c.ing || []).map((i) => i[2]), ...(c.base || []).map((b) => L.base[b])].join(" "));
}

function matches(c, st) {
  if (st.cat && c.cat !== st.cat) return false;
  if (st.base && !(c.base || []).includes(st.base)) return false;
  if (st.taste && !(c.taste || []).includes(st.taste)) return false;
  if (st.glass && c.glass !== st.glass) return false;
  if (st.method && c.method !== st.method) return false;
  if (st.fav && !S.isFav(c.id)) return false;
  if (st.q) {
    const h = haystack(c);
    return normalize(st.q).split(/\s+/).filter(Boolean).every((w) => h.includes(w));
  }
  return true;
}

const ratingOf = (c) => avg((c.journal || []).map((j) => j.rating).filter(Boolean));

function sortList(list, sort) {
  const by = {
    name: (a, b) => a.name.localeCompare(b.name, "fr"),
    year: (a, b) => (a.year || 9999) - (b.year || 9999) || a.name.localeCompare(b.name, "fr"),
    recent: (a, b) => String(b.updated || "").localeCompare(String(a.updated || "")),
    rating: (a, b) => ratingOf(b) - ratingOf(a),
    cat: (a, b) => a.name.localeCompare(b.name, "fr"),
  }[sort] || ((a, b) => a.name.localeCompare(b.name, "fr"));
  return [...list].sort(by);
}

export function card(c) {
  const photo = S.photoURL(c.id);
  const fav = S.isFav(c.id);
  const meta = [(c.base || []).map((b) => L.base[b]).slice(0, 2).join(", "), L.method[c.method]].filter(Boolean).join(" · ");
  const r = ratingOf(c);
  return `<a class="card" href="#/c/${encodeURIComponent(c.id)}">
    <div class="card-visual">${photo ? `<img src="${photo}" alt="Photo : ${esc(c.name)}" loading="lazy">` : cocktailVisual(c, { animate: false })}</div>
    ${c.cat === "creation" ? `<span class="card-badge">Création</span>` : S.isModified(c.id) ? `<span class="card-badge">Modifié</span>` : ""}
    <button class="card-fav" data-fav="${esc(c.id)}" aria-pressed="${fav}" aria-label="${fav ? "Retirer des favoris" : "Ajouter aux favoris"} : ${esc(c.name)}">${fav ? icon.heart : icon.heartO}</button>
    <div class="card-body">
      <h3 class="card-name">${esc(c.name)}</h3>
      <div class="card-meta">${r ? `<span style="color:var(--brass-hi)">${stars(r)}</span> · ` : ""}${esc(meta)}</div>
    </div>
  </a>`;
}

function select(name, label, options, value) {
  const opts = Object.entries(options).map(([k, v]) => `<option value="${k}" ${k === value ? "selected" : ""}>${esc(v)}</option>`).join("");
  return `<label class="sr-only" for="f-${name}">${label}</label><select id="f-${name}" class="chip ${value ? "active" : ""}" data-filter="${name}"><option value="">${label}</option>${opts}</select>`;
}

export function renderList(el, mode) {
  const st = load(mode);
  const creations = mode === "creations";
  const pool = S.all().filter((c) => (creations ? c.cat === "creation" : true));
  const present = (k) => Object.fromEntries(Object.entries(L[k]).filter(([v]) => pool.some((c) => (Array.isArray(c[k]) ? c[k].includes(v) : c[k] === v))));
  const list = sortList(pool.filter((c) => matches(c, { ...st, cat: creations ? "" : st.cat })), st.sort);
  const active = ["base", "taste", "glass", "method"].some((k) => st[k]) || st.fav || st.q || (!creations && st.cat);

  const catChips = creations ? "" : ["", "unforgettables", "contemporary", "new-era", "classics", "sans", "creation"].map((k) => {
    const n = k ? pool.filter((c) => c.cat === k).length : pool.length;
    return `<button class="chip" data-cat="${k}" aria-pressed="${st.cat === k}">${k ? L.cat[k] : "Tous"} <span class="count">${n}</span></button>`;
  }).join("");

  let body;
  if (!pool.length && creations) {
    body = `<div class="empty"><h3>Ton carnet de créations est vide</h3>
      <p>Note ici tes propres recettes : versions successives, notes de dégustation et photos.<br>Tu peux aussi partir d'un classique : ouvre sa fiche puis « Créer une variante ».</p>
      <a class="btn btn-primary" href="#/nouveau">${icon.plus} Créer mon premier cocktail</a></div>`;
  } else if (!list.length) {
    body = `<div class="empty"><h3>Aucun cocktail ne correspond</h3><p>Essaie un autre mot ou retire un filtre.</p><button class="btn" data-reset>Effacer les filtres</button></div>`;
  } else if (st.sort === "cat" && !creations && !st.cat) {
    body = ["creation", "unforgettables", "contemporary", "new-era", "classics", "sans"].map((k) => {
      const part = list.filter((c) => c.cat === k);
      if (!part.length) return "";
      return `<h2 class="section-title">${L.cat[k]} <small>${part.length}</small></h2><div class="grid">${part.map(card).join("")}</div>`;
    }).join("");
  } else {
    body = `<div class="grid">${list.map(card).join("")}</div>`;
  }

  el.innerHTML = `
    <div class="list-head">
      <div>
        <p class="eyebrow">${creations ? "Carnet de création" : "Les classiques, les modernes & mes recettes"}</p>
        <h1 class="page-title">${creations ? "Mes créations" : "Cocktails"}</h1>
      </div>
      ${creations ? `<a class="btn btn-primary" href="#/nouveau">${icon.plus} Nouvelle création</a>` : ""}
    </div>
    ${pool.length ? `
    <div class="list-head">
      <div class="search">${icon.search}<label class="sr-only" for="q">Rechercher</label>
        <input id="q" type="search" placeholder="Nom, ingrédient, origine…" value="${esc(st.q)}" autocomplete="off"></div>
    </div>
    <div class="filters" role="group" aria-label="Catégories">${catChips}
      <button class="chip" data-favtoggle aria-pressed="${st.fav}">${icon.heart.replace("<svg", '<svg width="14" height="14"')} Favoris</button>
    </div>
    <div class="filters" role="group" aria-label="Filtres">
      ${select("base", "Spiritueux", present("base"), st.base)}
      ${select("taste", "Goût", present("taste"), st.taste)}
      ${select("glass", "Verre", present("glass"), st.glass)}
      ${select("method", "Technique", present("method"), st.method)}
    </div>
    <div class="result-bar">
      <span>${list.length} cocktail${list.length > 1 ? "s" : ""}${active ? ` · <a href="#" data-reset>effacer les filtres</a>` : ""}</span>
      <label>Trier : <select data-sort>
        ${Object.entries({ cat: creations ? "Nom" : "Catégorie", name: "Nom (A→Z)", year: "Date de création", recent: "Modifiés récemment", rating: "Note" })
          .map(([k, v]) => `<option value="${k}" ${st.sort === k ? "selected" : ""}>${v}</option>`).join("")}
      </select></label>
    </div>` : ""}
    ${body}`;

  const update = (patch) => {
    Object.assign(st, patch);
    persist(mode, st);
    refresh();
  };

  const q = el.querySelector("#q");
  if (q) {
    let t;
    q.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        update({ q: q.value });
        const n = el.querySelector("#q");
        n.focus();
        n.setSelectionRange(n.value.length, n.value.length);
      }, 160);
    });
  }

  el.onclick = async (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      await S.toggleFav(fav.dataset.fav);
      return refresh();
    }
    const cat = e.target.closest("[data-cat]");
    if (cat) return update({ cat: cat.dataset.cat });
    if (e.target.closest("[data-favtoggle]")) return update({ fav: !st.fav });
    if (e.target.closest("[data-reset]")) {
      e.preventDefault();
      return update({ ...DEFAULT, sort: st.sort });
    }
  };
  el.onchange = (e) => {
    const f = e.target.dataset.filter;
    if (f) return update({ [f]: e.target.value });
    if (e.target.matches("[data-sort]")) update({ sort: e.target.value });
  };
}
