/* WEMASS · D-09 · Pivot fijo que sigue el scroll.
   Uso: <nav class="wm-pivot wm-pivot--sticky"><a href="#medidas">Medidas</a>…</nav>
        <section id="medidas" data-pivot-section>…</section>
   Marca con aria-current la sección que se está leyendo y mantiene la palabra activa a la vista. */
(function () {
  function init(nav) {
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
    var map = new Map();
    links.forEach(function (a) {
      var s = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
      if (s) map.set(s, a);
    });
    if (!map.size) return;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function set(a) {
      if (!a || a.getAttribute("aria-current") === "true") return;
      links.forEach(function (l) { l.removeAttribute("aria-current"); });
      a.setAttribute("aria-current", "true");
      nav.scrollTo({ left: Math.max(0, a.offsetLeft - 24), behavior: reduce ? "auto" : "smooth" });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) set(map.get(e.target)); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    map.forEach(function (_, s) { io.observe(s); });
    window.addEventListener("scroll", function () {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) set(links[links.length - 1]);
    }, { passive: true });
    links.forEach(function (a) { a.addEventListener("click", function () { set(a); }); });
    set(map.get([].slice.call(map.keys())[0]));
  }
  function boot() { document.querySelectorAll(".wm-pivot--sticky").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
