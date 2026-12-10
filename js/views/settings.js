import * as S from "../store.js";
import { esc } from "../util.js";
import { icon, toast, confirmDialog, download } from "../ui.js";
import { refresh } from "../app.js";

export function renderSettings(el) {
  const hidden = S.hiddenList();
  const creations = S.all().filter((c) => c.cat === "creation").length;
  const modified = S.all().filter((c) => S.isModified(c.id)).length;
  const unit = S.getPrefs().unit;

  el.innerHTML = `
    <p class="eyebrow">Ton carnet</p>
    <h1 class="page-title" style="margin-bottom:22px">Réglages</h1>
    <div class="settings">
      <section class="panel">
        <h2>Sauvegarde</h2>
        <p>Tes données restent sur cet appareil : ${creations} création${creations > 1 ? "s" : ""}, ${modified} classique${modified > 1 ? "s" : ""} modifié${modified > 1 ? "s" : ""}, photos et notes. Exporte une sauvegarde régulièrement, ou pour passer ton carnet sur un autre appareil.</p>
        <div class="btn-row">
          <button class="btn btn-primary" data-act="export">Exporter ma sauvegarde</button>
          <label class="btn">Importer une sauvegarde<input type="file" accept="application/json,.json" class="sr-only" data-import></label>
        </div>
      </section>

      <section class="panel">
        <h2>Unité par défaut</h2>
        <div class="seg" role="group" aria-label="Unité par défaut">
          ${["ml", "cl", "oz"].map((u) => `<button data-unit="${u}" aria-pressed="${unit === u}">${u}</button>`).join("")}
        </div>
      </section>

      <section class="panel">
        <h2>Cocktails masqués</h2>
        ${hidden.length ? `<ul class="hidden-list">${hidden.map((c) => `<li><span>${esc(c.name)}</span><button class="btn btn-sm" data-unhide="${esc(c.id)}">${icon.undo} Réafficher</button></li>`).join("")}</ul>`
          : `<p>Aucun. Quand tu masques un classique depuis sa fiche, il apparaît ici.</p>`}
      </section>

      <section class="panel">
        <h2>Installer l'app</h2>
        <p><strong>iPhone / iPad</strong> : dans Safari, bouton Partager puis « Sur l'écran d'accueil ».<br>
        <strong>Android</strong> : menu de Chrome puis « Installer l'application ».<br>
        <strong>Ordinateur</strong> : icône d'installation dans la barre d'adresse de Chrome ou Edge.<br>
        Une fois installée, l'app fonctionne même hors ligne.</p>
      </section>

      <section class="panel">
        <h2>Tout effacer</h2>
        <p>Supprime toutes tes créations, modifications, photos, notes et ta carte. Les classiques reviennent à leur état d'origine.</p>
        <button class="btn btn-danger" data-act="wipe">${icon.trash} Effacer toutes mes données</button>
      </section>

      <p class="muted" style="font-size:13px">Recettes de référence : liste officielle de l'International Bartenders Association (IBA) pour les trois premières catégories, recettes les plus répandues pour les autres. Les textes historiques résument les versions les plus répandues : les origines de nombreux cocktails restent débattues.</p>
    </div>`;

  el.onclick = async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.unit) {
      await S.setPrefs({ unit: b.dataset.unit });
      return refresh();
    }
    if (b.dataset.unhide) {
      await S.unhide(b.dataset.unhide);
      toast("Cocktail réaffiché");
      return refresh();
    }
    if (b.dataset.act === "export") {
      const data = await S.exportAll();
      download(`carnet-cocktails-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data));
      toast("Sauvegarde téléchargée");
    }
    if (b.dataset.act === "wipe") {
      const ok = await confirmDialog("Effacer toutes tes données ?", "Créations, modifications, photos, notes et carte seront supprimées de cet appareil. Pense à exporter une sauvegarde avant.", "Tout effacer");
      if (ok) {
        await S.wipe();
        toast("Carnet remis à zéro");
        refresh();
      }
    }
  };

  el.onchange = async (e) => {
    if (!e.target.matches("[data-import]") || !e.target.files[0]) return;
    try {
      const data = JSON.parse(await e.target.files[0].text());
      const replace = await confirmDialog("Comment importer ?", "« Remplacer » efface d'abord le carnet actuel. Sinon, la sauvegarde est fusionnée avec tes données.", "Remplacer mon carnet", "Fusionner");
      const n = await S.importAll(data, { replace });
      toast(`${n} recette${n > 1 ? "s" : ""} importée${n > 1 ? "s" : ""}`);
      refresh();
    } catch (err) {
      toast(err.message.includes("Carnet") ? err.message : "Ce fichier n'a pas pu être lu. Vérifie qu'il s'agit d'une sauvegarde exportée depuis l'app.");
    }
  };
}
