import * as S from "../store.js";
import { cocktailVisual } from "../visual.js";
import { esc, L, fmtQty, totalMl, fmtDate, stars, avg } from "../util.js";
import { icon, toast, confirmDialog } from "../ui.js";
import { refresh } from "../app.js";

const local = { servings: 1, showPhoto: true, rating: 0 };
let currentId = null;

function ingredientsHTML(c, servings, unit) {
  return (c.ing || []).map(([q, u, name]) => {
    const f = fmtQty(q, u, servings, unit);
    return `<li><span class="q">${f.top ? "compléter" : `${f.qty} ${esc(f.unit)}`}</span><span>${esc(name)}</span></li>`;
  }).join("");
}

function batchNote(c, servings, unit) {
  if (servings < 2 || !["shake", "stir"].includes(c.method)) return "";
  const ml = totalMl(c.ing || []) * servings;
  if (!ml) return "";
  const water = Math.round((ml * (c.method === "shake" ? 0.25 : 0.2)) / 5) * 5;
  const f = fmtQty(water, "ml", 1, unit);
  return `<p class="note"><strong>Préparation à l'avance (batch)</strong> : mélange tout sauf les bulles en bouteille, avec <strong>${f.qty} ${f.unit} d'eau</strong> pour remplacer la dilution de la glace, puis garde au frais. Les agrumes se conservent quelques heures seulement.</p>`;
}

