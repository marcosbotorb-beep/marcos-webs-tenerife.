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
        var boton = formulario.querySelector('button[type="submit"]');
        var anterior = formulario.querySelector("[data-envio-respaldo]");
        if (anterior) anterior.remove();
        if (aviso) { aviso.hidden = false; aviso.className = "nota"; aviso.textContent = "Enviando…"; }
        if (boton) boton.disabled = true;
        var asuntoF = formulario.getAttribute("data-asunto") || "Mensaje desde la web";
        var datos = { _subject: asuntoF, _captcha: "false", _template: "table" };
        Array.prototype.forEach.call(formulario.elements, function (el) {
          if (!el.name || el.type === "submit") return;
          datos[el.name] = el.type === "checkbox" ? (el.checked ? "si" : "") : el.value;
        });
        var lineas = [asuntoF, linea("Nombre", valor(formulario, "nombre")), linea("WhatsApp o correo", valor(formulario, "contacto") || valor(formulario, "correo")),
          linea("Tipo de negocio", valor(formulario, "tipo")), linea("Mensaje", valor(formulario, "mensaje"))];
        var texto = lineas.join("\n");
        var esDemo = formulario.getAttribute("data-correo") === "demo";
        var wa = "https://wa.me/34642032375?text=" + encodeURIComponent(esDemo ? texto.replace(asuntoF, "Hola Marcos, vengo de la web (formulario de demo) y quiero ver la demo del asistente para mi negocio:") : texto);
        var correo = "mailto:" + destinoAjax + "?subject=" + encodeURIComponent(asuntoF) + "&body=" + encodeURIComponent(texto);
        function respaldo(motivo) {
          if (boton) boton.disabled = false;
          if (!aviso) return;
          aviso.hidden = false;
          aviso.className = "nota aviso-error";
          aviso.textContent = (motivo || "No ha salido el envío por la web") + ". Tus datos NO le han llegado a Marcos todavía. Mándaselos directamente, ya van escritos:";
          var caja = document.createElement("span");
          caja.setAttribute("data-envio-respaldo", "");
          caja.className = "envio-respaldo";
          caja.innerHTML = ' <a class="btn btn-principal" target="_blank" rel="noopener"></a> <a></a>';
          caja.children[0].href = wa; caja.children[0].textContent = "Enviar por WhatsApp";
          caja.children[1].href = correo; caja.children[1].textContent = "o por correo";
          aviso.parentNode.insertBefore(caja, aviso.nextSibling);
        }
        var controlador = window.AbortController ? new AbortController() : null;
        var corte = setTimeout(function () { if (controlador) controlador.abort(); }, 12000);
        fetch("https://formsubmit.co/ajax/" + encodeURIComponent(destinoAjax), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(datos),
          signal: controlador ? controlador.signal : undefined
        }).then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (cuerpo) {
            clearTimeout(corte);
            /* FormSubmit responde 200 aunque no entregue (p. ej. «This form needs Activation»); el veredicto va en el cuerpo. */
            var bien = res.ok && String(cuerpo.success).toLowerCase() === "true";
            if (bien) {
              if (boton) boton.disabled = false;
              if (aviso) {
                aviso.className = "nota aviso-ok";
                aviso.textContent = esDemo
                  ? "Tus datos le han llegado a Marcos. Te escribo yo por WhatsApp y te enseño la demo; no se envía nada automático. Mientras, puedes probar el chat ahora mismo en la portada."
                  : "Tus datos le han llegado a Marcos. Te contesto yo en persona, por WhatsApp o correo.";
              }
              formulario.reset();
            } else {
              var m = String(cuerpo.message || "");
              respaldo(/activation/i.test(m) ? "El formulario de la web todavía no está activado" : "No ha salido el envío por la web");
            }
          });
        }).catch(function () {
          clearTimeout(corte);
          respaldo(controlador && controlador.signal.aborted ? "El envío ha tardado demasiado" : "No ha salido el envío por la web");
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
