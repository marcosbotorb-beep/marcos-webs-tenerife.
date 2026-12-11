(function () {
  "use strict";

  var S = window.SITIO || {};
  var texto = S.WHATSAPP_TEXTO || "Hola Marcos, he visto tu web y quiero información sobre el asistente";
  var wa = S.WHATSAPP ? "https://wa.me/" + String(S.WHATSAPP).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto) : "";
  var tel = S.TELEFONO_TEL || "";

  /* Envío de formularios sin servidores de terceros: abre WhatsApp de Marcos con los datos escritos
     y deja un enlace de respaldo por correo. Es síncrono: no hay red, así que nunca se queda colgado. */
  window.ENVIO = {
    enlaces: function (texto, asunto) {
      var num = String(S.WHATSAPP || "").replace(/\D/g, "");
      return {
        wa: num ? "https://wa.me/" + num + "?text=" + encodeURIComponent(texto) : "",
        correo: "mailto:" + (S.EMAIL || "") + "?subject=" + encodeURIComponent(asunto || "Mensaje desde la web") + "&body=" + encodeURIComponent(texto)
      };
    },
    enviar: function (aviso, texto, asunto, final) {
      var l = this.enlaces(texto, asunto);
      if (aviso) {
        aviso.hidden = false;
        aviso.className = "nota aviso-ok aviso-envio";
        aviso.textContent = "";
        var fuerte = document.createElement("strong");
        fuerte.textContent = "Se abre WhatsApp: pulsa ENVIAR allí para que me llegue.";
        aviso.appendChild(fuerte);
        var resto = document.createElement("span");
        resto.className = "aviso-envio-resto";
        resto.textContent = " Hasta que pulses ENVIAR en WhatsApp, no me ha llegado nada." + (final ? " " + final : "");
        aviso.appendChild(resto);
        var caja = document.createElement("span");
        caja.className = "envio-respaldo";
        caja.setAttribute("data-envio-respaldo", "");
        if (l.wa) {
          var a1 = document.createElement("a");
          a1.className = "btn btn-principal btn-abrir-wa";
          a1.href = l.wa;
          a1.textContent = "Abrir WhatsApp";
          caja.appendChild(a1);
        }
        var a2 = document.createElement("a");
        a2.href = l.correo; a2.textContent = "o mándalo por correo";
        caja.appendChild(a2);
        var viejo = aviso.parentNode && aviso.parentNode.querySelector("[data-envio-respaldo]");
        if (viejo) viejo.remove();
        aviso.appendChild(caja);
        try { aviso.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* nada */ }
      }
      /* Sin window.open (Safari iOS lo bloquea) y sin salir de la página: el envío lo hace la persona
         pulsando el enlace real «Abrir WhatsApp» de abajo, así siempre ve el aviso. */
      return l;
    }
  };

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
    if (!pie.querySelector(".sello-tf")) {
      var sello = document.createElement("p");
      sello.className = "sello-tf sello-pie";
      sello.lang = "es";
      sello.innerHTML = "<span class=\"sello-hecho\">Hecho en Tenerife, de noche y con cariño</span><span class=\"sello-islas\">Islas Canarias</span>";
      pie.insertBefore(sello, pie.firstChild);
    }
    if (pie.querySelector(".nota-cookies")) return;
    var nota = document.createElement("p");
    nota.className = "nota-cookies";
    nota.textContent = "Solo cookies técnicas. Esta web no usa analítica ni publicidad.";
    pie.appendChild(nota);
  });

  document.querySelectorAll("[data-whatsapp]").forEach(function (enlace) {
    if (!S.WHATSAPP) {
      enlace.hidden = true;
      return;
    }
    var propio = enlace.getAttribute("data-wa-texto");
    enlace.hidden = false;
    enlace.href = propio
      ? "https://wa.me/" + String(S.WHATSAPP).replace(/\D/g, "") + "?text=" + encodeURIComponent(propio)
      : wa;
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
    var oficinaVisible = false;
    var menuAbierto = false;
    var hero = document.querySelector(".hero");
    var telefono = document.getElementById("telefono");
    var esInicio = !!document.querySelector(".hero.hero-venta");
    var menu = document.getElementById("nav-check");
    function sincronizar() {
      boton.classList.toggle("wa-espera", esInicio || heroVisible || oficinaVisible || menuAbierto);
      if (esInicio) {
        var pie = (telefono || hero).getBoundingClientRect().bottom;
        boton.classList.toggle("wa-espera", pie > window.innerHeight * 0.85 || menuAbierto);
      }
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
    var oficina = document.querySelector(".oficina-lienzo");
    if (oficina && "IntersectionObserver" in window) {
      var vigiaOficina = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            oficinaVisible = entrada.isIntersecting && entrada.intersectionRatio > 0.4;
            sincronizar();
          });
        },
        { threshold: [0, 0.4, 0.7] }
      );
      vigiaOficina.observe(oficina);
    }
    if (menu) {
      menu.addEventListener("change", function () {
        menuAbierto = menu.checked;
        sincronizar();
      });
    }
    if (esInicio) {
      window.addEventListener("scroll", sincronizar, { passive: true });
      window.addEventListener("resize", sincronizar);
    }
    sincronizar();
  }

  var saludoTexto = document.getElementById("saludo-texto");
  var horaCanarias = document.getElementById("hora-canarias");
  if (saludoTexto && horaCanarias) {
    try {
      var ahoraIsla = new Date();
      var hIsla = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Atlantic/Canary", hour: "numeric", hourCycle: "h23" }).format(ahoraIsla));
      horaCanarias.textContent = new Intl.DateTimeFormat("es-ES", { timeZone: "Atlantic/Canary", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ahoraIsla);
      horaCanarias.setAttribute("datetime", ahoraIsla.toISOString());
      saludoTexto.textContent = (hIsla < 6 || hIsla >= 21) ? "Buenas noches, chacho." : (hIsla < 14 ? "Buenos días." : "Buenas tardes.");
    } catch (e) { /* se queda el texto de la página */ }
  }

  var SELLO = {
    es: ["Hecho en Tenerife, de noche y con cariño", "Islas Canarias"],
    en: ["Made in Tenerife, at night and with care", "Canary Islands"],
    de: ["Gemacht auf Teneriffa, nachts und mit Liebe", "Kanarische Inseln"],
    fr: ["Fait à Tenerife, la nuit et avec soin", "Îles Canaries"],
    it: ["Fatto a Tenerife, di notte e con cura", "Isole Canarie"],
    nl: ["Gemaakt op Tenerife, ’s nachts en met zorg", "Canarische Eilanden"],
    sv: ["Gjort på Teneriffa, om natten och med omtanke", "Kanarieöarna"],
    nb: ["Laget på Tenerife, om natten og med omtanke", "Kanariøyene"]
  };
  function pintarSello(lang) {
    var par = SELLO[lang] || SELLO.es;
    document.querySelectorAll(".sello-tf").forEach(function (nodo) {
      nodo.lang = SELLO[lang] ? lang : "es";
      var hecho = nodo.querySelector(".sello-hecho");
      var islas = nodo.querySelector(".sello-islas");
      if (!islas && nodo.parentElement) islas = nodo.parentElement.querySelector(".sello-islas");
      if (hecho) hecho.textContent = par[0];
      if (islas) islas.textContent = par[1];
    });
  }
  function repararSelloViejo() {
    var grupo = document.querySelector(".sello-grupo");
    if (!grupo || grupo.querySelector(".sello-pilar")) return;
    var script = document.querySelector("script[src*='sitio.js']");
    var raiz = script ? (script.getAttribute("src") || "").replace(/js\/sitio\.js.*$/, "") : "";
    var vieja = grupo.querySelector(".bandera-ola");
    if (vieja) {
      var img = document.createElement("img");
      img.className = "bandera-ola";
      img.alt = "";
      img.width = 72;
      img.height = 53;
      img.src = raiz + "img/bandera-canarias.svg?v=4";
      vieja.replaceWith(img);
    }
    var sello = grupo.querySelector(".sello-tf");
    if (sello && !sello.parentElement.classList.contains("sello-pilar")) {
      var hecho = sello.querySelector(".sello-hecho");
      var texto = (hecho ? hecho.textContent : sello.textContent || "").replace(/[\u{1F1E6}-\u{1F1FF}]/gu, "").replace(/\s+/g, " ").trim();
      var pilar = document.createElement("div");
      pilar.className = "sello-pilar";
      var p = document.createElement("p");
      p.className = "sello-tf";
      p.lang = "es";
      var span = document.createElement("span");
      span.className = "sello-hecho";
      span.textContent = texto || "Hecho en Tenerife, de noche y con cariño";
      p.appendChild(span);
      var islas = document.createElement("p");
      islas.className = "sello-islas";
      islas.textContent = "Islas Canarias";
      pilar.appendChild(p);
      pilar.appendChild(islas);
      sello.replaceWith(pilar);
    }
    var pareja = grupo.querySelector(".traje-canario");
    if (pareja && pareja.getAttribute("viewBox") === "0 0 160 120") {
      fetch(raiz + "img/pareja-isa.svg?v=4").then(function (r) { return r.text(); }).then(function (txt) {
        var svg = new DOMParser().parseFromString(txt, "image/svg+xml").documentElement;
        if (!svg || svg.tagName.toLowerCase() !== "svg") return;
        svg.classList.add("traje-canario");
        pareja.replaceWith(document.importNode(svg, true));
      }).catch(function () {});
    }
  }
  repararSelloViejo();
  document.querySelectorAll("[data-idioma]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      pintarSello(boton.getAttribute("data-idioma"));
    });
  });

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
