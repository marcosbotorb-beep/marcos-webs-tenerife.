(function () {
  "use strict";

  var DESTINO = "marcos.botorb@gmail.com";

  function valor(formulario, nombre) {
    var campo = formulario.elements.namedItem(nombre);
    if (!campo) return "";
    return (campo.value || "").trim();
  }

  function linea(etiqueta, texto) {
    return etiqueta + ": " + (texto || "—");
  }

  document.querySelectorAll("form[data-correo]").forEach(function (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      if (typeof formulario.checkValidity === "function" && !formulario.checkValidity()) {
        formulario.reportValidity();
        return;
      }
      if (formulario.getAttribute("data-envio") === "formsubmit") {
        var aviso = formulario.querySelector("[data-envio-msg]");
        var destinoAjax = (window.SITIO && SITIO.EMAIL) || DESTINO;
        if (aviso) { aviso.hidden = false; aviso.textContent = "Espera un fisco…"; }
        var datos = { _subject: formulario.getAttribute("data-asunto") || "Mensaje desde la web", _captcha: "false", _template: "table" };
        Array.prototype.forEach.call(formulario.elements, function (el) {
          if (!el.name || el.type === "submit") return;
          datos[el.name] = el.type === "checkbox" ? (el.checked ? "si" : "") : el.value;
        });
        fetch("https://formsubmit.co/ajax/" + encodeURIComponent(destinoAjax), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(datos)
        }).then(function (res) {
          if (aviso) aviso.textContent = res.ok ? "Recibido, te escribo yo." : "No ha salido el envío. Escríbeme por WhatsApp.";
        }).catch(function () {
          if (aviso) aviso.textContent = "No ha salido el envío. Escríbeme por WhatsApp.";
        });
        return;
      }
      var asunto = formulario.getAttribute("data-asunto") || "Consulta desde la web";
      var cuerpo = "";

      if (formulario.getAttribute("data-correo") === "demo") {
        cuerpo = [
          linea("Nombre", valor(formulario, "nombre")),
          linea("Nombre del negocio", valor(formulario, "negocio")),
          linea("Tipo de negocio", valor(formulario, "tipo")),
          linea("Correo", valor(formulario, "correo")),
          linea("Teléfono", valor(formulario, "telefono")),
          linea("Cómo coges ahora las citas o las reservas", valor(formulario, "citas")),
          linea("Mensaje", valor(formulario, "mensaje"))
        ].join("\n");
      } else {
        cuerpo = [
          linea("Nombre", valor(formulario, "nombre")),
          linea("Nombre del negocio", valor(formulario, "negocio")),
          linea("Correo", valor(formulario, "correo")),
          linea("Teléfono", valor(formulario, "telefono")),
          linea("Qué te interesa", valor(formulario, "interes")),
          linea("Mensaje", valor(formulario, "mensaje"))
        ].join("\n");
      }

      var url =
        "mailto:" +
        DESTINO +
        "?subject=" +
        encodeURIComponent(asunto) +
        "&body=" +
        encodeURIComponent(cuerpo);

      window.location.href = url;
    });
  });
})();
