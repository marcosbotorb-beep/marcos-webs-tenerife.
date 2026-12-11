/* Extras de la segunda vuelta: reloj de Canarias, modo noche automático, historia de la noche, revelado al hacer scroll. */
(function () {
  "use strict";
  var reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var Q = new URLSearchParams(location.search);

  function ahoraTF() {
    var d = new Date(), h, m;
    var forzada = Q.get("hora");
    if (forzada && /^\d{1,2}(:\d{2})?$/.test(forzada)) { var p = forzada.split(":"); return { h: +p[0], m: +(p[1] || 0), txt: ("0" + p[0]).slice(-2) + ":" + ("0" + (p[1] || "00")).slice(-2) }; }
    try {
      var f = new Intl.DateTimeFormat("es-ES", { timeZone: "Atlantic/Canary", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d);
      f.forEach(function (x) { if (x.type === "hour") h = +x.value; if (x.type === "minute") m = +x.value; });
    } catch (e) { h = d.getUTCHours(); m = d.getUTCMinutes(); }
    return { h: h, m: m, txt: ("0" + h).slice(-2) + ":" + ("0" + m).slice(-2) };
  }

  /* Reloj y modo noche: de noche entre las 20:00 y las 06:00, hora de Canarias */
  function reloj() {
    var t = ahoraTF();
    var el = document.getElementById("reloj-tf-hora");
    if (el) el.textContent = t.txt;
    var noche = t.h < 6 || t.h >= 20;
    document.documentElement.classList.toggle("es-noche", noche);
    var pil = document.getElementById("reloj-tf");
    if (pil) pil.setAttribute("data-noche", noche ? "1" : "0");
  }
  reloj(); setInterval(reloj, 15000);

  /* Historia de la noche: marca el tramo visible y mueve el reloj y la barra */
  var linea = document.getElementById("noche-linea");
  if (linea) {
    var items = Array.prototype.slice.call(linea.children);
    var reloj2 = document.getElementById("noche-hora"), barra = document.getElementById("noche-barra");
    var minutos = function (hhmm) { var p = hhmm.split(":"); var v = +p[0] * 60 + +p[1]; return v < 12 * 60 ? v + 24 * 60 : v; };
    var ini = minutos("22:00"), fin = minutos("07:00");
    var actual = null;
    function activar(li) {
      if (actual === li) return; actual = li;
      items.forEach(function (x) { x.classList.toggle("activo", x === li); });
      var h = li.getAttribute("data-hora");
      if (reloj2) reloj2.textContent = h;
      if (barra) barra.style.transform = "scaleX(" + Math.max(0.03, Math.min(1, (minutos(h) - ini) / (fin - ini))) + ")";
    }
    if ("IntersectionObserver" in window && !reducir) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); activar(e.target); } });
      }, { rootMargin: "-35% 0px -45% 0px", threshold: 0 });
      items.forEach(function (li) { io.observe(li); });
      var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("visto"); }); }, { rootMargin: "0px 0px -8% 0px" });
      items.forEach(function (li) { io2.observe(li); });
    } else { items.forEach(function (li) { li.classList.add("visto"); }); activar(items[0]); }
    activar(items[0]);
  }

  /* Revelado suave de secciones */
  if ("IntersectionObserver" in window && !reducir) {
    var objetivos = document.querySelectorAll(".seccion .envoltorio > *, .tarjeta, .banda-canario-inner");
    var iov = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("revelado"); iov.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    objetivos.forEach(function (n) { n.classList.add("por-revelar"); iov.observe(n); });
  }
})();
