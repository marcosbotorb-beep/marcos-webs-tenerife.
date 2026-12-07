(function (raiz) {
  "use strict";

  var DIAS = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
  var DIAS_LARGO = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var NO_ENTENDI = [
    "Perdona, no te entendí bien. ¿Quieres reservar, o saber el horario o los precios?",
    "No te pillé. Prueba con uno de estos botones.",
    "¿Me lo dices de otra forma?"
  ];

  var SECTORES = {
    restaurante: {
      nombre: "Restaurante",
      ejemplo: "mesa para 4 el viernes a las 9",
      horario: "de 13:00 a 16:00 y de 20:00 a 23:30. Lunes cerrado.",
      cerrado: { 1: true },
      huecos: { cena: ["20:00", "20:30", "21:00", "21:30"], comida: ["13:30", "14:00", "14:30"] },
      ocupado: { cena: [] },
      precios: "El menú del día son 14 €. La carta va aparte.",
      faqs: [
        { re: /trona|ninos|niños/, texto: "Sí, hay trona. Dímelo al reservar y lo apunto." },
        { re: /perro|mascota/, texto: "En la terraza se puede llevar una mascota pequeña. Dentro, no." },
        { re: /tarjeta/, texto: "Sí, se puede pagar con tarjeta en el local." },
        { re: /alerg/, texto: "Dime la alergia y la dejo escrita en la reserva." },
        { re: /terraza/, texto: "Sí, hay terraza. Si la quieren, lo apunto junto a la reserva." }
      ]
    },
    peluqueria: {
      nombre: "Peluquería",
      ejemplo: "corte mañana a las 10",
      horario: "de martes a sábado, de 10:00 a 20:00. Domingo cerrado.",
      cerrado: { 0: true },
      huecos: { cualquiera: ["10:30", "12:00", "16:30", "18:00"] },
      ocupado: { cualquiera: ["10:00", "12:00"] },
      precios: "El corte son 18 € y el tinte, 35 €. Son precios de ejemplo de esta demo.",
      faqs: [
        { re: /tarjeta/, texto: "Sí, se puede pagar con tarjeta." },
        { re: /dura|cuanto tarda|cuánto tarda/, texto: "Un corte suele llevar unos 30 minutos. El tinte, cerca de una hora." },
        { re: /nino|niño|ninos/, texto: "También hay hueco para peinar a los niños. Dime la edad al reservar." }
      ]
    },
    clinica: {
      nombre: "Consulta",
      ejemplo: "cita para valoración mañana",
      horario: "de lunes a viernes, de 9:00 a 14:00 y de 16:00 a 20:00.",
      cerrado: { 0: true, 6: true },
      huecos: { cualquiera: ["10:00", "11:30", "16:30", "17:30"] },
      ocupado: { cualquiera: ["17:00"] },
      precios: "La valoración la confirma la consulta. No doy un precio médico por aquí.",
      faqs: [
        { re: /mutua|seguro/, texto: "Si vienes por mutua, trae la tarjeta y lo miran en la consulta." },
        { re: /urgen/, texto: "Si es algo que no puede esperar, ve a urgencias o llama al 112. Yo no doy consejos médicos." }
      ]
    },
    apartamento: {
      nombre: "Apartamentos",
      ejemplo: "estudio del viernes al lunes para 2",
      horario: "La entrada es desde las 15:00. La oficina contesta de 9:00 a 20:00, y el asistente el resto del día.",
      cerrado: {},
      huecos: { cualquiera: ["15:00", "16:00", "18:00", "22:00"] },
      ocupado: { cualquiera: [] },
      precios: "El estudio de ejemplo sale desde 70 € la noche. El precio real lo confirma el alojamiento.",
      faqs: [
        { re: /mascota|perro/, texto: "Se puede llevar una mascota pequeña. Dímelo al reservar y lo anoto." },
        { re: /cuna|supletoria/, texto: "¿Necesitan cuna o cama supletoria? Lo apunto en la reserva." },
        { re: /llave|entrar|instrucc/, texto: "Las instrucciones de entrada se mandan por aquí cuando la reserva está pedida." }
      ]
    },
    taller: {
      nombre: "Taller",
      ejemplo: "revisión el jueves por la mañana",
      horario: "de lunes a viernes, de 8:30 a 18:00. Sábados hasta las 13:00.",
      cerrado: { 0: true },
      huecos: { cualquiera: ["08:30", "10:00", "12:00", "16:00"] },
      ocupado: { cualquiera: [] },
      precios: "El presupuesto se mira con el coche delante. No doy una cifra de noche.",
      faqs: [
        { re: /grua|carretera|averia/, texto: "Si es una avería en carretera, llama a tu asistencia. Yo te dejo la cita para cuando lo traigas." },
        { re: /tarjeta/, texto: "Sí, en el taller se puede pagar con tarjeta." }
      ]
    }
  };

  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ñoos+/g, "ños")
      .replace(/chacho+/g, "chacho")
      .replace(/[¿?¡!.,;:]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function typos(s) {
    return s
      .replace(/\b(kiero|qiero|kero)\b/g, "quiero")
      .replace(/\b(cta|sita|zita)\b/g, "cita")
      .replace(/\b(xfa|xfavor|porfa)\b/g, "")
      .replace(/\bfinde\b/g, "fin de semana");
  }

  function detectarCanario(texto) {
    if (raiz.Canario && Canario.detalle) return Canario.detalle(texto);
    var t = fold(texto);
    var peso = 0;
    if (/mi nin[oa]/.test(t)) peso += 2;
    if (/\bños\b|\bchach[oa]\b|\bguaguas?\b|fuerte cosa|de chiripa|enyesque|\bcholas\b/.test(t)) peso += 2;
    if (/hueco|\bustedes\b|\bahorita\b|\bpa\s+\S+|que fuerte/.test(t)) peso += 1;
    return { activo: peso >= 2, peso: peso };
  }

  function idiomaDe(t) {
    if (/\b(hello|hi|table|tomorrow|appointment|book)\b/.test(t)) return "en";
    if (/\b(hallo|guten|tisch|morgen|termin)\b/.test(t)) return "de";
    if (/\b(bonjour|demain|ouvert)\b/.test(t)) return "fr";
    return "es";
  }

  function crear(sector, opts) {
    opts = opts || {};
    var id = SECTORES[sector] ? sector : "restaurante";
    return {
      sector: id,
      negocio: (opts.negocio || SECTORES[id].nombre).toString().slice(0, 40),
      memoria: {},
      reserva: null,
      phase: "welcome",
      modo: "neutro",
      modoManual: null,
      neutros: 0,
      noEntendi: 0,
      espera: null,
      ahora: opts.ahora ? new Date(opts.ahora) : new Date()
    };
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function horaTexto(h, m) { return pad(h) + ":" + pad(m); }

  function resolverHora(t, state) {
    var m = t.match(/(?:a\s+las\s+|las\s+)?(\d{1,2})(?:\s*:\s*(\d{2})|\s+y\s+media|\s+y\s+cuarto|\s+menos\s+cuarto)?/);
    if (!m) return null;
    if (!/(a las|las |\by media\b|\by cuarto\b|menos cuarto|\d{1,2}:\d{2})/.test(t) && !/^\d{1,2}$/.test(t)) {
      if (!new RegExp("\\b" + m[1] + "\\s+y\\s+(media|cuarto)|\\b" + m[1] + "\\s+menos").test(t) && !/a las|las /.test(t)) return null;
    }
    var h = Number(m[1]);
    var min = 0;
    if (/y media/.test(t)) min = 30;
    else if (/y cuarto/.test(t)) min = 15;
    else if (/menos cuarto/.test(t)) { min = 45; h = (h + 23) % 24; }
    else if (m[2]) min = Number(m[2]);
    var cena = /cena|cenar|de la noche|\bnoche\b/.test(t) || state.memoria.franja === "cena";
    var manana = /por la manana|de la manana/.test(t);
    var tarde = /por la tarde|de la tarde/.test(t) || state.memoria.franja === "tarde";
    if (h >= 1 && h <= 11) {
      if (cena || tarde) h += 12;
      else if (!manana) {
        var tardeOk = huecoLibre(state, horaTexto(h + 12, min));
        var diaOk = huecoLibre(state, horaTexto(h, min));
        if (tardeOk && !diaOk) h += 12;
        else if (state.sector === "restaurante" && !manana) h += 12;
      }
    }
    if (h === 24) h = 0;
    return horaTexto(h % 24, min);
  }

  function franjaDe(t, hora) {
    if (/cena|cenar|de la noche/.test(t)) return "cena";
    if (/comida|comer|almuerzo/.test(t)) return "comida";
    if (!hora) return null;
    var h = Number(hora.slice(0, 2));
    if (h >= 19 || h === 0) return "cena";
    if (h >= 12 && h < 17) return "comida";
    return null;
  }

  function listaHuecos(state) {
    var cfg = SECTORES[state.sector];
    var fr = state.memoria.franja;
    var base = (fr && cfg.huecos[fr]) || cfg.huecos.cualquiera || cfg.huecos.cena || [];
    var ocup = (fr && cfg.ocupado[fr]) || cfg.ocupado.cualquiera || [];
    return base.filter(function (h) { return ocup.indexOf(h) < 0; });
  }

  function huecoLibre(state, hora) {
    var cfg = SECTORES[state.sector];
    var fr = state.memoria.franja || "cualquiera";
    var ocup = (cfg.ocupado[fr] || []).concat(cfg.ocupado.cualquiera || []);
    if (ocup.indexOf(hora) >= 0) return false;
    var todos = [];
    Object.keys(cfg.huecos).forEach(function (k) { todos = todos.concat(cfg.huecos[k]); });
    todos = todos.concat(Object.keys(cfg.ocupado).reduce(function (a, k) { return a.concat(cfg.ocupado[k]); }, []));
    return listaHuecos(state).indexOf(hora) >= 0 || todos.indexOf(hora) >= 0 && ocup.indexOf(hora) < 0;
  }

  function fechaDe(t, state) {
    var ahora = state.ahora;
    if (/\bpasado manana\b/.test(t)) return sumarDias(ahora, 2);
    if (/\bmanana\b/.test(t) && !/por la manana|de la manana/.test(t)) return sumarDias(ahora, 1);
    if (/\bhoy\b/.test(t)) return new Date(ahora.getTime());
    for (var i = 0; i < DIAS.length; i++) {
      if (t.indexOf(DIAS[i]) >= 0) return proximoDia(ahora, i);
    }
    return null;
  }

  function sumarDias(base, n) {
    var d = new Date(base.getTime());
    d.setDate(d.getDate() + n);
    d.setHours(12, 0, 0, 0);
    return d;
  }

  function proximoDia(ahora, objetivo) {
    var d = new Date(ahora.getTime());
    var diff = (objetivo - d.getDay() + 7) % 7;
    var tarde = d.getHours() >= 20;
    if (diff === 0 && tarde) diff = 7;
    d.setDate(d.getDate() + diff);
    d.setHours(12, 0, 0, 0);
    return d;
  }

  function etiquetaDia(d, state) {
    if (!d) return "";
    var hoy = new Date(state.ahora.getTime());
    hoy.setHours(12, 0, 0, 0);
    var cmp = new Date(d.getTime());
    cmp.setHours(12, 0, 0, 0);
    var delta = Math.round((cmp - hoy) / 86400000);
    var nombre = DIAS_LARGO[d.getDay()] + " " + d.getDate();
    if (delta === 1) return "mañana";
    if (delta === 0) return "hoy";
    if (delta === 7) return "el " + DIAS_LARGO[d.getDay()] + " que viene, " + d.getDate();
    return nombre;
  }

  function personasDe(t) {
    var m = t.match(/\b(?:para|somos|pa)\s+(\d{1,2})\b/) || t.match(/\b(\d{1,2})\s+personas?\b/) || t.match(/\bmesa\s+(\d{1,2})\b/);
    if (m) return Number(m[1]);
    if (/\bpara dos\b|\bpa dos\b|\b2 people\b/.test(t)) return 2;
    if (/\bpara cuatro\b/.test(t)) return 4;
    return null;
  }

  function nombreDe(t, original) {
    var m = original.match(/(?:me llamo|soy|a nombre de)\s+([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,})/);
    if (m) return capital(m[1]);
    if (/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,16}$/.test(original.trim()) && !/^(si|no|ok|hola|vale)$/i.test(original.trim())) {
      return capital(original.trim());
    }
    return null;
  }

  function capital(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function tono(state, neutro, canario) {
    return state.modo === "canario" ? canario : neutro;
  }

  function aplicarModo(state, t) {
    if (state.modoManual === "neutro") return;
    if (state.modoManual === "canario") { state.modo = "canario"; return; }
    var idioma = idiomaDe(t);
    if (idioma !== "es") {
      state.neutros += 1;
      if (state.neutros >= 2) state.modo = "neutro";
      return;
    }
    if (detectarCanario(t).activo) {
      state.modo = "canario";
      state.neutros = 0;
    } else {
      state.neutros += 1;
    }
  }

  function botones(lista) {
    return lista;
  }

  function responder(state, bruto) {
    var original = String(bruto || "").trim();
    var t = typos(fold(original));
    aplicarModo(state, original);
    var cfg = SECTORES[state.sector];
    var idioma = idiomaDe(t);
    if (idioma === "en") {
      return salida(state, "Hi. I’m the assistant at " + state.negocio + ". I can book a table or an appointment. What day works for you?", ["Book", "Opening hours"]);
    }
    if (idioma === "de") {
      return salida(state, "Guten Abend. Ich bin der Assistent von " + state.negocio + ". Für welchen Tag soll ich reservieren?", ["Reservieren", "Öffnungszeiten"]);
    }
    if (idioma === "fr") {
      return salida(state, "Bonjour. Je suis l’assistant de " + state.negocio + ". Pour quel jour je note la réservation ?", ["Réserver"]);
    }

    var nombre = nombreDe(t, original);
    if (nombre) state.memoria.nombre = nombre;
    var personas = personasDe(t);
    if (personas) state.memoria.personas = personas;
    var hora = resolverHora(t, state);
    if (hora) state.memoria.hora = hora;
    var franja = franjaDe(t, state.memoria.hora);
    if (franja) state.memoria.franja = franja;
    var dia = fechaDe(t, state);
    if (dia) state.memoria.dia = dia;
    if (/corte|tinte|barba|valoracion|sesion|revision|fisio/.test(t)) {
      state.memoria.servicio = /tinte/.test(t) ? "tinte" : /fisio|valoracion/.test(t) ? "valoración" : /corte/.test(t) ? "corte" : "cita";
    }

    if (/^(si|vale|ok|confirmo|confirmar)$/.test(t) && state.espera === "confirmar") return confirmar(state);
    if (/^(no|nop)$/.test(t) && state.espera === "cancelar") {
      state.espera = null;
      return salida(state, tono(state, "De acuerdo, la dejo como está.", "Vale, la dejamos como está."), ["Cambiar", "Hablar con una persona"]);
    }
    if (/^(si|vale|ok)$/.test(t) && state.espera === "cancelar") return cancelar(state);

    if (/hablar con una persona|una persona|el dueno|llamenme|me pueden llamar|me podeis llamar|quiero que me llamen/.test(t)) {
      return salida(state, "Claro. Te paso con el negocio por WhatsApp.", ["Hablar con una persona"]);
    }
    if (/cancelar|anular/.test(t)) return pedirCancelar(state);
    if (/cambiar la hora|cambiar mi|mover la cita|cambiar la cita|quiero cambiar/.test(t)) {
      state.espera = "hora";
      state.phase = "collect";
      return salida(state, tono(state, "Sin problema. ¿Qué hora te viene mejor?", "Sin problema. ¿Qué hora les viene mejor?"), listaHuecos(state).slice(0, 3));
    }

    if (/donde estan|donde queda|donde estais|direccion|cómo llegar|como llegar/.test(t)) {
      return salida(state, "Estamos en el local. En la demo no hay una calle publicada: el negocio real pone la suya. ¿Quieres que te reserve?", ["Reservar", "Horario"]);
    }
    if (/horario|a que hora abr|abris|abren|trabajai|trabajais/.test(t) || (/domingo|sabado|lunes/.test(t) && /abren|abris|trabajai|cerr/.test(t))) {
      var extra = "";
      if (/domingo/.test(t) && cfg.cerrado[0]) extra = " Los domingos cerramos.";
      if (/lunes/.test(t) && cfg.cerrado[1]) extra = " Los lunes no abrimos.";
      if (/sabado/.test(t) && cfg.cerrado[6]) extra = " Los sábados cerramos.";
      return salida(state, "El horario es " + cfg.horario + extra + " Fuera de ese horario te sigo contestando.", ["Reservar", "Otra pregunta"]);
    }

    for (var i = 0; i < cfg.faqs.length; i++) {
      if (cfg.faqs[i].re.test(t) || cfg.faqs[i].re.test(original)) {
        if (!/reserv|cita|mesa|apunt|quiero/.test(t)) {
          return salida(state, cfg.faqs[i].texto, ["Reservar", "Otra pregunta"]);
        }
      }
    }
    if (/precio|cuanto vale|cuánto|cuanto cuesta/.test(t) && !/reserv|cita|mesa/.test(t)) {
      return salida(state, cfg.precios, ["Reservar", "Otra pregunta"]);
    }

    var quiere = /quiero cita|quiero una cita|reservar|reserva|apuntame|apúntame|quiero reservar|mesa para|cita para|kiero/.test(t) || personas || hora || dia;
    if (/guagua/.test(t) && /donde|para la/.test(t)) {
      return salida(state, "La guagua para cerca del local. Si el negocio tiene la parada apuntada, el asistente te la dice. ¿Quieres reservar?", ["Reservar"]);
    }

    if (quiere || state.phase === "collect" || state.phase === "confirm") {
      state.phase = "collect";
      return avanzar(state, t);
    }

    if (/hola|buenas|hey/.test(t) && t.split(" ").length < 5) {
      state.noEntendi = 0;
      return salida(state, tono(state,
        "Hola. Soy el asistente de " + state.negocio + ". ¿Quieres reservar o saber el horario?",
        "Hola, mi niño. Soy el asistente de " + state.negocio + ". ¿Les reservo o les digo el horario?"),
        ["Reservar", "Horario", "Precios"]);
    }

    state.noEntendi += 1;
    var frase = NO_ENTENDI[(state.noEntendi - 1) % NO_ENTENDI.length];
    if (state.noEntendi >= 3) frase = "Si prefieres, te paso con una persona.";
    if (state.modo === "canario" && state.noEntendi === 1) frase = "Ños, no te pillé bien. ¿Me lo dices de otra forma? Por ejemplo: «" + cfg.ejemplo + "».";
    return salida(state, frase, ["Reservar", "Horario", "Hablar con una persona"]);
  }

  function avanzar(state, t) {
    var m = state.memoria;
    var cfg = SECTORES[state.sector];
    if (m.dia && cfg.cerrado[m.dia.getDay()]) {
      var sig = sumarDias(m.dia, 1);
      while (cfg.cerrado[sig.getDay()]) sig = sumarDias(sig, 1);
      m.dia = sig;
      return salida(state, tono(state,
        "Ese día no abrimos. ¿Te vale " + etiquetaDia(sig, state) + "?",
        "Ese día no abrimos. ¿Les vale " + etiquetaDia(sig, state) + "?"), [etiquetaDia(sig, state)]);
    }
    if (state.sector === "restaurante" && !m.franja && !(m.hora && franjaDe("", m.hora))) {
      state.espera = "franja";
      return salida(state, tono(state, "¿Vienes a comer o a cenar?", "¿Vienen a comer o a cenar?"), ["Comer", "Cenar"]);
    }
    if (state.sector === "restaurante" && !m.personas) {
      state.espera = "personas";
      return salida(state, oido(state) + tono(state, "¿Mesa para cuántos?", "¿Mesa para cuántos?"), ["2", "4", "6"]);
    }
    if (!m.dia) {
      state.espera = "dia";
      return salida(state, oido(state) + tono(state, "¿Qué día te viene bien?", "¿Qué día les viene bien?"), ["Mañana", "Viernes"]);
    }
    if (!m.hora) {
      state.espera = "hora";
      var libres = listaHuecos(state);
      return salida(state, oido(state) + tono(state, "¿A qué hora? Tengo " + libres.join(", ") + ".", "¿A qué hora? Tengo " + libres.join(", ") + "."), libres.slice(0, 3));
    }
    if (!huecoLibre(state, m.hora)) {
      var alt = listaHuecos(state).slice(0, 2);
      m.hora = null;
      state.espera = "hora";
      return salida(state, tono(state,
        "A esa hora no hay hueco. Te puedo dejar " + alt.join(" o ") + ".",
        "Esa hora está cogida, mi niño. Te puedo dejar " + alt.join(" o ") + "."), alt);
    }
    if (!m.nombre) {
      state.espera = "nombre";
      return salida(state, tono(state, "¿A qué nombre lo dejo?", "¿A nombre de quién lo dejo?"), ["Prefiero no darlo ahora"]);
    }
    state.espera = "confirmar";
    state.phase = "confirm";
    var resumen = tono(state,
      "Te lo resumo: " + resumenDatos(state) + ". ¿Lo confirmo?",
      "Te lo resumo: " + resumenDatos(state) + ". ¿Lo confirmo?");
    return salida(state, resumen, ["Sí, confirmar", "Cambiar"]);
  }

  function oido(state) {
    var trozos = [];
    if (state.memoria.franja === "cena") trozos.push("cena");
    if (state.memoria.personas) trozos.push("para " + state.memoria.personas);
    if (state.memoria.dia) trozos.push(etiquetaDia(state.memoria.dia, state));
    if (!trozos.length) return "";
    return (state.modo === "canario" ? "Perfecto, " : "Perfecto, ") + trozos.join(" ") + ". ";
  }

  function resumenDatos(state) {
    var m = state.memoria;
    var partes = [];
    if (m.servicio) partes.push(m.servicio);
    if (m.personas) partes.push(m.personas + " personas");
    if (m.dia) partes.push(etiquetaDia(m.dia, state));
    if (m.hora) partes.push("a las " + m.hora);
    if (m.nombre) partes.push("a nombre de " + m.nombre);
    return partes.join(", ");
  }

  function confirmar(state) {
    if (!state.memoria.nombre) state.memoria.nombre = "—";
    state.reserva = {
      dia: etiquetaDia(state.memoria.dia, state),
      hora: state.memoria.hora,
      personas: state.memoria.personas,
      nombre: state.memoria.nombre,
      servicio: state.memoria.servicio || SECTORES[state.sector].nombre,
      numero: "DEM-4821"
    };
    state.phase = "done";
    state.espera = null;
    var r = state.reserva;
    return {
      texto: "",
      tarjeta: r,
      recordatorio: "Recordatorio (ejemplo): " + r.dia + " a las " + r.hora + " tienes " + r.servicio + ". Responde 1 para confirmar.",
      avisoDemo: "Demo: no se ha guardado nada.",
      botones: ["Añadir al calendario", "Cambiar", "Cancelar", "Ver lo que recibiría el negocio"],
      modo: state.modo
    };
  }

  function pedirCancelar(state) {
    if (!state.reserva) {
      return salida(state, "En esta demo no tengo reservas anteriores guardadas. ¿Quieres hacer una nueva?", ["Reservar", "Hablar con una persona"]);
    }
    state.espera = "cancelar";
    var r = state.reserva;
    return salida(state, "¿Cancelo tu reserva de " + r.dia + " a las " + r.hora + "?", ["Sí, cancelar", "No, mantener"]);
  }

  function cancelar(state) {
    state.reserva = null;
    state.espera = null;
    state.phase = "welcome";
    state.memoria = {};
    return salida(state, "Listo, la reserva queda cancelada en esta demo. El hueco vuelve a estar libre.", ["Reservar"]);
  }

  function salida(state, texto, botonesLista) {
    return { texto: texto, botones: botonesLista || [], modo: state.modo, tarjeta: null };
  }

  raiz.Motor = { crear: crear, responder: responder, SECTORES: SECTORES, fold: fold };
})(typeof window !== "undefined" ? window : globalThis);
