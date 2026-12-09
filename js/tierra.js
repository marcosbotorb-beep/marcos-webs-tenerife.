(function () {
  "use strict";

  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function horaIsla() {
    var fh = /[?&]hora=(\d{1,2})/.exec(location.search); if (fh) return +fh[1];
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
    '<g class="via-lactea"><ellipse cx="430" cy="78" rx="230" ry="26" transform="rotate(-24 430 78)" fill="#d5def2" opacity=".28"/><circle class="estrella-titila" cx="300" cy="50" r="1.3" fill="#fff"/><circle class="estrella-titila" cx="470" cy="40" r="1.6" fill="#fff"/><circle class="estrella-titila" cx="560" cy="90" r="1.1" fill="#fff"/></g><text class="cielo-palma" x="470" y="30">Cielo de La Palma</text></svg>' +
    '<svg class="capa islas-lejos" viewBox="0 0 640 380" preserveAspectRatio="xMidYMax meet"><path fill="#1a2744" d="M60.3,274.8 L64.8,276.4 L66.9,280.0 L61.2,289.9 L60.8,293.2 L56.5,297.6 L54.8,303.7 L50.4,302.2 L45.8,297.0 L36.9,295.8 L32.8,292.7 L32.0,287.9 L35.2,286.3 L45.4,288.0 L51.9,282.2 L53.5,278.7 L60.3,274.8 Z"/><path fill="#1a2744" d="M81.9,141.3 L82.5,147.3 L83.6,149.7 L86.0,150.9 L86.1,153.4 L80.8,160.8 L83.1,168.5 L81.4,174.7 L72.0,191.5 L68.6,188.7 L66.9,179.3 L56.8,161.6 L55.2,153.8 L52.0,150.8 L52.7,146.6 L55.8,142.0 L63.1,136.2 L71.5,139.0 L76.4,137.1 L81.9,141.3 Z"/><path fill="#1a2744" d="M136.0,225.8 L142.1,224.3 L147.8,226.0 L159.5,234.2 L161.6,240.4 L151.1,250.0 L145.3,251.7 L142.3,251.0 L136.0,247.0 L131.9,240.9 L132.5,230.7 L136.0,225.8 Z"/><path fill="#1a2744" d="M243.0,233.7 L228.6,251.1 L224.5,250.2 L212.8,254.8 L210.8,254.4 L209.5,252.5 L209.4,249.5 L207.4,248.2 L206.6,243.5 L200.2,236.7 L198.4,231.5 L193.3,225.5 L192.1,218.1 L183.7,205.3 L193.3,200.3 L201.4,203.8 L214.3,199.0 L223.9,199.0 L226.4,197.0 L233.3,195.8 L243.9,186.6 L245.3,182.6 L255.7,177.9 L256.5,175.3 L270.3,176.5 L277.7,173.8 L280.6,175.3 L279.4,179.2 L266.8,186.9 L264.8,190.7 L258.9,196.7 L251.7,201.7 L250.5,204.3 L251.4,210.9 L244.0,225.2 L243.0,233.7 Z"/><path fill="#1a2744" d="M368.6,250.2 L372.0,253.0 L370.4,260.2 L372.0,263.4 L368.6,268.2 L370.5,272.7 L370.3,274.8 L366.8,276.7 L361.2,283.2 L350.7,286.7 L346.0,291.1 L342.5,288.9 L333.0,287.1 L326.4,281.4 L320.8,275.9 L316.5,265.2 L317.1,254.9 L325.2,249.4 L330.2,243.1 L329.6,239.7 L331.4,236.0 L330.5,231.2 L360.5,235.8 L363.4,234.9 L362.9,230.2 L366.5,229.5 L367.6,232.7 L365.7,234.8 L365.8,238.6 L368.6,250.2 Z"/><path fill="#1a2744" d="M540.7,152.7 L549.7,150.2 L553.8,151.6 L557.3,155.5 L558.7,160.2 L558.2,178.2 L554.8,188.2 L554.8,194.3 L556.4,198.2 L553.2,202.3 L552.5,206.2 L545.4,220.6 L541.4,222.9 L523.0,226.7 L519.0,229.5 L514.1,230.8 L511.7,232.2 L500.8,245.0 L495.8,247.4 L485.4,244.5 L475.9,244.5 L477.1,240.2 L484.5,240.5 L496.0,235.8 L504.6,230.1 L510.2,224.2 L512.2,219.2 L512.9,212.4 L516.6,205.7 L520.3,194.3 L533.0,173.2 L537.4,155.4 L540.7,152.7 Z"/><path fill="#1a2744" d="M600.1,83.1 L602.2,82.6 L608.0,87.4 L605.5,94.3 L603.0,95.9 L603.9,104.4 L602.2,108.2 L602.2,112.9 L600.2,116.3 L592.8,121.5 L587.1,123.0 L585.0,125.5 L572.6,128.0 L569.4,130.5 L564.7,138.4 L562.7,136.5 L553.5,134.9 L552.4,131.6 L556.4,127.1 L557.8,116.2 L561.8,109.6 L565.7,106.0 L575.0,103.7 L581.4,98.7 L593.5,97.1 L600.1,83.1 Z"/><path fill="#1a2744" d="M599.6,76.9 L600.7,79.5 L599.0,82.7 L596.0,85.0 L593.0,84.5 L593.0,83.5 L594.9,81.5 L595.9,78.5 L597.0,76.3 L599.6,76.9 Z"/></svg>' +
    '<svg class="capa nubes" viewBox="0 0 800 140" preserveAspectRatio="none"><ellipse cx="130" cy="78" rx="150" ry="34" fill="#f4efe6"/><ellipse cx="320" cy="68" rx="170" ry="40" fill="#fff"/><ellipse cx="520" cy="82" rx="160" ry="32" fill="#f7f1e6"/><ellipse cx="700" cy="72" rx="140" ry="36" fill="#fff"/></svg>' +
    '<svg class="capa mar" viewBox="0 0 800 110" preserveAspectRatio="none"><path fill="#0768A9" d="M0 46 Q120 22 240 46 T480 46 T720 40 T800 46 V110 H0 Z"/><path fill="#0c4f86" d="M0 66 Q140 50 280 66 T560 66 T800 60 V110 H0 Z"/></svg>' +
    '<svg class="capa teide" viewBox="0 0 800 300" preserveAspectRatio="xMidYMax meet"><ellipse cx="280" cy="228" rx="150" ry="26" fill="#f7f1e6"/><ellipse cx="430" cy="218" rx="190" ry="32" fill="#fff"/><ellipse cx="590" cy="230" rx="140" ry="24" fill="#f4efe6"/><path fill="#16120f" d="M70 246C150 240 200 214 250 188C286 168 312 142 336 128C356 116 372 108 388 112C404 92 424 62 446 46C462 36 478 34 492 40C508 48 522 70 538 98C566 142 610 188 670 214C720 234 770 246 800 250L800 300L0 300L0 252C20 250 40 248 70 246Z"/></svg>' +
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
        var bosque = document.querySelector(".bosque-fondo");
        if (bosque) {
          var rb = bosque.parentElement.getBoundingClientRect();
          if (rb.bottom > 0 && rb.top < window.innerHeight) {
            var mueve = Math.round(Math.max(-14, Math.min(14, -rb.top * 0.04)));
            bosque.style.transform = "translate3d(0," + mueve + "px,0)";
          }
        }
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

  document.querySelectorAll(".costa").forEach(function (camino) {
    camino.addEventListener("click", function () {
      var id = camino.getAttribute("data-isla");
      var input = id && document.getElementById(id);
      if (input) input.checked = true;
    });
  });
})();
