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
      if (formulario.getAttribute("data-envio") === "whatsapp" && window.ENVIO) {
        var aviso = formulario.querySelector("[data-envio-msg]");
        var asuntoW = formulario.getAttribute("data-asunto") || "Mensaje desde la web";
        var esDemo = formulario.getAttribute("data-correo") === "demo";
        var partes = [];
        function pon(etq, v, fin) { if (v) partes.push(etq + " " + v + (fin === false ? "" : ".")); }
        if (esDemo) {
          partes.push("Hola Marcos, vengo de la web (formulario de demo).");
          pon("Me llamo", valor(formulario, "nombre"));
          pon("Mi negocio es", valor(formulario, "tipo"));
          pon("Contacto:", valor(formulario, "contacto"));
          pon("Mensaje:", valor(formulario, "mensaje"), false);
        } else {
          partes.push("Hola Marcos, vengo de la web (formulario de contacto).");
          pon("Me llamo", valor(formulario, "nombre"));
          pon("Mi negocio es", valor(formulario, "negocio"));
          pon("Correo:", valor(formulario, "correo"));
          pon("Teléfono:", valor(formulario, "telefono"));
          pon("Me interesa:", valor(formulario, "interes"));
          pon("Mensaje:", valor(formulario, "mensaje"), false);
        }
        window.ENVIO.enviar(aviso, partes.join(" "), asuntoW, "");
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