export function renderDetail(el, id) {
  const c = S.get(id);
  if (!c) {
    el.innerHTML = `<div class="empty"><h3>Cocktail introuvable</h3><p>Il a peut-être été supprimé.</p><a class="btn" href="#/">Retour à la liste</a></div>`;
    return;
  }
  if (currentId !== id) Object.assign(local, { servings: 1, showPhoto: true, rating: 0 });
  currentId = id;
  const unit = S.getPrefs().unit || "ml";
  const photo = S.photoURL(id);
  const fav = S.isFav(id);
  const creation = c.cat === "creation";
  const modified = S.isModified(id);
  const journal = c.journal || [];
  const r = avg(journal.map((j) => j.rating).filter(Boolean));
  const from = sessionStorage.getItem("from-nav") === "creations" ? "#/creations" : "#/";
  const steps = String(c.steps || "").split(/\n+/).filter(Boolean);
  const tags = [...(c.base || []).map((b) => L.base[b]), ...(c.taste || []).map((t) => L.taste[t])].filter(Boolean);
  const eyebrow = creation ? "Ma création" : `${L.cat[c.cat]}${c.iba ? " · IBA" : ""}${modified ? " · version modifiée" : ""}`;

  el.innerHTML = `
  <article>
    <a class="back" href="${from}">${icon.back} Tous les cocktails</a>
    <div class="detail-hero">
      <figure class="hero-visual" style="margin:0">
        ${photo && local.showPhoto ? `<img src="${photo}" alt="Photo : ${esc(c.name)}">` : cocktailVisual(c)}
        ${photo ? `<div class="visual-toggle" role="group" aria-label="Visuel"><button data-visual="photo" aria-pressed="${local.showPhoto}">Photo</button><button data-visual="svg" aria-pressed="${!local.showPhoto}">Illustration</button></div>` : ""}
      </figure>
      <div>
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h1 class="detail-title">${esc(c.name)}</h1>
        <p class="detail-origin">${[c.origin, c.year ? (creation ? c.year : "vers " + c.year) : ""].filter(Boolean).map(esc).join(" · ")}</p>
        ${r ? `<p class="rating-line" aria-label="Note moyenne ${r.toFixed(1)} sur 5">${stars(r)} <span class="muted">(${journal.filter((j) => j.rating).length} dégustation${journal.length > 1 ? "s" : ""})</span></p>` : ""}
        <div class="tags">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="actions">
          <button class="btn" data-act="fav" aria-pressed="${fav}">${fav ? icon.heart : icon.heartO} ${fav ? "Favori" : "Ajouter aux favoris"}</button>
          <a class="btn" href="#/edit/${encodeURIComponent(id)}">${icon.edit} Modifier</a>
          <a class="btn" href="#/nouveau/${encodeURIComponent(id)}">${icon.branch} Créer une variante</a>
          <button class="btn" data-act="menu" aria-pressed="${S.onMenu(id)}">${icon.menu} ${S.onMenu(id) ? "Sur la carte" : "Ajouter à la carte"}</button>
          <button class="btn" data-act="print">${icon.print} Imprimer la fiche</button>
          ${modified ? `<button class="btn" data-act="reset">${icon.undo} Rétablir l'original</button>` : ""}
          <button class="btn btn-danger" data-act="delete">${icon.trash} ${creation ? "Supprimer" : "Masquer"}</button>
        </div>
      </div>
    </div>

    <div class="detail-body">
      <section class="panel" aria-labelledby="h-recette">
        <h2 id="h-recette">Recette</h2>
        <div class="recipe-tools">
          <div class="stepper" role="group" aria-label="Nombre de verres">
            <button data-serv="-1" aria-label="Un verre de moins">−</button>
            <output aria-live="polite">${local.servings} verre${local.servings > 1 ? "s" : ""}</output>
            <button data-serv="1" aria-label="Un verre de plus">+</button>
          </div>
          <div class="seg" role="group" aria-label="Unité">
            ${["ml", "cl", "oz"].map((u) => `<button data-unit="${u}" aria-pressed="${unit === u}">${u}</button>`).join("")}
          </div>
        </div>
        <ul class="ing">${ingredientsHTML(c, local.servings, unit)}</ul>
        ${batchNote(c, local.servings, unit)}
      </section>

      <section class="panel" aria-labelledby="h-methode">
        <h2 id="h-methode">Préparation</h2>
        <ol class="steps">${steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <dl class="facts">
          <div><dt>Technique</dt><dd>${esc(L.method[c.method] || "—")}</dd></div>
          <div><dt>Verre</dt><dd>${esc(L.glass[c.glass] || "—")}</dd></div>
          <div><dt>Glace</dt><dd>${esc(L.ice[c.ice] || "—")}</dd></div>
          <div><dt>Garniture</dt><dd>${esc((c.garnish || []).map((g) => L.garnish[g]).join(", ") || "Aucune")}</dd></div>
        </dl>
      </section>

      ${c.history || c.inspiration ? `<section class="panel history wide" aria-labelledby="h-hist">
        <h2 id="h-hist">${creation ? "Inspiration" : "Histoire"}</h2>
        <p>${esc(creation ? c.inspiration || c.history : c.history)}</p>
      </section>` : ""}

      ${journalHTML(c)}
      ${creation ? versionsHTML(c) : ""}
    </div>
  </article>`;

  el.onclick = async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.serv) {
      local.servings = Math.min(50, Math.max(1, local.servings + Number(b.dataset.serv)));
      return refresh();
    }
    if (b.dataset.unit) {
      await S.setPrefs({ unit: b.dataset.unit });
      return refresh();
    }
    if (b.dataset.visual) {
      local.showPhoto = b.dataset.visual === "photo";
      return refresh();
    }
    if (b.dataset.star) {
      local.rating = Number(b.dataset.star) === local.rating ? 0 : Number(b.dataset.star);
      el.querySelectorAll("[data-star]").forEach((s) => s.classList.toggle("on", Number(s.dataset.star) <= local.rating));
      return;
    }
    if (b.dataset.restore != null) {
      const v = c.versions[Number(b.dataset.restore)];
      const ok = await confirmDialog(`Restaurer la version du ${fmtDate(v.date)} ?`, "La recette actuelle sera archivée dans l'historique, rien n'est perdu.", "Restaurer cette version");
      if (!ok) return;
      await S.save({ ...c, ing: v.ing, steps: v.steps, versionNote: `Retour à la version du ${fmtDate(v.date)}` });
      toast("Version restaurée");
      return refresh();
    }
    if (b.dataset.delentry) {
      await S.patch(id, { journal: journal.filter((j) => j.id !== b.dataset.delentry) });
      return refresh();
    }
    switch (b.dataset.act) {
      case "fav":
        await S.toggleFav(id);
        return refresh();
      case "menu":
        await S.toggleMenu(id);
        toast(S.onMenu(id) ? "Ajouté à la carte de bar" : "Retiré de la carte");
        return refresh();
      case "print":
        return window.print();
      case "reset": {
        const ok = await confirmDialog(`Rétablir « ${c.name} » ?`, "Tes modifications seront remplacées par la recette d'origine.", "Rétablir l'original");
        if (ok) { await S.resetOriginal(id); toast("Recette d'origine rétablie"); refresh(); }
        return;
      }
      case "delete": {
        const ok = creation
          ? await confirmDialog(`Supprimer « ${c.name} » ?`, "La recette, ses versions, ses notes et sa photo seront définitivement effacées.", "Supprimer la création")
          : await confirmDialog(`Masquer « ${c.name} » ?`, "Il disparaîtra de la liste. Tu pourras le réafficher depuis les Réglages.", "Masquer ce cocktail");
        if (ok) { await S.remove(id); toast(creation ? "Création supprimée" : "Cocktail masqué"); location.hash = from; }
        return;
      }
    }
  };

  el.onsubmit = async (e) => {
    if (!e.target.matches("[data-journal]")) return;
    e.preventDefault();
    const text = e.target.elements.text.value.trim();
    if (!text && !local.rating) {
      e.target.elements.text.focus();
      return toast("Écris une note ou donne des étoiles");
    }
    const entry = { id: Date.now().toString(36), date: new Date().toISOString(), rating: local.rating, text };
    await S.patch(id, { journal: [entry, ...journal] });
    local.rating = 0;
    toast("Note de dégustation ajoutée");
    refresh();
  };
}

function journalHTML(c) {
  const journal = c.journal || [];
  return `<section class="panel" aria-labelledby="h-journal">
    <h2 id="h-journal">Notes de dégustation</h2>
    <form data-journal class="no-print">
      <div class="field"><span class="label">Ma note</span>
        <div class="star-input" role="group" aria-label="Note sur 5">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}" class="${n <= local.rating ? "on" : ""}" aria-label="${n} étoile${n > 1 ? "s" : ""}">★</button>`).join("")}</div>
      </div>
      <div class="field"><label for="j-text">Impressions</label>
        <textarea id="j-text" name="text" rows="3" placeholder="Équilibre, ce que je changerais, avec qui je l'ai bu…"></textarea></div>
      <button class="btn btn-sm btn-primary" type="submit">Ajouter la note</button>
    </form>
    ${journal.length ? `<div style="margin-top:16px">${journal.map((j) => `
      <div class="journal-entry"><header><span>${fmtDate(j.date)}${j.rating ? ` · <span style="color:var(--brass-hi)">${stars(j.rating)}</span>` : ""}</span>
      <button class="btn btn-sm no-print" data-delentry="${j.id}" aria-label="Supprimer la note du ${fmtDate(j.date)}">${icon.x}</button></header>
      ${j.text ? `<p>${esc(j.text)}</p>` : ""}</div>`).join("")}</div>` : ""}
  </section>`;
}

function versionsHTML(c) {
  const v = c.versions || [];
  return `<section class="panel" aria-labelledby="h-versions">
    <h2 id="h-versions">Versions</h2>
    <div class="version"><header><strong>Version actuelle</strong><span class="muted">${c.updated ? fmtDate(c.updated) : ""}</span></header>
      ${c.versionNote ? `<p>${esc(c.versionNote)}</p>` : ""}</div>
    ${v.length ? v.map((s, i) => `<div class="version"><header><span>${fmtDate(s.date)}</span>
      <button class="btn btn-sm no-print" data-restore="${i}">${icon.undo} Restaurer</button></header>
      ${s.note ? `<p><em>${esc(s.note)}</em></p>` : ""}
      <p>${s.ing.map(([q, u, n]) => (q != null ? `${fmtQty(q, u).qty} ${fmtQty(q, u).unit} ` : "") + esc(n)).join(" · ")}</p></div>`).join("")
      : `<p class="muted" style="margin:10px 0 0">Chaque fois que tu modifies les ingrédients ou la méthode, l'ancienne recette est archivée ici.</p>`}
  </section>`;
}
