import * as S from "../store.js";
import { cocktailSVG } from "../visual.js";
import { esc, L, UNITS } from "../util.js";
import { icon, toast, resizeImage } from "../ui.js";

const parseQty = (s) => {
  s = String(s).trim().replace(",", ".").replace("½", ".5").replace("¼", ".25").replace("¾", ".75");
  if (!s) return null;
  const m = s.match(/^(\d+)\/(\d+)$/);
  if (m) return Number(m[1]) / Number(m[2]);
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
};
const showQty = (q) => (q == null ? "" : String(q).replace(".", ","));

function ingRow([q, u, n] = [null, "ml", ""]) {
  return `<div class="ing-row">
    <input class="input" name="qty" inputmode="decimal" aria-label="Quantité" value="${esc(showQty(q))}" placeholder="30">
    <select name="unit" aria-label="Unité">${UNITS.map((x) => `<option ${x === u ? "selected" : ""}>${x}</option>`).join("")}</select>
    <input class="input" name="iname" aria-label="Ingrédient" value="${esc(n)}" placeholder="Ingrédient">
    <button type="button" class="btn btn-icon btn-sm" data-delrow aria-label="Retirer cet ingrédient">${icon.x}</button>
  </div>`;
}

const chipGroup = (name, dict, selected) =>
  `<div class="chips-input" role="group">${Object.entries(dict).map(([k, v]) =>
    `<button type="button" class="chip" data-chip="${name}" data-val="${k}" aria-pressed="${selected.includes(k)}">${esc(v)}</button>`).join("")}</div>`;

const opts = (dict, v) => Object.entries(dict).map(([k, t]) => `<option value="${k}" ${k === v ? "selected" : ""}>${esc(t)}</option>`).join("");

