import * as S from "./store.js";
import { FILTER_DEFS } from "./visual.js";
import { renderList } from "./views/list.js";
import { renderDetail } from "./views/detail.js";
import { renderEdit } from "./views/edit.js";
import { renderMenu } from "./views/menu.js";
import { renderSettings } from "./views/settings.js";

const view = document.getElementById("view");
document.body.insertAdjacentHTML("afterbegin", FILTER_DEFS);

const routes = [
  [/^\/?$/, () => renderList(view, "all"), "list"],
  [/^\/creations$/, () => renderList(view, "creations"), "creations"],
  [/^\/c\/([^/]+)$/, (id) => renderDetail(view, decodeURIComponent(id)), null],
  [/^\/edit\/([^/]+)$/, (id) => renderEdit(view, { id: decodeURIComponent(id) }), null],
  [/^\/nouveau(?:\/([^/]+))?$/, (from) => renderEdit(view, { from: from && decodeURIComponent(from) }), "creations"],
  [/^\/carte$/, () => renderMenu(view), "carte"],
  [/^\/reglages$/, () => renderSettings(view), "reglages"],
];

let lastPath = null;
const resetHandlers = () => (view.onclick = view.onchange = view.oninput = view.onsubmit = null);
export function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  for (const [re, fn, nav] of routes) {
    const m = path.match(re);
    if (!m) continue;
    const from = sessionStorage.getItem("from-nav");
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const active = a.dataset.nav === (nav || from);
      active ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    if (nav) sessionStorage.setItem("from-nav", nav);
    const samePage = path === lastPath;
    lastPath = path;
    view.classList.remove("view-enter");
    resetHandlers();
    fn(...m.slice(1));
    if (!samePage) {
      void view.offsetWidth;
      view.classList.add("view-enter");
      window.scrollTo(0, 0);
    }
    return;
  }
  location.hash = "#/";
}

// Re-rendre la vue courante quand les données changent (ex. favori) sans la remonter en haut.
export function refresh() {
  const y = window.scrollY;
  const path = location.hash.replace(/^#/, "") || "/";
  lastPath = path;
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (m) {
      resetHandlers();
      fn(...m.slice(1));
      window.scrollTo(0, y);
      return;
    }
  }
}

(async function start() {
  try {
    await S.init();
  } catch (e) {
    console.error(e);
    view.innerHTML = `<div class="empty"><h3>Stockage indisponible</h3><p>Le navigateur bloque l'enregistrement local (navigation privée ?). L'app fonctionne en lecture seule.</p></div>`;
  }
  window.addEventListener("hashchange", route);
  route();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
