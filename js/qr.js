(function () {
  "use strict";

  var PLATOS = {
    es: ["Papas arrugadas con mojo", "Papas cocidas con su piel, mojo rojo y mojo verde."],
    en: ["Wrinkled potatoes with mojo", "Potatoes boiled in their skins, with red and green mojo."],
    de: ["Runzelkartoffeln mit Mojo", "Kartoffeln in der Schale, mit rotem und grünem Mojo."]
  };
  var ordenPlato = ["es", "en", "de"];
  var platoActual = "es";

  function base() {
    return ((window.SITIO && SITIO.BASE) || location.origin).replace(/\/$/, "");
  }
  function limpiar(nombre) {
    return String(nombre || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  }
  function urlNegocio(nombre) {
    var sector = "restaurante";
    var sel = document.getElementById("qr-sector");
    if (sel && sel.value) sector = sel.value;
    return base() + "/probar/?negocio=" + encodeURIComponent(nombre) + "&sector=" + encodeURIComponent(sector);
  }
  function urlWhatsapp() {
    var S = window.SITIO || {};
    var num = String(S.WHATSAPP || "").replace(/\D/g, "");
    var texto = S.WHATSAPP_TEXTO || "Hola Marcos, he visto tu web y quiero información sobre el asistente";
    return num ? "https://wa.me/" + num + "?text=" + encodeURIComponent(texto) : "";
  }

  function cargar() {
    if (window.qrcode) return Promise.resolve();
    return new Promise(function (ok, mal) {
      var s = document.createElement("script");
      var aqui = document.querySelector("script[src$='qr.js']");
      var raiz = aqui ? aqui.getAttribute("src").replace(/qr\.js$/, "") : "js/";
      s.src = raiz + "qrcode.js";
      s.onload = function () { ok(); };
      s.onerror = function () { mal(); };
      document.body.appendChild(s);
    });
  }

  function dibujar(canvas, url) {
    if (!canvas || !window.qrcode || !url) return;
    var qr = qrcode(0, "M");
    qr.addData(url);
    qr.make();
    var n = qr.getModuleCount();
    var quiet = 4;
    var celda = 6;
    var size = (n + quiet * 2) * celda;
    canvas.width = size;
    canvas.height = size;
    var g = canvas.getContext("2d");
    g.fillStyle = "#fbf7f0";
    g.fillRect(0, 0, size, size);
    g.fillStyle = "#16120f";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) g.fillRect((c + quiet) * celda, (r + quiet) * celda, celda, celda);
      }
    }
  }

  function cuando(nodo, fn) {
    if (!nodo) return;
    if (!("IntersectionObserver" in window)) { fn(); return; }
    var obs = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { obs.disconnect(); fn(); }
    }, { rootMargin: "240px" });
    obs.observe(nodo);
  }

  function muestras() {
    var mesa = document.getElementById("qr-muestra-mesa");
    if (!mesa) return;
    cargar().then(function () {
      var url = base() + "/#telefono";
      dibujar(mesa, url);
    }).catch(function () {});
  }

  function generador() {
    var form = document.getElementById("qr-form");
    if (!form) return;
    var lienzo = document.getElementById("qr-lienzo");
    var caja = document.getElementById("qr-resultado");
    var nota = document.getElementById("qr-url");
    var ultimo = "";
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nombre = limpiar(document.getElementById("qr-nombre").value);
      if (!nombre) return;
      ultimo = urlNegocio(nombre);
      cargar().then(function () {
        dibujar(lienzo, ultimo);
        if (nota) nota.textContent = "¡Fuerte cosa! Tu QR ya está. Abre la demo de " + nombre + ". Simulación.";
        if (caja) caja.hidden = false;
      }).catch(function () {
        if (nota) nota.textContent = "No pude crear el QR en este navegador.";
        if (caja) caja.hidden = false;
      });
    });
    var bajar = document.getElementById("qr-bajar");
    if (bajar) {
      bajar.addEventListener("click", function () {
        if (!lienzo.width) return;
        var a = document.createElement("a");
        a.href = lienzo.toDataURL("image/png");
        a.download = "qr-asistente.png";
        a.click();
      });
    }
  }

  function whatsapp() {
    var canvas = document.getElementById("qr-whatsapp");
    if (!canvas) return;
    var ancho = window.matchMedia("(min-width: 900px)");
    function pintar() {
      if (!ancho.matches) return;
      var url = urlWhatsapp();
      if (!url) return;
      cargar().then(function () { dibujar(canvas, url); }).catch(function () {});
    }
    cuando(canvas.parentElement || canvas, pintar);
    if (ancho.addEventListener) ancho.addEventListener("change", pintar);
  }

  function ponerPlato(id) {
    platoActual = id;
    var datos = PLATOS[id];
    var nombre = document.getElementById("plato-nombre");
    var nota = document.getElementById("plato-nota");
    if (nombre) {
      nombre.textContent = datos[0];
      nombre.lang = id;
    }
    if (nota) {
      nota.textContent = datos[1];
      nota.lang = id;
    }
    document.querySelectorAll("[data-plato]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-plato") === id ? "true" : "false");
    });
  }
  function plato() {
    var caja = document.getElementById("plato");
    if (!caja) return;
    document.querySelectorAll("[data-plato]").forEach(function (b) {
      b.addEventListener("click", function () { ponerPlato(b.getAttribute("data-plato")); });
    });
    caja.addEventListener("click", function (ev) {
      if (ev.target.closest("[data-plato]")) return;
      var i = ordenPlato.indexOf(platoActual);
      ponerPlato(ordenPlato[(i + 1) % ordenPlato.length]);
    });
    caja.addEventListener("mouseenter", function () {
      var i = ordenPlato.indexOf(platoActual);
      ponerPlato(ordenPlato[(i + 1) % ordenPlato.length]);
    });
  }

  cuando(document.getElementById("qr"), muestras);
  generador();
  whatsapp();
  plato();

  function selector() {
    var botones = document.querySelectorAll(".qr-opcion");
    var caja = document.getElementById("qr-muestra");
    if (!botones.length || !caja) return;
    var TEXTOS = {
      mesa: ["Cartel de mesa", "Escanea y habla con el asistente. La carta, si la pides, sale de este mismo QR."],
      escaparate: ["Pegatina de escaparate", "Pegada en el escaparate, funciona también de noche, con el negocio cerrado."]
    };
    botones.forEach(function (b) {
      b.addEventListener("click", function () {
        var tipo = b.getAttribute("data-qr-tipo");
        botones.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        caja.setAttribute("data-tipo", tipo);
        document.getElementById("qr-muestra-titulo").textContent = TEXTOS[tipo][0];
        document.getElementById("qr-muestra-texto").textContent = TEXTOS[tipo][1];
      });
    });
  }
  selector();
})();
