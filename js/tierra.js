(function () {
  "use strict";

  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function horaIsla() {
    try {
      return Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Atlantic/Canary", hour: "numeric", hourCycle: "h23" }).format(new Date()));
    } catch (e) {
      return 22;
    }
  }

  function nombreCielo(h) {
    if (h < 6 || h >= 20) return "noche";
    if (h < 8) return "amanecer";
    if (h < 17) return "dia";
    return "atardecer";
  }

  function pintarCielo() {
    var nombre = nombreCielo(horaIsla());
    document.body.setAttribute("data-cielo", nombre);
    document.querySelectorAll(".paisaje").forEach(function (n) {
      n.setAttribute("data-cielo", nombre);
    });
  }

  var paisajeHtml =
    '<div class="paisaje" data-cielo="noche" aria-hidden="true">' +
    '<div class="cielo"></div>' +
    '<svg class="capa estrellas" viewBox="0 0 800 360" preserveAspectRatio="xMidYMin slice">' +
    '<g fill="#fbf7f0"><circle cx="70" cy="48" r="1.2"/><circle cx="150" cy="96" r="1"/><circle cx="230" cy="40" r="1.3"/>' +
    '<circle cx="320" cy="78" r="1"/><circle cx="410" cy="34" r="1.4"/><circle cx="500" cy="88" r="1"/>' +
    '<circle cx="590" cy="42" r="1.2"/><circle cx="690" cy="76" r="1"/><circle cx="750" cy="36" r="1.3"/>' +
    '<circle cx="640" cy="52" r="2.3"/></g>' +
    '<text class="cielo-palma" x="470" y="30">Cielo de La Palma</text></svg>' +
    '<svg class="capa lejos" viewBox="0 0 800 120" preserveAspectRatio="none"><path fill="#1a2744" d="M0 92 L36 68 L78 90 L120 48 L168 88 L214 58 L260 90 L320 46 L372 88 L430 56 L488 92 L548 44 L610 86 L668 54 L730 90 L800 62 L800 120 L0 120 Z"/></svg>' +
    '<svg class="capa nubes" viewBox="0 0 800 140" preserveAspectRatio="none"><ellipse cx="130" cy="78" rx="150" ry="34" fill="#f4efe6"/><ellipse cx="320" cy="68" rx="170" ry="40" fill="#fff"/><ellipse cx="520" cy="82" rx="160" ry="32" fill="#f7f1e6"/><ellipse cx="700" cy="72" rx="140" ry="36" fill="#fff"/></svg>' +
    '<svg class="capa mar" viewBox="0 0 800 110" preserveAspectRatio="none"><path fill="#0768A9" d="M0 46 Q120 22 240 46 T480 46 T720 40 T800 46 V110 H0 Z"/><path fill="#0c4f86" d="M0 66 Q140 50 280 66 T560 66 T800 60 V110 H0 Z"/></svg>' +
    '<svg class="capa teide" viewBox="0 0 800 240" preserveAspectRatio="none"><path fill="#16120f" d="M0 156 L140 156 L210 96 L258 128 L338 26 L398 104 L470 136 L800 148 L800 240 L0 240 Z"/><path fill="#3d2c24" d="M308 72 L338 26 L368 80 Z"/></svg>' +
    '<svg class="capa garita" viewBox="0 0 64 72"><path d="M8 30 L32 8 L56 30 V66 H8 Z" fill="#1c140f"/><rect class="luz-garita" x="26" y="36" width="12" height="12" rx="2" fill="#ffb088"/></svg>' +
    "</div>";

  document.querySelectorAll(".hero").forEach(function (hero) {
    if (hero.querySelector(".paisaje")) return;
    hero.insertAdjacentHTML("afterbegin", paisajeHtml);
  });
  pintarCielo();

  if (!reducir) {
    var heroes = document.querySelectorAll(".hero");
    var pendiente = false;
    function mover() {
      pendiente = false;
      heroes.forEach(function (hero) {
        var paisaje = hero.querySelector(".paisaje");
        if (!paisaje) return;
        var rect = hero.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        var pasado = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)));
        var capas = paisaje.querySelectorAll(".capa");
        for (var i = 0; i < capas.length; i++) {
          var dx = Math.round(pasado * (6 + i * 5));
          capas[i].style.transform = "translate3d(0," + dx + "px,0)";
        }
      });
    }
    window.addEventListener("scroll", function () {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(mover);
    }, { passive: true });
  }

  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (!form || !form.elements) return;
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.willValidate || el.type === "submit" || el.type === "button") return;
      el.setCustomValidity("");
      if (el.type === "checkbox") {
        if (el.required && !el.checked) el.setCustomValidity("Chacho, relléname esto.");
        return;
      }
      if (el.checkValidity()) return;
      var vacio = el.type !== "radio" && !String(el.value || "").trim();
      el.setCustomValidity(vacio ? "Chacho, relléname esto." : "Chacho, revísame este dato.");
    });
  }, true);
  document.addEventListener("input", function (ev) {
    if (ev.target && ev.target.setCustomValidity) ev.target.setCustomValidity("");
  });

  if (!reducir) {
    document.addEventListener("pointerdown", function (ev) {
      if (ev.target.closest && ev.target.closest("input, textarea, select")) return;
      var estrella = document.createElement("span");
      estrella.className = "estrella-clic";
      estrella.setAttribute("aria-hidden", "true");
      estrella.style.left = ev.clientX + "px";
      estrella.style.top = ev.clientY + "px";
      document.body.appendChild(estrella);
      setTimeout(function () { estrella.remove(); }, 480);
    });
  }
})();
