(function () {
  "use strict";

  var S = window.SITIO || {};
  var texto = S.WHATSAPP_TEXTO || "Hola Marcos, he visto tu web y quiero información sobre el asistente";
  var wa = S.WHATSAPP ? "https://wa.me/" + String(S.WHATSAPP).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto) : "";
  var tel = S.TELEFONO_TEL || "";

  if (S.GSC_VERIFICATION) {
    var meta = document.createElement("meta");
    meta.name = "google-site-verification";
    meta.content = S.GSC_VERIFICATION;
    document.head.appendChild(meta);
  }

  if (S.NIF) {
    document.querySelectorAll("[data-nif]").forEach(function (nodo) {
      nodo.textContent = S.NIF;
    });
  }

  if (S.DIRECCION) {
    document.querySelectorAll("[data-direccion]").forEach(function (nodo) {
      nodo.textContent = S.DIRECCION;
    });
  }

  document.querySelectorAll(".pie .envoltorio").forEach(function (pie) {
    if (pie.querySelector(".nota-cookies")) return;
    var nota = document.createElement("p");
    nota.className = "nota-cookies";
    nota.textContent = "Solo cookies técnicas. Esta web no usa analítica ni publicidad.";
    pie.appendChild(nota);
  });

  document.querySelectorAll("[data-whatsapp]").forEach(function (enlace) {
    if (!wa) {
      enlace.hidden = true;
      return;
    }
    enlace.hidden = false;
    enlace.href = wa;
  });

  document.querySelectorAll("[data-telefono]").forEach(function (enlace) {
    if (!tel) {
      enlace.hidden = true;
      return;
    }
    enlace.hidden = false;
    enlace.href = "tel:" + tel;
  });

  document.querySelectorAll("[data-telefono-visible]").forEach(function (nodo) {
    if (S.TELEFONO_VISIBLE) nodo.textContent = S.TELEFONO_VISIBLE;
  });

  if (wa && !document.querySelector(".wa-flotante")) {
    var boton = document.createElement("a");
    boton.className = "wa-flotante";
    boton.href = wa;
    boton.setAttribute("aria-label", "Escribir a Marcos por WhatsApp");
    boton.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 4.8A2.8 2.8 0 0 1 7.8 2h8.4A2.8 2.8 0 0 1 19 4.8v8.2a2.8 2.8 0 0 1-2.8 2.8H9.2L4.6 20.6c-.7.6-1.6-.1-1.6-.9V4.8z"/></svg><span>WhatsApp</span>';
    document.body.appendChild(boton);
    document.body.classList.add("con-wa");
    var heroVisible = false;
    var menuAbierto = false;
    var hero = document.querySelector(".hero");
    var menu = document.getElementById("nav-check");
    function sincronizar() {
      boton.classList.toggle("wa-espera", heroVisible || menuAbierto);
    }
    if (hero && "IntersectionObserver" in window) {
      heroVisible = true;
      var vigia = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            heroVisible = entrada.isIntersecting && entrada.intersectionRatio > 0.45;
            sincronizar();
          });
        },
        { threshold: [0, 0.45, 0.75] }
      );
      vigia.observe(hero);
    }
    if (menu) {
      menu.addEventListener("change", function () {
        menuAbierto = menu.checked;
        sincronizar();
      });
    }
    sincronizar();
  }

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("en-vista");
            observador.unobserve(entrada.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".revelar").forEach(function (nodo) {
      observador.observe(nodo);
    });
  }
})();
