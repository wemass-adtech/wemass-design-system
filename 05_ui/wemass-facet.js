/* WEMASS · D-29 · Facet: desplegables de barra sobre <details class="wm-facet" name="…">.
   Una animación CSS dentro de <details> solo se ejecuta la primera vez: se lanza en cada «toggle» con WAAPI.
   Solo uno abierto a la vez (atributo name); Escape cierra y devuelve el foco; pulsar fuera cierra. */
(function () {
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function ms(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return parseFloat(v) || fallback;
  }
  document.addEventListener("toggle", function (e) {
    var det = e.target;
    if (!det.matches || !det.matches("details.wm-facet") || !det.open || reduced.matches) return;
    var timing = { duration: ms("--motion-slow", 400), easing: "cubic-bezier(0.1, 0.9, 0.2, 1)", fill: "backwards" };
    var panel = det.querySelector(".wm-facet__panel");
    if (panel) panel.animate([
      { opacity: 0, clipPath: "inset(0 -40px 100% -40px)", translate: "0 -8px" },
      { opacity: 1, clipPath: "inset(0 -40px -40px -40px)", translate: "0 0" }], timing);
    det.querySelectorAll(".wm-facet__cols > *, .wm-facet__panel > .wm-choice").forEach(function (el, i) {
      el.animate([{ opacity: 0, translate: "0 -16px" }, { opacity: 1, translate: "0 0" }],
        Object.assign({}, timing, { delay: Math.min(i, 4) * ms("--motion-stagger", 40) }));
    });
  }, true); // toggle no burbujea: se escucha en captura
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelector("details.wm-facet[open]");
    if (open) { open.open = false; open.querySelector("summary").focus(); }
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.wm-facet[open]").forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
  });
})();