export function renderEdit(el, { id, from }) {
  let src;
  if (id) src = S.get(id);
  else if (from) {
    const f = S.get(from);
    if (f) {
      const { journal, versions, versionNote, history, iba, created, updated, ...rest } = f;
      src = { ...rest, id: undefined, cat: "creation", name: `${f.name} (variante)`, inspiration: `Variante du ${f.name}. ${f.inspiration || ""}`.trim(), year: new Date().getFullYear(), origin: "" };
    }
  }
  if (id && !src) {
    el.innerHTML = `<div class="empty"><h3>Cocktail introuvable</h3><a class="btn" href="#/">Retour</a></div>`;
    return;
  }
  const isNew = !id;
  const d = structuredClone(src || {
    cat: "creation", name: "", base: [], taste: [], glass: "coupe", method: "shake", ice: "none",
    color: "#d9a55a", garnish: [], ing: [[45, "ml", ""], [20, "ml", ""], [15, "ml", ""]], steps: "", inspiration: "",
    year: new Date().getFullYear(), origin: "",
  });
  const creation = d.cat === "creation";
  let photoBlob = undefined; // undefined = inchangé, null = supprimer
  const curPhoto = id ? S.photoURL(id) : null;

  el.innerHTML = `
    <a class="back" href="${id ? `#/c/${encodeURIComponent(id)}` : "#/creations"}">${icon.back} Annuler</a>
    <p class="eyebrow">${isNew ? "Nouvelle création" : creation ? "Modifier ma création" : "Modifier un classique"}</p>
    <h1 class="page-title" style="margin-bottom:22px">${isNew ? (from ? "Créer une variante" : "Nouveau cocktail") : esc(d.name)}</h1>
    ${!creation ? `<p class="note" style="margin:-8px 0 20px">Tes changements remplacent la recette d'origine dans ton carnet. Tu pourras toujours « Rétablir l'original » depuis la fiche.</p>` : ""}
    <form class="form-layout" novalidate>
      <div>
        <section class="panel">
          <div class="field"><label for="name">Nom du cocktail</label>
            <input class="input" id="name" name="name" value="${esc(d.name)}" required autocomplete="off">
            <span class="error-msg" id="name-err" hidden>Donne un nom à ton cocktail.</span></div>
          <div class="row row-2">
            <div class="field"><label for="origin">Origine</label><input class="input" id="origin" name="origin" value="${esc(d.origin)}" placeholder="Lyon, mon salon…"></div>
            <div class="field"><label for="year">Année</label><input class="input" id="year" name="year" inputmode="numeric" value="${esc(d.year ?? "")}"></div>
          </div>
          <div class="field"><label for="story">${creation ? "Inspiration" : "Histoire"}</label>
            <textarea id="story" name="story" placeholder="${creation ? "D'où vient l'idée, l'ingrédient de départ, l'occasion…" : ""}">${esc(creation ? d.inspiration : d.history)}</textarea></div>
        </section>

        <section class="panel" style="margin-top:16px">
          <h2>Recette</h2>
          <div class="field"><span class="label">Ingrédients</span>
            <div class="ing-rows" id="ing-rows">${(d.ing.length ? d.ing : [[null, "ml", ""]]).map(ingRow).join("")}</div>
            <span class="error-msg" id="ing-err" hidden>Ajoute au moins un ingrédient.</span>
            <div><button type="button" class="btn btn-sm" data-addrow>${icon.plus} Ajouter un ingrédient</button></div>
            <span class="hint">Quantités acceptées : 30, 7,5, 1/2. Choisis « complément » pour « compléter de… ».</span>
          </div>
          <div class="field"><label for="steps">Préparation</label>
            <textarea id="steps" name="steps" placeholder="Une étape par ligne">${esc(d.steps)}</textarea></div>
          <div class="row row-3">
            <div class="field"><label for="method">Technique</label><select id="method" name="method">${opts(L.method, d.method)}</select></div>
            <div class="field"><label for="glass">Verre</label><select id="glass" name="glass">${opts(L.glass, d.glass)}</select></div>
            <div class="field"><label for="ice">Glace</label><select id="ice" name="ice">${opts(L.ice, d.ice)}</select></div>
          </div>
          ${creation && !isNew ? `<div class="field"><label for="vnote">Ce qui change dans cette version</label>
            <input class="input" id="vnote" name="vnote" placeholder="Moins de sirop, ajout d'un trait de bitter…" value="">
            <span class="hint">Si tu modifies la recette, l'ancienne est archivée dans « Versions ».</span></div>` : ""}
        </section>

        <section class="panel" style="margin-top:16px">
          <h2>Profil</h2>
          <div class="field"><span class="label">Spiritueux de base</span>${chipGroup("base", L.base, d.base || [])}</div>
          <div class="field"><span class="label">Goût</span>${chipGroup("taste", L.taste, d.taste || [])}</div>
          <div class="field"><span class="label">Garniture</span>${chipGroup("garnish", L.garnish, d.garnish || [])}</div>
        </section>

        <section class="panel" style="margin-top:16px">
          <h2>Visuel</h2>
          <div class="field"><span class="label">Couleur du cocktail</span>
            <div class="color-row">
              <input type="color" name="color" value="${esc(d.color || "#d9a55a")}" aria-label="Couleur principale">
              <label class="check"><input type="checkbox" name="grad" ${d.color2 ? "checked" : ""}> Dégradé vers</label>
              <input type="color" name="color2" value="${esc(d.color2 || "#8a2a1e")}" aria-label="Couleur du fond du verre">
            </div></div>
          <div class="field"><span class="label">Effets</span>
            <div><label class="check"><input type="checkbox" name="foam" ${d.foam ? "checked" : ""}> Mousse</label>
            <label class="check"><input type="checkbox" name="bubbles" ${d.bubbles ? "checked" : ""}> Bulles</label></div></div>
          <div class="field"><span class="label">Photo</span>
            <div class="photo-box">
              <img id="photo-prev" alt="" ${curPhoto ? `src="${curPhoto}"` : "hidden"}>
              <label class="btn btn-sm">${icon.plus} ${curPhoto ? "Changer la photo" : "Ajouter une photo"}<input type="file" accept="image/*" name="photo" class="sr-only"></label>
              <button type="button" class="btn btn-sm btn-danger" data-delphoto ${curPhoto ? "" : "hidden"}>Retirer la photo</button>
            </div>
            <span class="hint">La photo remplace l'illustration. Tu peux basculer de l'une à l'autre sur la fiche.</span></div>
        </section>

        <div class="form-actions" style="margin-top:16px">
          <a class="btn" href="${id ? `#/c/${encodeURIComponent(id)}` : "#/creations"}">Annuler</a>
          <button class="btn btn-primary" type="submit">${isNew ? "Créer le cocktail" : "Enregistrer les modifications"}</button>
        </div>
      </div>
      <aside class="form-preview">
        <div class="hero-visual" id="preview"></div>
        <p class="muted" style="text-align:center;font-size:14px;margin-top:8px">Aperçu de l'illustration</p>
      </aside>
    </form>`;

  const form = el.querySelector("form");
  const rows = el.querySelector("#ing-rows");

  const read = () => {
    const f = form.elements;
    d.name = f.name.value.trim();
    d.origin = f.origin.value.trim();
    const y = parseInt(f.year.value, 10);
    d.year = Number.isFinite(y) ? y : undefined;
    if (creation) d.inspiration = f.story.value.trim();
    else d.history = f.story.value.trim();
    d.steps = f.steps.value.trim();
    d.method = f.method.value;
    d.glass = f.glass.value;
    d.ice = f.ice.value;
    d.color = f.color.value;
    d.color2 = f.grad.checked ? f.color2.value : undefined;
    d.foam = f.foam.checked;
    d.bubbles = f.bubbles.checked;
    d.ing = [...rows.querySelectorAll(".ing-row")].map((r) => {
      const unit = r.querySelector("[name=unit]").value;
      const q = unit === "complément" ? null : parseQty(r.querySelector("[name=qty]").value);
      return [q, unit, r.querySelector("[name=iname]").value.trim()];
    }).filter(([, , n]) => n);
  };

  const preview = () => {
    read();
    el.querySelector("#preview").innerHTML = cocktailSVG({ ...d, id: d.id || "preview" });
  };
  preview();

  const setErr = (field, errId, bad) => {
    el.querySelector(errId).hidden = !bad;
    if (field) field.setAttribute("aria-invalid", bad ? "true" : "false");
  };

  form.addEventListener("input", (e) => {
    if (e.target.name === "name" && e.target.value.trim()) setErr(e.target, "#name-err", false);
    if (e.target.name === "qty") e.target.removeAttribute("aria-invalid");
    preview();
  });
  form.addEventListener("change", async (e) => {
    if (e.target.name === "photo" && e.target.files[0]) {
      try {
        photoBlob = await resizeImage(e.target.files[0]);
        const img = el.querySelector("#photo-prev");
        img.src = URL.createObjectURL(photoBlob);
        img.hidden = false;
        el.querySelector("[data-delphoto]").hidden = false;
      } catch {
        toast("Impossible de lire cette image. Essaie un fichier JPEG ou PNG.");
      }
      return;
    }
    preview();
  });
  el.querySelector("#name").addEventListener("blur", (e) => setErr(e.target, "#name-err", !e.target.value.trim()));

  el.onclick = (e) => {
    const chip = e.target.closest("[data-chip]");
    if (chip) {
      const k = chip.dataset.chip, v = chip.dataset.val;
      d[k] = d[k] || [];
      d[k] = d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v];
      chip.setAttribute("aria-pressed", d[k].includes(v));
      return preview();
    }
    if (e.target.closest("[data-addrow]")) {
      rows.insertAdjacentHTML("beforeend", ingRow());
      rows.lastElementChild.querySelector("[name=qty]").focus();
      return;
    }
    const del = e.target.closest("[data-delrow]");
    if (del) {
      del.closest(".ing-row").remove();
      if (!rows.children.length) rows.insertAdjacentHTML("beforeend", ingRow());
      return preview();
    }
    if (e.target.closest("[data-delphoto]")) {
      photoBlob = null;
      el.querySelector("#photo-prev").hidden = true;
      e.target.closest("[data-delphoto]").hidden = true;
    }
  };

  el.onsubmit = async (e) => {
    e.preventDefault();
    read();
    const nameField = form.elements.name;
    const badQty = [...rows.querySelectorAll("[name=qty]")].filter((i) => Number.isNaN(parseQty(i.value)));
    badQty.forEach((i) => i.setAttribute("aria-invalid", "true"));
    setErr(nameField, "#name-err", !d.name);
    setErr(null, "#ing-err", !d.ing.length);
    if (!d.name) return nameField.focus();
    if (badQty.length) {
      toast("Une quantité n'est pas un nombre (ex. 30, 7,5 ou 1/2)");
      return badQty[0].focus();
    }
    if (!d.ing.length) return rows.querySelector("[name=iname]").focus();
    if (creation && !isNew) d.versionNote = form.elements.vnote?.value.trim() || "";
    const rec = await S.save(d);
    if (photoBlob !== undefined) await S.setPhoto(rec.id, photoBlob);
    toast(isNew ? "Création ajoutée à ton carnet" : "Modifications enregistrées");
    location.hash = `#/c/${encodeURIComponent(rec.id)}`;
  };
}
