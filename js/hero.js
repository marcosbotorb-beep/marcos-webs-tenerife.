(function () {
  "use strict";

  var CHATS = {
    clinica: {
      negocio: "Consulta",
      es: [
        ["cliente", "Hola, ¿tenéis hueco mañana para una revisión?"],
        ["bot", "Hola. La consulta está cerrada ahora, pero puedo dejarte la cita. ¿Mañana por la mañana o por la tarde?"],
        ["cliente", "Por la mañana. Me llamo Laura Martín."],
        ["bot", "Queda mañana a las 10:00, Laura Martín. Te mando la confirmación por aquí. Si necesitas cambiarla, responde a este mensaje."]
      ],
      en: [
        ["cliente", "Hi, do you have a slot tomorrow for a check-up?"],
        ["bot", "Hi. The clinic is closed now, but I can book it. Tomorrow morning or afternoon?"],
        ["cliente", "Morning, please. The name is Laura Martín."],
        ["bot", "Booked: tomorrow at 10:00, Laura Martín. I’ll confirm here. Reply to this message if you need to change it."]
      ],
      de: [
        ["cliente", "Guten Abend. Haben Sie morgen einen Termin für eine Kontrolle?"],
        ["bot", "Guten Abend. Die Praxis ist jetzt geschlossen, aber ich kann den Termin eintragen. Morgen Vormittag oder Nachmittag?"],
        ["cliente", "Vormittag. Name: Laura Martín."],
        ["bot", "Eingetragen: morgen um 10:00 Uhr, Laura Martín. Die Bestätigung kommt hier. Zum Ändern antworten Sie einfach."]
      ]
    },
    restaurante: {
      negocio: "Restaurante",
      es: [
        ["cliente", "Buenas, ¿tenéis mesa mañana para cuatro, sobre las nueve?"],
        ["bot", "Buenas. Ya hemos cerrado, pero puedo anotarla. ¿Mañana a las 21:00, para 4, dentro o en la terraza?"],
        ["cliente", "Terraza. A nombre de Pablo."],
        ["bot", "Anotado: mañana 21:00, 4 personas, terraza, Pablo. Si alguien tiene una alergia, dímelo y lo dejo en la reserva."]
      ],
      en: [
        ["cliente", "Hi, table for 4 tomorrow around 9?"],
        ["bot", "Hi. We’re closed now, but I can book it. Tomorrow at 21:00, inside or on the terrace?"],
        ["cliente", "Terrace. Name is Pablo."],
        ["bot", "Booked: tomorrow 21:00, 4 people, terrace, Pablo. Tell me any allergy and I’ll add it to the booking."]
      ],
      de: [
        ["cliente", "Guten Abend. Habt ihr morgen einen Tisch für 4, gegen 21 Uhr?"],
        ["bot", "Guten Abend. Wir haben geschlossen, aber ich kann ihn eintragen. Morgen 21:00 Uhr, drinnen oder auf der Terrasse?"],
        ["cliente", "Terrasse. Name: Pablo."],
        ["bot", "Notiert: morgen 21:00 Uhr, 4 Personen, Terrasse, Pablo. Bei einer Allergie einfach hier antworten."]
      ]
    },
    optica: {
      negocio: "Óptica",
      es: [
        ["cliente", "Se me ha roto una patilla. ¿Puedo pasar mañana a que me la miréis?"],
        ["bot", "Hola. La óptica está cerrada, pero te dejo hueco. ¿Mañana a las 11:30 te viene bien para la patilla?"],
        ["cliente", "Sí. Soy Andrés Ruiz. Las gafas son de metal."],
        ["bot", "Queda mañana a las 11:30, Andrés Ruiz, arreglo de patilla. Trae las gafas. Si al final no puedes, responde aquí."]
      ],
      en: [
        ["cliente", "A temple snapped. Can someone look at it tomorrow?"],
        ["bot", "Hi. The shop is closed, but I can save you a slot. Does tomorrow at 11:30 work?"],
        ["cliente", "Yes. Andrés Ruiz. Metal frames."],
        ["bot", "Booked: tomorrow 11:30, Andrés Ruiz, temple repair. Bring the glasses. Reply here if you need to move it."]
      ],
      de: [
        ["cliente", "Ein Bügel ist abgebrochen. Kann ich morgen vorbeikommen?"],
        ["bot", "Guten Abend. Das Geschäft ist zu, aber ich reserviere Ihnen einen Termin. Passt morgen um 11:30 Uhr?"],
        ["cliente", "Ja. Andrés Ruiz. Metallgestell."],
        ["bot", "Reserviert: morgen 11:30 Uhr, Andrés Ruiz, Bügel reparieren. Bringen Sie die Brille mit."]
      ]
    },
    peluqueria: {
      negocio: "Peluquería",
      es: [
        ["cliente", "¿Me apuntas el sábado para corte y color? Por la mañana si puede ser."],
        ["bot", "Hola. Ya hemos cerrado, pero miro el sábado. ¿A las 10:30, corte y color, te encaja?"],
        ["cliente", "Perfecto. Soy Nuria, el color es el de siempre."],
        ["bot", "Apuntada: sábado 10:30, Nuria, corte y color. Te guardo que es el color de la última vez. Si quieres otra hora, dímelo."]
      ],
      en: [
        ["cliente", "Can you book me Saturday morning for a cut and colour?"],
        ["bot", "Hi. We’re closed now, but Saturday is open. 10:30 for cut and colour?"],
        ["cliente", "Yes. I’m Nuria, same colour as last time."],
        ["bot", "Booked: Saturday 10:30, Nuria, cut and colour, same as last time. Reply here to change it."]
      ],
      de: [
        ["cliente", "Kannst du mich am Samstag vormittags für Schnitt und Farbe eintragen?"],
        ["bot", "Hallo. Wir haben zu, aber der Samstag geht. 10:30 Uhr, Schnitt und Farbe?"],
        ["cliente", "Ja. Ich bin Nuria, dieselbe Farbe wie beim letzten Mal."],
        ["bot", "Eingetragen: Samstag 10:30 Uhr, Nuria, Schnitt und Farbe wie beim letzten Mal."]
      ]
    },
    apartamento: {
      negocio: "Apartamento",
      es: [
        ["cliente", "Hola, aterrizamos el viernes a las 22:10. ¿El apartamento está libre de viernes a lunes?"],
        ["bot", "Hola. Ahora no estoy en recepción, pero puedo anotarlo. ¿Viernes a lunes, llegada sobre las 22:10, para cuántas personas?"],
        ["cliente", "Dos adultos. A nombre de Helen Berger."],
        ["bot", "Anotado: viernes a lunes, 2 adultos, Helen Berger, llegada tarde. Mañana te confirmo la llave y cómo entrar. El check-in de noche queda pedido."]
      ],
      en: [
        ["cliente", "Hi, we land Friday at 22:10. Is the flat free Friday to Monday?"],
        ["bot", "Hi. Reception is closed, but I can note it. Friday to Monday, landing about 22:10. How many guests?"],
        ["cliente", "Two adults. Name: Helen Berger."],
        ["bot", "Noted: Friday to Monday, 2 adults, Helen Berger, late arrival. Tomorrow I’ll confirm the key and how to get in."]
      ],
      de: [
        ["cliente", "Hallo, wir landen Freitag um 22:10. Ist die Wohnung von Freitag bis Montag frei?"],
        ["bot", "Hallo. Die Rezeption ist zu, aber ich notiere es. Freitag bis Montag, Ankunft gegen 22:10. Wie viele Personen?"],
        ["cliente", "Zwei Erwachsene. Name: Helen Berger."],
        ["bot", "Notiert: Freitag bis Montag, 2 Erwachsene, Helen Berger, späte Ankunft. Morgen bestätige ich den Schlüssel."]
      ]
    },
    taller: {
      negocio: "Taller",
      es: [
        ["cliente", "El coche no arranca. ¿Podéis mirarlo mañana a primera hora?"],
        ["bot", "Hola. El taller está cerrado, pero te dejo el primer hueco. ¿Mañana a las 8:30 lo traes tú o hace falta grúa?"],
        ["cliente", "Lo llevo yo. Es una furgoneta, matrícula 1234 ABC. Soy Mario."],
        ["bot", "Queda mañana a las 8:30, Mario, furgoneta 1234 ABC, no arranca. Si al final pides grúa, responde aquí y lo apunto."]
      ],
      en: [
        ["cliente", "The van won’t start. Can you look at it first thing tomorrow?"],
        ["bot", "Hi. The garage is closed, but I can hold the first slot. Tomorrow at 8:30: you bring it, or do you need a tow?"],
        ["cliente", "I’ll bring it. Van, plate 1234 ABC. I’m Mario."],
        ["bot", "Booked: tomorrow 8:30, Mario, van 1234 ABC, won’t start. If you end up needing a tow, reply here."]
      ],
      de: [
        ["cliente", "Das Auto springt nicht an. Könnt ihr morgen früh draufschauen?"],
        ["bot", "Hallo. Die Werkstatt ist zu, aber ich reserviere den ersten Termin. Morgen 8:30 Uhr: bringen Sie ihn, oder brauchen Sie einen Abschleppwagen?"],
        ["cliente", "Ich bringe ihn. Transporter, Kennzeichen 1234 ABC. Ich bin Mario."],
        ["bot", "Reserviert: morgen 8:30 Uhr, Mario, Transporter 1234 ABC, springt nicht an."]
      ]
    }
  };

  var IDIOMAS = { es: "es", en: "en", de: "de" };
  var sector = "clinica";
  var idioma = "es";
  var pausado = false;
  var indice = 0;
  var temporizador = null;
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var log = document.getElementById("chat-log");
  var nombre = document.getElementById("chat-negocio");
  var botonPausa = document.getElementById("chat-pausa");
  if (!log) return;

  function limpiarTiempo() {
    if (temporizador) {
      clearTimeout(temporizador);
      temporizador = null;
    }
  }

  function quitarEscribiendo() {
    var nodo = log.querySelector(".escribiendo");
    if (nodo) nodo.remove();
  }

  function pintar(linea) {
    var p = document.createElement("p");
    p.className = "burbuja " + (linea[0] === "bot" ? "bot" : "cliente");
    p.lang = idioma === "es" ? "es" : idioma;
    p.textContent = linea[1];
    var pie = document.createElement("small");
    pie.textContent = linea[0] === "bot" ? "Asistente · 23:47" : "Cliente · 23:47";
    p.appendChild(pie);
    log.appendChild(p);
  }

  function siguiente() {
    if (pausado) return;
    var lineas = CHATS[sector][idioma];
    if (indice >= lineas.length) return;
    var linea = lineas[indice];
    var espera = reducir ? 0 : linea[0] === "bot" ? 700 : 280;
    if (!reducir && linea[0] === "bot") {
      var puntos = document.createElement("div");
      puntos.className = "escribiendo";
      puntos.setAttribute("aria-hidden", "true");
      puntos.innerHTML = "<i></i><i></i><i></i>";
      log.appendChild(puntos);
    }
    temporizador = setTimeout(function () {
      quitarEscribiendo();
      pintar(linea);
      indice += 1;
      var lectura = reducir ? 0 : Math.min(1700, 420 + linea[1].length * 16);
      temporizador = setTimeout(siguiente, lectura);
    }, espera);
  }

  function empezar() {
    limpiarTiempo();
    pausado = false;
    indice = 0;
    log.textContent = "";
    if (nombre) nombre.textContent = CHATS[sector].negocio;
    if (botonPausa) botonPausa.textContent = "Pausar";
    siguiente();
  }

  document.querySelectorAll("[data-idioma]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      var nuevo = boton.getAttribute("data-idioma");
      if (!IDIOMAS[nuevo]) return;
      idioma = nuevo;
      document.querySelectorAll("[data-idioma]").forEach(function (otro) {
        otro.setAttribute("aria-pressed", otro === boton ? "true" : "false");
      });
      empezar();
    });
  });

  function elegirSector(clave, desplazar) {
    if (!CHATS[clave]) return;
    sector = clave;
    document.querySelectorAll("[data-sector]").forEach(function (boton) {
      boton.setAttribute("aria-pressed", boton.getAttribute("data-sector") === clave ? "true" : "false");
    });
    empezar();
    if (desplazar) {
      var tel = document.getElementById("telefono");
      if (tel) tel.scrollIntoView({ behavior: reducir ? "auto" : "smooth", block: "center" });
    }
  }

  document.querySelectorAll("[data-sector]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      elegirSector(boton.getAttribute("data-sector"), false);
    });
  });

  document.querySelectorAll("[data-ir-sector]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      elegirSector(boton.getAttribute("data-ir-sector"), true);
    });
  });

  if (botonPausa) {
    botonPausa.addEventListener("click", function () {
      if (pausado) {
        pausado = false;
        botonPausa.textContent = "Pausar";
        siguiente();
        return;
      }
      pausado = true;
      limpiarTiempo();
      quitarEscribiendo();
      botonPausa.textContent = "Seguir";
    });
  }

  var repetir = document.getElementById("chat-repite");
  if (repetir) repetir.addEventListener("click", empezar);

  empezar();
})();
