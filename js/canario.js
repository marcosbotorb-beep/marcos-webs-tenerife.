(function (raiz) {
  "use strict";

  var MARCAS = [
    /mi niñ[oa]/i,
    /\bguagua\b/i,
    /\bños\b/i,
    /\bchacho\b/i,
    /\bhueco\b/i,
    /fuerte cosa/i,
    /\bahorita\b/i,
    /\bpapas\b/i,
    /\bcholas\b/i,
    /\benyesque\b/i,
    /\bustedes\b/i
  ];
  var activo = false;

  function detectar(texto) {
    var t = String(texto || "");
    for (var i = 0; i < MARCAS.length; i++) {
      if (MARCAS[i].test(t)) return true;
    }
    return false;
  }

  function pintar() {
    var insignias = document.querySelectorAll("[data-canario-badge]");
    for (var i = 0; i < insignias.length; i++) insignias[i].hidden = !activo;
    var botones = document.querySelectorAll("[data-canario-toggle]");
    for (var j = 0; j < botones.length; j++) {
      botones[j].setAttribute("aria-pressed", activo ? "true" : "false");
    }
    if (document.body) document.body.classList.toggle("modo-canario", activo);
  }

  function fijar(valor) {
    var antes = activo;
    activo = !!valor;
    pintar();
    if (antes !== activo) {
      raiz.dispatchEvent(new CustomEvent("canario", { detail: { activo: activo } }));
    }
  }

  function activar() {
    if (!activo) fijar(true);
  }

  raiz.Canario = {
    detectar: detectar,
    activar: activar,
    fijar: fijar,
    activo: function () { return activo; }
  };

  function listo() {
    var botones = document.querySelectorAll("[data-canario-toggle]");
    for (var i = 0; i < botones.length; i++) {
      botones[i].addEventListener("click", function () {
        fijar(!activo);
      });
    }
    pintar();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", listo);
  else listo();
})(window);
