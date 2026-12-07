(function () {
  "use strict";

  function num(valor) {
    var s = String(valor == null ? "" : valor).trim().replace(/\s/g, "");
    if (!s) return NaN;
    if (s.indexOf(",") >= 0 && s.indexOf(".") >= 0) s = s.replace(/\./g, "").replace(",", ".");
    else if (s.indexOf(",") >= 0) s = s.replace(",", ".");
    return Number(s);
  }
  function agrupar(entero) {
    var s = String(entero);
    var out = "";
    while (s.length > 3) {
      out = "." + s.slice(-3) + out;
      s = s.slice(0, -3);
    }
    return s + out;
  }
  function fmt1(n) {
    var t = (Math.round(Math.abs(n) * 10) / 10).toFixed(1).split(".");
    return (n < 0 ? "−" : "") + agrupar(t[0]) + "," + t[1];
  }
  function fmtE(n) {
    return agrupar(String(Math.abs(Math.round(n)))) + " €";
  }

  var form = document.getElementById("horas-form");
  if (form) {
    var error = document.getElementById("horas-error");
    var caja = document.getElementById("horas-resultado");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var m = num(document.getElementById("horas-mensajes").value);
      var min = num(document.getElementById("horas-minutos").value);
      var h = num(document.getElementById("horas-fuera").value);
      var bruto = document.getElementById("horas-valor").value;
      var valor = String(bruto).trim() === "" ? null : num(bruto);
      if (!isFinite(m) || m < 0 || m > 10000 || !isFinite(min) || min < 0 || min > 240 || !isFinite(h) || h < 0 || h > 24) {
        error.hidden = false;
        error.textContent = "Chacho, relléname esto: mensajes al día, minutos por respuesta y horas sin atender (de 0 a 24).";
        return;
      }
      if (valor !== null && (!isFinite(valor) || valor < 0)) {
        error.hidden = false;
        error.textContent = "El valor del cliente tiene que ser un número tuyo, en euros, o déjalo vacío.";
        return;
      }
      error.hidden = true;
      var parte = h / 24;
      var mensajes = Math.round(m * parte * 30 * 10) / 10;
      var horas = Math.round(mensajes * min / 60 * 10) / 10;
      var euros = valor === null ? null : Math.round(mensajes * valor);
      document.getElementById("horas-cifra").textContent = fmt1(horas) + " h al mes";
      document.getElementById("horas-euros").textContent = euros === null
        ? "Euros: sin un valor tuyo no los calculo. Las horas sí salen de tus tres respuestas."
        : "Estimación: " + fmtE(euros) + " al mes, si cada mensaje sin atender vale los " + fmtE(valor) + " que has puesto.";
      var lista = document.getElementById("horas-formula");
      lista.textContent = "";
      [
        "Mensajes o llamadas al día: " + fmt1(m) + ".",
        "Horas al día sin atender: " + fmt1(h) + " de 24.",
        "Supuesto: los mensajes se reparten por igual a lo largo del día. En esas horas cae la parte " + fmt1(h) + " / 24.",
        "Mensajes sin atender al mes: " + fmt1(m) + " × (" + fmt1(h) + " / 24) × 30 = " + fmt1(mensajes) + ". Uso un mes de 30 días.",
        "Horas al mes: " + fmt1(mensajes) + " × " + fmt1(min) + " min / 60 = " + fmt1(horas) + " h.",
        euros === null
          ? "Euros: no los invento. Si escribes lo que te deja un cliente, la cuenta es mensajes × ese valor."
          : "Euros de la estimación: " + fmt1(mensajes) + " × " + fmtE(valor) + " = " + fmtE(euros) + ". El valor es el tuyo, no una media.",
        "Comparación: el asistente son 30 € al mes. Esta estimación no promete que recuperes esa cifra."
      ].forEach(function (linea) {
        var li = document.createElement("li");
        li.textContent = linea;
        lista.appendChild(li);
      });
      caja.hidden = false;
      caja.dataset.resumen = "Estimación: " + fmt1(horas) + " h/mes. " + (euros === null ? "Sin euros." : fmtE(euros) + " al mes.") + " Mensajes/día " + m + ", minutos " + min + ", horas sin atender " + h + ".";
      caja.focus();
    });

    var alta = document.getElementById("horas-alta");
    var msg = document.getElementById("horas-alta-msg");
    alta.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!alta.checkValidity()) {
        alta.reportValidity();
        return;
      }
      var destino = (window.SITIO && SITIO.EMAIL) || "marcos.botorb@gmail.com";
      msg.hidden = false;
      msg.className = "aviso-ok";
      msg.textContent = "Espera un fisco…";
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(destino), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Horas perdidas: estimación",
          _captcha: "false",
          _template: "table",
          email: alta.email.value.trim(),
          resumen: caja.dataset.resumen || ""
        })
      }).then(function (res) {
        msg.textContent = res.ok
          ? "Listo. Si es el primer envío, FormSubmit pide a Marcos que confirme un correo."
          : "No ha salido el aviso automático. Escríbeme a " + destino + ".";
      }).catch(function () {
        msg.textContent = "No ha salido el aviso automático. Escríbeme a " + destino + ".";
      });
    });
  }

  var log = document.getElementById("memoria-log");
  var pausaBtn = document.getElementById("memoria-pausa");
  if (!log || !pausaBtn) return;
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducir) {
    pausaBtn.hidden = true;
    return;
  }
  var lineas = [
    ["cliente", "Hola, soy Lucía."],
    ["bot", "Hola, Lucía. La última vez fue corte y tinte castaño, y prefieres el sábado por la mañana. ¿Te dejo el sábado a las 10:00?"],
    ["cliente", "Sí, igual que siempre."],
    ["bot", "Apuntado: Lucía, sábado 10:00, corte y tinte castaño. Esto es un ejemplo, no una clienta real."]
  ];
  var i = 0;
  var timer = 0;
  var pausa = false;
  var visto = false;

  function pintar(linea) {
    var p = document.createElement("p");
    p.className = "burbuja " + linea[0];
    p.textContent = linea[1];
    var s = document.createElement("small");
    s.textContent = (linea[0] === "bot" ? "Asistente" : "Cliente") + " · ejemplo";
    p.appendChild(s);
    log.appendChild(p);
  }
  function paso() {
    if (pausa || i >= lineas.length) return;
    var linea = lineas[i];
    timer = setTimeout(function () {
      pintar(linea);
      i += 1;
      timer = setTimeout(paso, reducir ? 0 : 900);
    }, linea[0] === "bot" ? 700 : 280);
  }
  function empezar() {
    clearTimeout(timer);
    i = 0;
    log.textContent = "";
    paso();
  }
  pausaBtn.addEventListener("click", function () {
    pausa = !pausa;
    pausaBtn.setAttribute("aria-pressed", pausa ? "true" : "false");
    pausaBtn.textContent = pausa ? "Seguir" : "Pausar";
    if (!pausa) paso();
    else clearTimeout(timer);
  });
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting && !visto) {
        visto = true;
        empezar();
        obs.disconnect();
      }
    }, { threshold: 0.4 });
    obs.observe(document.getElementById("memoria"));
  }
})();
