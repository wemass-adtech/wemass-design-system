/* WEMASS · D-33 · Tema Sistema · Claro · Oscuro (Sistema por defecto).
   Cárgalo en <head> SIN defer para evitar el destello. Pinta el selector en cada [data-theme-picker].
   «Sistema» no guarda nada; Claro y Oscuro se guardan en localStorage y se sincronizan entre pestañas.
   Textos en otros idiomas: atributos del contenedor (español por defecto), p. ej.
   <div data-theme-picker data-l-theme="Theme" data-l-system="System" data-l-light="Light" data-l-dark="Dark"
        data-l-now-light="Follows the system (now light)" data-l-now-dark="Follows the system (now dark)"></div>
   Durante el cambio, <html> lleva .wm-theme-switching para que las zonas con view-transition-name cambien a la vez. */
(function () {
  "use strict";
  var KEY = "wm-theme", root = document.documentElement;
  var system = matchMedia("(prefers-color-scheme: dark)");
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var choice = "system";
  try { choice = localStorage.getItem(KEY) || "system"; } catch (e) {}
  var ICON = {
    system: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.93 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    dark: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'
  };
  function txt(host, key, fallback) {
    var k = "l" + key.charAt(0).toUpperCase() + key.slice(1);
    return (host.dataset && host.dataset[k]) || fallback;
  }
  function apply() {
    var theme = choice === "light" || choice === "dark" ? choice : (system.matches ? "dark" : "light");
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelectorAll(".wm-theme-picker input").forEach(function (i) { i.checked = i.value === choice; });
    document.querySelectorAll(".wm-theme-picker [data-system]").forEach(function (l) {
      var host = l.closest("[data-theme-picker]") || document.createElement("div");
      l.title = system.matches ? txt(host, "nowDark", "Según el sistema (ahora oscuro)") : txt(host, "nowLight", "Según el sistema (ahora claro)");
    });
  }
  function transition() {
    if (document.startViewTransition && !reduced.matches) {
      root.classList.add("wm-theme-switching");
      var t = document.startViewTransition(apply);
      t.ready.catch(function () {}); // se rechaza si cambia el tamaño de la ventana
      t.finished.finally(function () { root.classList.remove("wm-theme-switching"); });
    } else apply();
  }
  apply();
  system.addEventListener("change", transition);
  addEventListener("storage", function (e) { if (e.key === KEY) { choice = e.newValue || "system"; apply(); } });
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-theme-picker]").forEach(function (host) {
      var L = { system: txt(host, "system", "Sistema"), light: txt(host, "light", "Claro"), dark: txt(host, "dark", "Oscuro") };
      host.innerHTML = '<fieldset class="wm-theme-picker"><legend>' + txt(host, "theme", "Tema") + "</legend>" +
        ["system", "light", "dark"].map(function (v) {
          return "<label" + (v === "system" ? " data-system" : "") + ' title="' + L[v] + '"><input type="radio" name="wm-theme" value="' + v + '">' +
            '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[v] + '</svg><span class="wm-theme-picker__label">' + L[v] + "</span></span></label>";
        }).join("") + "</fieldset>";
      if (host.hasAttribute("data-icons-only")) host.firstChild.classList.add("wm-theme-picker--icons");
      host.addEventListener("change", function (e) {
        choice = e.target.value;
        try { if (choice === "system") localStorage.removeItem(KEY); else localStorage.setItem(KEY, choice); } catch (err) {}
        transition();
      });
    });
    apply();
  });
})();
