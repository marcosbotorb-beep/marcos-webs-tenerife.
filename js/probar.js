(function () {
  "use strict";
  var params = new URLSearchParams(location.search);
  var sector = params.get("sector") || "restaurante";
  if (!window.Motor.SECTORES[sector]) sector = "restaurante";
  var negocio = (params.get("negocio") || "").replace(/[<>]/g, "").trim().slice(0, 40);
  var state = Motor.crear(sector, { negocio: negocio });
  var log = document.getElementById("probar-log");
  var titulo = document.getElementById("probar-negocio");
  var botones = document.getElementById("probar-botones");
  var aviso = document.getElementById("probar-aviso");
  if (titulo) titulo.textContent = state.negocio;

  function pintar(quien, texto, extra) {
    var p = document.createElement("p");
    p.className = "burbuja " + quien;
    p.textContent = texto;
    if (extra) {
      var small = document.createElement("small");
      small.textContent = extra;
      p.appendChild(small);
    }
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }

  function tarjeta(r) {
    var caja = document.createElement("div");
    caja.className = "tarjeta-ok";
    caja.innerHTML = "<p><strong>Reserva confirmada</strong></p><p></p><p class=\"nota\">N.º de ejemplo " + r.numero + ". Te llegará un recordatorio el día antes.</p>";
    caja.querySelectorAll("p")[1].textContent = r.dia + " · " + r.hora + (r.personas ? " · " + r.personas + " personas" : "") + " · " + r.nombre;
    log.appendChild(caja);
  }

  function ponerBotones(lista) {
    botones.textContent = "";
    (lista || []).forEach(function (texto) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn";
      b.textContent = texto;
      b.addEventListener("click", function () {
        if (texto === "Hablar con una persona") {
          var num = (window.SITIO && SITIO.WHATSAPP) || "34642032375";
          var msg = "Hola Marcos, vengo de la demo de " + state.negocio + ".";
          location.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
          return;
        }
        if (texto === "Añadir al calendario" && state.reserva) {
          var ics = "BEGIN:VCALENDAR\nBEGIN:VEVENT\nSUMMARY:" + state.reserva.servicio + "\nEND:VEVENT\nEND:VCALENDAR\n";
          var a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
          a.download = "reserva-demo.ics";
          a.click();
          return;
        }
        enviar(texto);
      });
      botones.appendChild(b);
    });
  }

  function enviar(texto) {
    if (!texto) return;
    pintar("cliente", texto, "Tú");
    var r = Motor.responder(state, texto);
    if (window.Canario && r.modo === "canario") Canario.activar();
    if (r.texto) pintar("bot", r.texto, "Asistente");
    if (r.tarjeta) {
      tarjeta(r.tarjeta);
      if (aviso) aviso.hidden = false;
    }
    if (r.recordatorio) setTimeout(function () { pintar("bot", r.recordatorio, "Ejemplo"); }, 800);
    ponerBotones(r.botones);
  }

  document.querySelectorAll("[data-sector-probar]").forEach(function (b) {
    b.addEventListener("click", function () {
      sector = b.getAttribute("data-sector-probar");
      state = Motor.crear(sector, { negocio: negocio || Motor.SECTORES[sector].nombre });
      if (titulo) titulo.textContent = state.negocio;
      log.textContent = "";
      if (aviso) aviso.hidden = true;
      enviar("hola");
    });
  });

  var form = document.getElementById("probar-form");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var campo = document.getElementById("probar-texto");
    var texto = (campo.value || "").trim();
    campo.value = "";
    if (texto) enviar(texto);
  });

  enviar("hola");
})();
