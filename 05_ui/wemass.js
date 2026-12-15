/* WEMASS: utilidades de las vistas previas. Añade a cada vista previa un conmutador claro/oscuro, compartido entre todas las previas. Iconos: Lucide sun / moon. */
(function () {
  var KEY = "wemass-preview-theme";
  var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var SUN = SVG + "<circle cx='12' cy='12' r='4' /> <path d='M12 2v2' /> <path d='M12 20v2' /> <path d='m4.93 4.93 1.41 1.41' /> <path d='m17.66 17.66 1.41 1.41' /> <path d='M2 12h2' /> <path d='M20 12h2' /> <path d='m6.34 17.66-1.41 1.41' /> <path d='m19.07 4.93-1.41 1.41' />" + "</svg>";
  var MOON = SVG + "<path d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401' />" + "</svg>";
  var btn = null;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function label() {
    if (!btn) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.innerHTML = (dark ? MOON : SUN) + "<span>" + (dark ? "Oscuro" : "Claro") + "</span>";
  }
  function apply(t) { if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t); label(); }
  function init() {
    if (document.querySelector(".cv")) return; /* la portada no lleva conmutador */
    apply(get());
    btn = document.createElement("button");
    btn.type = "button"; btn.className = "wm-theme-toggle"; btn.setAttribute("aria-label", "Cambiar tema claro u oscuro");
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      set(next); apply(next);
    });
    document.body.appendChild(btn); label();
    window.addEventListener("storage", function (e) { if (e.key === KEY) apply(e.newValue); });
  }
  window.Wemass = { setTheme: function (t) { set(t); apply(t); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
