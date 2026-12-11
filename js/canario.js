(function (raiz) {
  "use strict";

  var HUECO_ACTIVA_SOLO = false;
  var activo = false;
  var bloqueado = false;

  function fold(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ñoos+/g, "ños")
      .replace(/chacho+/g, "chacho");
  }

  function detectar(texto) {
    var t = fold(texto);
    var peso = 0;
    var marcas = [];
    function suma(nombre, puntos, re) {
      if (re.test(t)) {
        peso += puntos;
        marcas.push(nombre);
      }
    }
    suma("mi niño", 2, /mi nin[oa]/);
    suma("ños", 2, /\bños\b/);
    suma("ño", 1, /\bño\b/);
    suma("chacho", 2, /\bchach[oa]\b/);
    suma("guagua", 2, /\bguaguas?\b/);
    suma("fuerte cosa", 2, /fuerte cosa/);
    suma("de chiripa", 2, /de chiripa/);
    suma("enyesque", 2, /\benyesques?\b/);
    suma("cholas", 2, /\bcholas\b/);
    suma("qué fuerte", 1, /que fuerte/);
    suma("ahorita", 1, /\bahorita\b/);
    suma("hueco", 1, /hueco/);
    suma("ustedes", 1, /\bustedes\b/);
    suma("pa", 1, /\bpa\s+\S+/);
    if (/papas/.test(t) && /arrugadas|mojo|restaurante/.test(t)) {
      peso += 1;
      marcas.push("papas");
    }
    var fuerte = marcas.some(function (m) {
      return ["mi niño", "ños", "chacho", "guagua", "fuerte cosa", "de chiripa", "enyesque", "cholas"].indexOf(m) >= 0;
    });
    var enciende = fuerte || peso >= 2 || (HUECO_ACTIVA_SOLO && marcas.indexOf("hueco") >= 0);
    return { activo: enciende, marcas: marcas, peso: peso };
  }

  function guardar() {
    try {
      localStorage.setItem("modo-canario", bloqueado ? "off" : (activo ? "on" : "auto"));
    } catch (e) { /* preferencia local */ }
  }

  function pintar() {
    var insignias = document.querySelectorAll("[data-canario-badge]");
    for (var i = 0; i < insignias.length; i++) insignias[i].hidden = !activo;
    var botones = document.querySelectorAll("[data-canario-toggle]");
    for (var j = 0; j < botones.length; j++) {
      botones[j].setAttribute("aria-checked", activo ? "true" : "false");
    }
    if (document.body) document.body.classList.toggle("modo-canario", activo);
  }

  function fijar(valor, manual) {
    var antes = activo;
    activo = !!valor;
    if (manual) bloqueado = !activo;
    if (manual && activo) bloqueado = false;
    pintar();
    guardar();
    if (antes !== activo) {
      raiz.dispatchEvent(new CustomEvent("canario", { detail: { activo: activo, manual: !!manual } }));
    }
  }

  function activar() {
    if (bloqueado || activo) return;
    fijar(true, false);
  }

  function listo() {
    try {
      var guardado = localStorage.getItem("modo-canario");
      if (guardado === "on") fijar(true, true);
      else if (guardado === "off") { bloqueado = true; fijar(false, false); bloqueado = true; }
    } catch (e) { /* sin almacenamiento */ }
    var botones = document.querySelectorAll("[data-canario-toggle]");
    for (var i = 0; i < botones.length; i++) {
      botones[i].setAttribute("role", "switch");
      botones[i].addEventListener("click", function () {
        fijar(!activo, true);
      });
    }
    pintar();
  }

  raiz.Canario = {
    detectar: function (texto) { return detectar(texto).activo; },
    detalle: detectar,
    activar: activar,
    fijar: fijar,
    bloqueado: function () { return bloqueado; },
    activo: function () { return activo; }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", listo);
  else listo();
})(window);
