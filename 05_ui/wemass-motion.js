/* WEMASS · D-34 · Tokens de movimiento para JavaScript (WAAPI).
   Lee --motion-* y --ease-* de tokens.css para no repetir duraciones en el código.
   Uso: el.animate(frames, { duration: WM.motion.slow, easing: WM.ease.out }); comprueba antes WM.reduced(). */
(function (g) {
  var cs = getComputedStyle(document.documentElement);
  function v(n) { return cs.getPropertyValue(n).trim(); }
  g.WM = g.WM || {};
  g.WM.motion = { fast: parseFloat(v("--motion-fast")) || 120, base: parseFloat(v("--motion-base")) || 240, slow: parseFloat(v("--motion-slow")) || 400, stagger: parseFloat(v("--motion-stagger")) || 40 };
  g.WM.ease = { out: v("--ease-out") || "cubic-bezier(0.1, 0.9, 0.2, 1)", inOut: v("--ease-in-out") || "cubic-bezier(0.65, 0, 0.35, 1)" };
  g.WM.reduced = function () { return matchMedia("(prefers-reduced-motion: reduce)").matches; };
})(window);
