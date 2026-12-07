(function () {
  "use strict";

  var cara = new Image();
  var caraLista = false;
  cara.onload = function () { caraLista = true; if (visible) dibujarBots(); };
  cara.src = "img/barbabot-cabeza.webp";

  var lienzo = document.getElementById("oficina-canvas");
  if (!lienzo || !lienzo.getContext) return;
  var ctx = lienzo.getContext("2d");
  var reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var noche = true;
  var pausa = false;
  var visible = false;
  var raf = 0;
  var ultimo = 0;
  var segundos = 0;
  var acum = 0;
  var citas = 0;
  var sala = "mesas";
  var fondo = document.createElement("canvas");
  var ftx = fondo.getContext("2d");
  var escala = 1;
  var origen = { x: 0, y: 0 };
  var dpr = 1;

  var visto = {};
  var SUELO = [];
  function meter(x0, y0, x1, y1) {
    var x, y, k;
    for (x = x0; x <= x1; x++) {
      for (y = y0; y <= y1; y++) {
        k = x + "," + y;
        if (!visto[k]) {
          visto[k] = 1;
          SUELO.push([x, y]);
        }
      }
    }
  }
  meter(1, 1, 12, 6);
  meter(0, 5, 4, 11);
  meter(8, 6, 13, 11);

  function hay(x, y) { return !!visto[x + "," + y]; }

  var LUGARES = {
    m0: { x: 4.2, y: 3.2, sala: "mesas" },
    m1: { x: 6.2, y: 3.2, sala: "mesas" },
    m2: { x: 8.2, y: 3.2, sala: "mesas" },
    m3: { x: 4.2, y: 5.2, sala: "mesas" },
    m4: { x: 6.2, y: 5.2, sala: "mesas" },
    m5: { x: 8.2, y: 5.2, sala: "mesas" },
    consulta: { x: 1.6, y: 1.8, sala: "consulta" },
    pantalla: { x: 11.1, y: 2.4, sala: "mesas" },
    barra: { x: 10.6, y: 9.2, sala: "barra" },
    salon: { x: 2.2, y: 8.6, sala: "salon" },
    salon2: { x: 3.4, y: 9.6, sala: "salon" }
  };

  function ficha(nombre, puesto, texto, respuesta, respuestaCn) {
    return { nombre: nombre, puesto: puesto, texto: texto, respuesta: respuesta, respuestaCn: respuestaCn };
  }
  var FICHAS = {
    nira: ficha("Nira", "Citas", "Apunta día, hora y nombre cuando el negocio ya cerró. En una clínica no dice qué le pasa a nadie.", "Dime el día y el nombre y te dejo la cita. Esto es una prueba.", "Díganme el día y el nombre y les dejo el hueco, mi niño. Esto es una prueba."),
    lola: ficha("Lola", "Reservas", "Mesa, plaza o llave. Confirma solo lo que el negocio tiene apuntado.", "¿Para cuántos y a qué hora? Te la dejo pedida. Esto es una prueba.", "¿Para cuántos y a qué hora? Se la anoto ahorita. Esto es una prueba."),
    telmo: ficha("Telmo", "WhatsApp", "Contesta en el idioma del mensaje y deja el recado en el chat. No inventa un precio.", "Te contesto por aquí. Dime qué necesitas y lo dejo pedido. Esto es una prueba.", "Les contesto por aquí. Díganme qué necesitan y lo dejo pedido. Esto es una prueba."),
    vera: ficha("Vera", "Idiomas", "Pasa el mensaje al idioma del negocio. Si le escriben en canario, sigue en canario.", "Te lo digo en tu idioma. Si me escribes en canario, te sigo. Esto es una prueba.", "Se lo digo en su idioma. Si me escriben en canario, les sigo. Esto es una prueba."),
    tadeo: ficha("Tadeo", "Recordatorios", "Avisa de la cita con los datos de esta escena. El número de avisos es simulado.", "Te aviso antes de la cita. Dime el día y te lo dejo en cola. Esto es una prueba.", "Les aviso antes de la cita. Díganme el día y se lo dejo en la cola. Esto es una prueba.")
  };

  function bot(id, nombre, color, casa, espera) {
    var p = LUGARES[casa];
    return {
      id: id, nombre: nombre, color: color, casa: casa,
      x: p.x, y: p.y, desde: { x: p.x, y: p.y }, hacia: casa,
      t: 1, duracion: 1, espera: espera || 0, trabajado: 0,
      estado: espera ? "Esperando" : "Trabajando",
      texto: "", citaHecha: false, hechas: 0, sx: 0, sy: 0, burbuja: 0
    };
  }

  var BOTS = [
    bot("nira", "Nira", "#3DDC97", "m0", 0),
    bot("lola", "Lola", "#7EC8FF", "m2", 0),
    bot("telmo", "Telmo", "#E45CDB", "barra", 0),
    bot("vera", "Vera", "#1d4ed8", "pantalla", 0),
    bot("tadeo", "Tadeo", "#F09A3E", "m5", 0)
  ];

  var TAREAS = {
    nira: [
      ["Simulación · Cita de pelu en La Laguna, mañana 10:30", true, "m0", "", "Simulación · Pelu en La Laguna, mañana 10:30"],
      ["Simulación · Revisión en La Laguna, Laura, 10:00", true, "consulta", "", "Simulación · Hueco en La Laguna, mañana 10:00"]
    ],
    lola: [
      ["Simulación · Mesa para 4 en el guachinche, 21:00", true, "salon", "", "Simulación · Mesa pa 4 en el guachinche, 21:00"],
      ["Simulación · Terraza en Las Teresitas, 4 personas", true, "m2", "", "Simulación · Terraza en Las Teresitas, ustedes son 4"]
    ],
    telmo: [
      ["Simulación · Turista alemán: el horario", true, "barra", "", "Simulación · Un alemán pregunta el horario"],
      ["Simulación · Rent a car, aeropuerto del Sur, 9:00", true, "m1", "", "Simulación · Coche en el Sur, mañana a las 9"]
    ],
    vera: [
      ["Simulación · Alemán: el horario del guachinche", false, "pantalla", "", "Simulación · Se lo digo en alemán"],
      ["Simulación · Inglés: table at Las Teresitas", false, "m4", "", "Simulación · Y si escriben en canario, les sigo"]
    ],
    tadeo: [
      ["Simulación · Aviso: apartamento en Costa Adeje", true, "m5", "", "Simulación · Les aviso del apartamento en Adeje"],
      ["Simulación · Cola del siguiente aviso", false, "pantalla", "Esperando", "Simulación · Esperando el siguiente aviso"]
    ]
  };

  BOTS.forEach(function (b) {
    var primera = TAREAS[b.id][0];
    b.texto = primera[0];
    b.textoCn = primera[4] || primera[0];
    b.indice = 0;
    b.citaHecha = false;
    b.puesto = FICHAS[b.id].puesto;
  });

  function iso(x, y, z) {
    return { x: (x - y) * 28, y: (x + y) * 14 - (z || 0) };
  }
  function pt(x, y, z) {
    var p = iso(x, y, z || 0);
    return { x: origen.x + p.x * escala, y: origen.y + p.y * escala };
  }
  function poligono(g, puntos) {
    g.beginPath();
    g.moveTo(puntos[0].x, puntos[0].y);
    for (var i = 1; i < puntos.length; i++) g.lineTo(puntos[i].x, puntos[i].y);
    g.closePath();
  }

  function medir() {
    var caja = lienzo.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(320, caja.width);
    var h = Math.max(280, caja.height);
    lienzo.width = Math.round(w * dpr);
    lienzo.height = Math.round(h * dpr);
    fondo.width = lienzo.width;
    fondo.height = lienzo.height;
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    SUELO.forEach(function (t) {
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (c) {
        var p = iso(t[0] + c[0], t[1] + c[1], 0);
        var top = iso(t[0] + c[0], t[1] + c[1], 42);
        minX = Math.min(minX, p.x, top.x);
        maxX = Math.max(maxX, p.x, top.x);
        minY = Math.min(minY, p.y, top.y);
        maxY = Math.max(maxY, p.y, top.y);
      });
    });
    var margen = 28;
    escala = Math.min((w - margen * 2) / (maxX - minX), (h - margen * 2) / (maxY - minY));
    origen.x = w / 2 - ((minX + maxX) / 2) * escala;
    origen.y = h / 2 - ((minY + maxY) / 2) * escala + 8;
    pintarFondo();
  }

  function paleta() {
    if (noche) {
      return { vacio: "#07080c", a: "#8C7365", b: "#7A6355", pared: "#1A1B26", pared2: "#14151f", tiraA: "#E2B15A", tiraB: "#3D7DDB" };
    }
    return { vacio: "#d5e0e4", a: "#d2b48c", b: "#c4a574", pared: "#e7eef3", pared2: "#d5dee6", tiraA: "#c9842a", tiraB: "#2f6fed" };
  }

  function pintarFondo() {
    var g = ftx;
    var P = paleta();
    var w = fondo.width;
    var h = fondo.height;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    g.fillStyle = P.vacio;
    g.fillRect(0, 0, w / dpr, h / dpr);
    var piezas = [];
    SUELO.forEach(function (t) {
      piezas.push({ z: t[0] + t[1], tipo: "suelo", t: t });
      if (!hay(t[0], t[1] - 1)) piezas.push({ z: t[0] + t[1] - 0.2, tipo: "norte", t: t });
      if (!hay(t[0] - 1, t[1])) piezas.push({ z: t[0] + t[1] - 0.1, tipo: "oeste", t: t });
    });
    muebles().forEach(function (m) { piezas.push(m); });
    piezas.sort(function (a, b) { return a.z - b.z; });
    piezas.forEach(function (pza) {
      if (pza.tipo === "suelo") losa(g, pza.t, P);
      else if (pza.tipo === "norte" || pza.tipo === "oeste") muro(g, pza.t, pza.tipo, P);
      else if (pza.dibuja) pza.dibuja(g, P);
    });
    pantalla(g);
  }

  function losa(g, t, P) {
    var x = t[0], y = t[1];
    poligono(g, [pt(x, y, 0), pt(x + 1, y, 0), pt(x + 1, y + 1, 0), pt(x, y + 1, 0)]);
    g.fillStyle = (x + y) % 2 ? P.a : P.b;
    g.fill();
  }
  function muro(g, t, lado, P) {
    var x = t[0], y = t[1], H = 36;
    var cara, tira;
    if (lado === "norte") {
      cara = [pt(x, y, 0), pt(x + 1, y, 0), pt(x + 1, y, H), pt(x, y, H)];
      tira = [pt(x, y, H), pt(x + 1, y, H), pt(x + 1, y, H + 2.2), pt(x, y, H + 2.2)];
    } else {
      cara = [pt(x, y, 0), pt(x, y + 1, 0), pt(x, y + 1, H), pt(x, y, H)];
      tira = [pt(x, y, H), pt(x, y + 1, H), pt(x, y + 1, H + 2.2), pt(x, y, H + 2.2)];
    }
    poligono(g, cara);
    g.fillStyle = lado === "norte" ? P.pared : P.pared2;
    g.fill();
    poligono(g, tira);
    g.fillStyle = x < 6 ? P.tiraA : P.tiraB;
    g.fill();
  }

  function muebles() {
    return [
      { z: 2.2, dibuja: function (g) { estanteria(g, 1.3, 1.4); planta(g, 2.4, 2.2); } },
      { z: 8, dibuja: function (g) { mesaTrabajo(g, 4.15, 3.15); mesaTrabajo(g, 6.15, 3.15); mesaTrabajo(g, 8.15, 3.15); } },
      { z: 10, dibuja: function (g) { lampara(g, 5.2, 4.2); lampara(g, 7.2, 4.2); } },
      { z: 12, dibuja: function (g) { mesaTrabajo(g, 4.15, 5.05); mesaTrabajo(g, 6.15, 5.05); mesaTrabajo(g, 8.15, 5.05); } },
      { z: 16, dibuja: function (g) { mesaRedonda(g, 1.5, 8.2); mesaRedonda(g, 3.2, 9.3); } },
      { z: 18, dibuja: function (g) { barra(g, 10.2, 8.7); planta(g, 12.2, 8.1); } }
    ];
  }

  function mesaTrabajo(g, x, y) {
    poligono(g, [pt(x, y, 12), pt(x + 1.15, y, 12), pt(x + 1.15, y + 0.72, 12), pt(x, y + 0.72, 12)]);
    g.fillStyle = "#3a3d48";
    g.fill();
    var c = pt(x + 0.58, y + 0.28, 34);
    g.fillStyle = "rgba(180,210,255,.45)";
    g.beginPath();
    g.arc(c.x, c.y, 18, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = noche ? "#f4f8ff" : "#ffffff";
    round(g, c.x - 14, c.y - 16, 28, 20, 3);
    g.fill();
    g.fillStyle = "rgba(80,140,255,.55)";
    g.fillRect(c.x - 10, c.y - 10, 20, 4);
    g.fillStyle = "#1c1e27";
    g.fillRect(c.x - 8, c.y + 6, 16, 3);
  }
  function lampara(g, x, y) {
    var c = pt(x, y, 10);
    var grd = g.createRadialGradient(c.x, c.y, 1, c.x, c.y, 14);
    grd.addColorStop(0, "#ffe1a8");
    grd.addColorStop(1, "rgba(226,177,90,0)");
    g.fillStyle = grd;
    g.beginPath();
    g.arc(c.x, c.y, 16, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#f0c27a";
    g.beginPath();
    g.arc(c.x, c.y, 5, 0, Math.PI * 2);
    g.fill();
  }
  function estanteria(g, x, y) {
    poligono(g, [pt(x, y, 0), pt(x + 0.8, y, 0), pt(x + 0.8, y, 40), pt(x, y, 40)]);
    g.fillStyle = "#2a241c";
    g.fill();
    var colores = ["#c2410c", "#0c5f5b", "#e2b15a", "#3d7ddb", "#f05d5d"];
    for (var i = 0; i < 5; i++) {
      var a = pt(x + 0.1, y, 8 + i * 6);
      g.fillStyle = colores[i];
      g.fillRect(a.x, a.y, 10, 4);
    }
  }
  function planta(g, x, y) {
    var c = pt(x, y, 8);
    g.fillStyle = "#6b4a32";
    g.fillRect(c.x - 3, c.y, 6, 6);
    g.fillStyle = "#2f8f62";
    g.beginPath();
    g.arc(c.x, c.y - 2, 7, 0, Math.PI * 2);
    g.fill();
  }
  function mesaRedonda(g, x, y) {
    var c = pt(x, y, 8);
    g.fillStyle = "#a56b3c";
    g.beginPath();
    g.ellipse(c.x, c.y, 16, 8, 0, 0, Math.PI * 2);
    g.fill();
    lampara(g, x, y);
  }
  function barra(g, x, y) {
    poligono(g, [pt(x, y, 11), pt(x + 2.1, y, 11), pt(x + 2.1, y + 0.7, 11), pt(x, y + 0.7, 11)]);
    g.fillStyle = "#8b5a32";
    g.fill();
    var a = pt(x, y, 16);
    var b = pt(x + 2.1, y, 16);
    g.strokeStyle = "#ff4d4d";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.stroke();
    var s = pt(x + 1.6, y + 1.1, 0);
    g.fillStyle = "#5c4030";
    g.fillRect(s.x, s.y - 14, 6, 14);
  }
  function pantalla(g) {
    var o = pt(6.1, 1.05, 22);
    round(g, o.x, o.y - 36, 96, 58, 4);
    g.fillStyle = "#10131c";
    g.fill();
    g.strokeStyle = "#7ec8ff";
    g.lineWidth = 1.5;
    g.beginPath();
    var i;
    for (i = 0; i < 8; i++) {
      var px = o.x + 8 + i * 8;
      var py = o.y - 6 + Math.sin(i + citas) * 8;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    g.fillStyle = "#9fd0ff";
    g.font = "700 11px ui-sans-serif, system-ui, sans-serif";
    g.fillText("Citas hoy", o.x + 8, o.y - 14);
    g.fillStyle = "#d7e7ff";
    g.font = "700 16px ui-sans-serif, system-ui, sans-serif";
    g.fillText(String(citas), o.x + 8, o.y + 6);
  }
  function round(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function siguienteTarea(b) {
    var lista = TAREAS[b.id];
    b.indice = (b.indice + 1) % lista.length;
    var tarea = lista[b.indice];
    b.texto = tarea[0];
    b.textoCn = tarea[4] || tarea[0];
    b.estado = tarea[3] || "Trabajando";
    b.hacia = tarea[2];
    b.desde = { x: b.x, y: b.y };
    b.t = 0;
    var dest = LUGARES[b.hacia];
    b.duracion = Math.max(1.1, Math.hypot(dest.x - b.x, dest.y - b.y) * 0.55);
    b.trabajado = 0;
    b.burbuja = 0;
    b.citaHecha = false;
    if (tarea[1]) {
      /* la cita se cuenta al llegar */
    }
    sala = LUGARES[b.hacia].sala;
    anotar(b);
  }

  function avanzar(dt) {
    BOTS.forEach(function (b) {
      if (b.espera > 0) {
        b.espera -= dt;
        b.burbuja = Math.min(1, b.burbuja + dt * 4);
        return;
      }
      if (b.t < 1) {
        b.t = Math.min(1, b.t + dt / b.duracion);
        var dest = LUGARES[b.hacia];
        var u = b.t * b.t * (3 - 2 * b.t);
        var mx = (b.desde.x + dest.x) / 2 + (dest.y - b.desde.y) * 0.15;
        var my = (b.desde.y + dest.y) / 2 + (b.desde.x - dest.x) * 0.15;
        var k = 1 - u;
        b.x = k * k * b.desde.x + 2 * k * u * mx + u * u * dest.x;
        b.y = k * k * b.desde.y + 2 * k * u * my + u * u * dest.y;
        b.estado = "Trabajando";
      } else {
        b.trabajado += dt;
        b.burbuja = Math.min(1, b.burbuja + dt * 4);
        var tarea = TAREAS[b.id][b.indice];
        if (tarea[1] && !b.citaHecha) {
          b.citaHecha = true;
          b.hechas += 1;
          citas += 1;
          pintarCifras();
        }
        if (b.trabajado > 4.2) siguienteTarea(b);
      }
    });
  }

  function dibujarBots() {
    var g = ctx;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, lienzo.width, lienzo.height);
    g.drawImage(fondo, 0, 0, lienzo.width / dpr, lienzo.height / dpr);
    var orden = BOTS.slice().sort(function (a, b) { return a.x + a.y - (b.x + b.y); });
    orden.forEach(function (b) {
      var suelo = pt(b.x, b.y, 0);
      var cabeza = pt(b.x, b.y, 16 + Math.sin(segundos * 2 + b.x) * (reducir || pausa ? 0 : 1.2));
      b.sx = cabeza.x;
      b.sy = cabeza.y;
      g.fillStyle = "rgba(0,0,0,.28)";
      g.beginPath();
      g.ellipse(suelo.x, suelo.y, 11, 5, 0, 0, Math.PI * 2);
      g.fill();
      var dw = 34;
      var dh = 36;
      var ix = cabeza.x - dw / 2;
      var iy = cabeza.y - dh / 2 - 4;
      if (caraLista) {
        g.drawImage(cara, ix, iy, dw, dh);
        if (!reducir && !pausa && (segundos % 4.8) > 4.58) {
          g.fillStyle = "#f7fbff";
          var ey = iy + dh * 0.4;
          g.fillRect(ix + dw * 0.28, ey, dw * 0.16, 2.4);
          g.fillRect(ix + dw * 0.52, ey, dw * 0.16, 2.4);
        }
      } else {
        g.fillStyle = b.color;
        g.beginPath();
        g.arc(cabeza.x, cabeza.y, 12, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = b.color;
      g.beginPath();
      g.arc(cabeza.x + 14, cabeza.y + 8, 4.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#14151c";
      round(g, cabeza.x - 28, cabeza.y - 28, 56, 14, 7);
      g.fill();
      g.fillStyle = "#fff";
      g.font = "700 9px ui-sans-serif, system-ui, sans-serif";
      g.textAlign = "center";
      g.fillText(b.nombre, cabeza.x, cabeza.y - 16);
      g.textAlign = "left";
    });
    var conBoca = orden.filter(function (b) { return b.burbuja > 0.05 && b.estado !== "Descansando"; });
    conBoca.sort(function (a, b) { return a.sy - b.sy; });
    var elegidos = [];
    conBoca.forEach(function (b) {
      var choca = elegidos.some(function (o) { return Math.hypot(o.sx - b.sx, o.sy - b.sy) < 120; });
      if (!choca && elegidos.length < 3) elegidos.push(b);
    });
    elegidos.forEach(function (b) { bocadillo(g, b); });
  }

  function bocadillo(g, b) {
    var escalaB = 0.86 + b.burbuja * 0.14;
    g.save();
    g.globalAlpha = Math.min(1, b.burbuja);
    g.translate(b.sx, b.sy - 48);
    g.scale(escalaB, escalaB);
    g.translate(-b.sx, -(b.sy - 48));
    var w = 196;
    var x = Math.max(8, Math.min(b.sx - w / 2, lienzo.width / dpr - w - 8));
    var y = b.sy - 92;
    g.fillStyle = "rgba(20,16,12,.12)";
    round(g, x + 2, y + 3, w, 52, 8);
    g.fill();
    g.fillStyle = "#fff";
    round(g, x, y, w, 48, 8);
    g.fill();
    g.beginPath();
    g.moveTo(b.sx - 6, y + 48);
    g.lineTo(b.sx + 6, y + 48);
    g.lineTo(b.sx, b.sy - 18);
    g.closePath();
    g.fill();
    g.fillStyle = b.color;
    g.beginPath();
    g.arc(x + 12, y + 14, 4, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#14120f";
    g.font = "700 11px ui-sans-serif, system-ui, sans-serif";
    g.fillText(b.nombre, x + 22, y + 18);
    g.fillStyle = "#e6e7ee";
    round(g, x + w - 78, y + 6, 70, 16, 8);
    g.fill();
    g.fillStyle = "#3a3d4a";
    g.font = "700 9px ui-sans-serif, system-ui, sans-serif";
    g.fillText(b.estado, x + w - 70, y + 17);
    g.fillStyle = "#1c140f";
    g.font = "12px ui-sans-serif, system-ui, sans-serif";
    cortar(g, textoVisible(b), x + 10, y + 36, w - 20);
    g.restore();
  }
  function cortar(g, texto, x, y, ancho) {
    var palabras = String(texto).split(" ");
    var linea = "";
    var usado = 0;
    palabras.forEach(function (pal) {
      var prueba = linea ? linea + " " + pal : pal;
      if (g.measureText(prueba).width > ancho && linea) {
        if (usado < 2) g.fillText(linea, x, y);
        y += 13;
        usado += 1;
        linea = pal;
      } else linea = prueba;
    });
    if (linea && usado < 2) g.fillText(linea, x, y);
  }

  function anotar(b) {
    var ol = document.getElementById("oficina-log");
    if (!ol) return;
    var li = document.createElement("li");
    li.textContent = Math.floor(segundos) + "s " + b.nombre + ": " + textoVisible(b);
    ol.insertBefore(li, ol.firstChild);
    while (ol.children.length > 6) ol.removeChild(ol.lastChild);
    var vivo = document.getElementById("oficina-vivo");
    if (vivo) vivo.textContent = b.nombre + ": " + textoVisible(b);
    if (sonido) pitido();
    var salas = document.getElementById("oficina-salas");
    if (salas) {
      Array.prototype.forEach.call(salas.children, function (n) {
        n.classList.toggle("es-sala", n.getAttribute("data-sala") === sala);
      });
    }
    pintarLista();
  }

  function contar() {
    var a = 0, d = 0, e = 0;
    BOTS.forEach(function (b) {
      if (b.estado === "Descansando") d += 1;
      else if (b.estado === "Esperando") e += 1;
      else a += 1;
    });
    poner("oficina-activos", a + " activos");
    poner("oficina-descanso", d + " descansando");
    poner("oficina-espera", e + " esperando");
    poner("oficina-errores", "0 errores");
  }
  function poner(id, texto) {
    var n = document.getElementById(id);
    if (n && n.textContent !== texto) n.textContent = texto;
  }
  function pintarLista() {
    var ul = document.getElementById("oficina-bots");
    if (!ul) return;
    if (!ul.childElementCount) {
      BOTS.forEach(function (b) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-bot", b.id);
        btn.innerHTML = '<i class="sq"></i><b></b><span class="pill"></span><small></small>';
        btn.addEventListener("click", function () { abrir(b.id); });
        ul.appendChild(btn);
      });
    }
    Array.prototype.forEach.call(ul.children, function (btn) {
      var b = buscar(btn.getAttribute("data-bot"));
      btn.querySelector(".sq").style.background = b.color;
      btn.querySelector("b").textContent = b.nombre + " · " + (b.puesto || "");
      btn.querySelector(".pill").textContent = b.estado;
      btn.querySelector("small").textContent = textoVisible(b);
    });
    contar();
  }
  function pintarCifras() {
    var n = document.getElementById("oficina-citas");
    var barra = document.getElementById("oficina-barra");
    var lista = document.getElementById("oficina-desglose");
    if (n) n.textContent = String(citas);
    if (barra) barra.style.width = Math.min(100, citas * 8) + "%";
    if (lista) {
      lista.textContent = "";
      BOTS.forEach(function (b) {
        if (!b.hechas) return;
        var li = document.createElement("li");
        var s = document.createElement("span");
        s.textContent = b.nombre;
        var c = document.createElement("span");
        c.textContent = String(b.hechas);
        li.appendChild(s);
        li.appendChild(c);
        lista.appendChild(li);
      });
    }
    pintarFondo();
  }
  function textoVisible(b) {
    return (window.Canario && Canario.activo() && b.textoCn) ? b.textoCn : b.texto;
  }
  function buscar(id) {
    for (var i = 0; i < BOTS.length; i++) if (BOTS[i].id === id) return BOTS[i];
    return BOTS[0];
  }

  var botAbierto = null;
  function abrir(id) {
    var datos = FICHAS[id];
    var quien = buscar(id);
    botAbierto = quien;
    var dlg = document.getElementById("oficina-dialogo");
    document.getElementById("oficina-dialogo-titulo").textContent = datos.nombre + " · " + datos.puesto;
    document.getElementById("oficina-dialogo-texto").textContent = datos.texto;
    var ahora = document.getElementById("oficina-ahora");
    if (ahora) ahora.textContent = "Ahora: " + textoVisible(quien) + " · " + quien.estado;
    var avatar = document.getElementById("oficina-avatar");
    if (avatar) avatar.style.setProperty("--puesto", quien.color);
    var respuesta = document.getElementById("oficina-respuesta");
    if (respuesta) respuesta.textContent = "";
    dlg.hidden = false;
    var campo = document.getElementById("oficina-mensaje");
    if (campo) campo.focus();
    else document.getElementById("oficina-cerrar").focus();
  }
  function cerrar() {
    document.getElementById("oficina-dialogo").hidden = true;
  }
  document.getElementById("oficina-cerrar").addEventListener("click", cerrar);
  document.getElementById("oficina-dialogo").addEventListener("click", function (ev) {
    if (ev.target.id === "oficina-dialogo") cerrar();
  });
  document.addEventListener("keydown", function (ev) {
    var dlg = document.getElementById("oficina-dialogo");
    if (dlg.hidden) return;
    if (ev.key === "Escape") cerrar();
  });

  lienzo.addEventListener("click", function (ev) {
    var r = lienzo.getBoundingClientRect();
    var x = ev.clientX - r.left;
    var y = ev.clientY - r.top;
    var mejor = null;
    var dist = 28;
    BOTS.forEach(function (b) {
      var d = Math.hypot(b.sx - x, b.sy - y);
      if (d < dist) { dist = d; mejor = b; }
    });
    if (mejor) abrir(mejor.id);
  });

  function reloj() {
    var n = document.getElementById("oficina-reloj");
    if (!n) return;
    var s = Math.floor(segundos);
    var m = Math.floor(s / 60);
    var r = s % 60;
    n.textContent = m + ":" + (r < 10 ? "0" : "") + r;
  }

  function frame(ahora) {
    if (!visible || pausa || reducir) { raf = 0; return; }
    var dt = Math.min(0.05, (ahora - ultimo) / 1000 || 0);
    ultimo = ahora;
    acum += dt;
    if (acum >= 1) { segundos += Math.floor(acum); acum %= 1; reloj(); }
    avanzar(dt);
    dibujarBots();
    raf = requestAnimationFrame(frame);
  }
  function arrancar() {
    if (raf || pausa || reducir || !visible) return;
    ultimo = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function pararLoop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  var btnPausa = document.getElementById("oficina-pausa");
  function ponerPausa(valor) {
    pausa = valor;
    btnPausa.setAttribute("aria-pressed", pausa ? "true" : "false");
    btnPausa.textContent = pausa ? "Reanudar" : "Pausar";
    if (pausa || reducir) { pararLoop(); dibujarBots(); }
    else arrancar();
  }
  btnPausa.addEventListener("click", function () { ponerPausa(!pausa); });
  document.getElementById("oficina-dia").addEventListener("click", function () { ponerNoche(false); });
  document.getElementById("oficina-noche").addEventListener("click", function () { ponerNoche(true); });
  function ponerNoche(valor) {
    noche = valor;
    document.getElementById("oficina-dia").setAttribute("aria-pressed", noche ? "false" : "true");
    document.getElementById("oficina-noche").setAttribute("aria-pressed", noche ? "true" : "false");
    var turno = document.getElementById("oficina-turno");
    if (turno) turno.hidden = !noche;
    pintarFondo();
    dibujarBots();
  }
  function esNocheCanarias() {
    try {
      var h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Atlantic/Canary", hour: "numeric", hourCycle: "h23" }).format(new Date()));
      return h >= 20 || h < 8;
    } catch (e) {
      return true;
    }
  }

  var sonido = false;
  var audioCtx = null;
  function pitido() {
    if (!sonido || reducir) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = audioCtx || new Ctx();
      var o = audioCtx.createOscillator();
      var gan = audioCtx.createGain();
      o.frequency.value = 620;
      gan.gain.value = 0.03;
      o.connect(gan);
      gan.connect(audioCtx.destination);
      o.start();
      gan.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.07);
      o.stop(audioCtx.currentTime + 0.08);
    } catch (e) { /* el sonido es opcional */ }
  }
  var btnSonido = document.getElementById("oficina-sonido");
  if (btnSonido) {
    btnSonido.addEventListener("click", function () {
      sonido = !sonido;
      btnSonido.setAttribute("aria-pressed", sonido ? "true" : "false");
      btnSonido.textContent = sonido ? "Sonido sí" : "Sonido";
      if (sonido && audioCtx && audioCtx.resume) audioCtx.resume();
      if (sonido) pitido();
    });
  }
  var pruebaOficina = document.getElementById("oficina-prueba");
  if (pruebaOficina) {
    pruebaOficina.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var campo = document.getElementById("oficina-mensaje");
      var escrito = (campo.value || "").trim();
      if (!escrito || !botAbierto) return;
      campo.value = "";
      if (window.Canario && Canario.detectar(escrito)) Canario.activar();
      var datos = FICHAS[botAbierto.id];
      var enCanario = window.Canario && Canario.activo();
      var salida = document.getElementById("oficina-respuesta");
      if (!salida) return;
      if (/barraquito/i.test(escrito)) {
        salida.textContent = enCanario
          ? "Simulación. ¡Fuerte cosa! Un barraquito: leche condensada, licor, café y espumita. Es un guiño, no un pedido."
          : "Simulación. ¡Fuerte cosa! Un barraquito: leche condensada, licor, café y espuma. Es un guiño, no un pedido.";
        return;
      }
      salida.textContent = "Simulación. " + (enCanario ? datos.respuestaCn : datos.respuesta);
    });
  }
  window.addEventListener("canario", function () {
    if (botAbierto) {
      var ahora = document.getElementById("oficina-ahora");
      if (ahora) ahora.textContent = "Ahora: " + textoVisible(botAbierto) + " · " + botAbierto.estado;
    }
    pintarLista();
    dibujarBots();
  });

  var logInicial = document.getElementById("oficina-log");
  if (logInicial) {
    var linea0 = document.createElement("li");
    linea0.textContent = "0s Nira: Simulación · Cita de pelu en La Laguna, mañana 10:30";
    logInicial.appendChild(linea0);
  }
  var tituloLista = document.getElementById("oficina-lista-titulo");
  if (tituloLista) tituloLista.textContent = "Oficina · " + BOTS.length + " asistentes";
  ponerNoche(esNocheCanarias());

  if (reducir) {
    pausa = true;
    btnPausa.textContent = "Quieta";
    btnPausa.setAttribute("aria-pressed", "true");
  }

  var obs = new IntersectionObserver(function (entradas) {
    visible = entradas[0].isIntersecting;
    if (visible) {
      medir();
      pintarLista();
      reloj();
      dibujarBots();
      arrancar();
    } else pararLoop();
  }, { threshold: 0.15 });
  obs.observe(document.getElementById("oficina"));

  window.addEventListener("resize", function () {
    if (!visible) return;
    medir();
    dibujarBots();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pararLoop();
    else arrancar();
  });
})();
