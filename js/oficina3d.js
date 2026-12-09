/* Oficina BarbaBot en 3D · ESCENA DE EJEMPLO (sin clientes ni datos reales) · recorte-dic */
import * as THREE from "./vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./vendor/RoundedBoxGeometry.js";

const raiz = document.getElementById("ob");
const $ = (id) => document.getElementById(id);
const movil = () => raiz.clientWidth < 760;
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const Q = new URLSearchParams(location.search);

/* ---------- Datos de ejemplo ---------- */
const PLANTAS = [
  { n: 1, nombre: "Operaciones", tipo: "ops", bots: [
    { nombre: "Agenda del día", forma: "hex", estado: "trab", tarea: "Ordena las citas de hoy" },
    { nombre: "Avisos", forma: "cono", c1: "#9aa5b8", c2: "#e5e7eb", estado: "trab", tarea: "Revisa que nada se quede sin contestar" },
    { nombre: "Copias", forma: "arcoiris", estado: "trab", tarea: "Guarda una copia de la noche" },
    { nombre: "Horarios", forma: "cubo", c1: "#c084fc", c2: "#a78bfa", estado: "trab", tarea: "Comprueba los horarios del negocio" } ] },
  { n: 2, nombre: "Mensajes", tipo: "ventas", bots: [
    { nombre: "Bandeja de noche", forma: "nubebot", estado: "trab", tarea: "Lee lo que llega con el negocio cerrado" },
    { nombre: "Respuestas", forma: "capsula", c1: "#2dd4bf", c2: "#0d9488", estado: "trab", tarea: "Contesta solo con lo que tiene apuntado" },
    { nombre: "Recados", forma: "cubo", c1: "#a855f7", c2: "#7c3aed", estado: "desc", tarea: "Descansando hasta el próximo mensaje" } ] },
  { n: 3, nombre: "Idiomas", tipo: "estudio", bots: [
    { nombre: "Inglés y alemán", forma: "cubo", c1: "#a855f7", c2: "#2dd4bf", estado: "trab", tarea: "Contesta en el idioma de quien escribe" },
    { nombre: "Francés e italiano", forma: "esfera", c1: "#2dd4bf", c2: "#0ea5a4", estado: "trab", tarea: "Pasa la pregunta al idioma del negocio" },
    { nombre: "Nórdicos", forma: "cono", c1: "#5eead4", c2: "#14b8a6", estado: "trab", tarea: "Sueco y noruego, sin traductor aparte" },
    { nombre: "Canario", forma: "nubebot", estado: "desc", tarea: "Si le escriben en canario, sigue en canario" } ] },
  { n: 4, nombre: "Citas", tipo: "citas", bots: [
    { nombre: "Asistente de citas", forma: "esfera", c1: "#7c3aed", c2: "#60a5fa", estado: "trab", tarea: "Pide día, hora y nombre" },
    { nombre: "Recordatorios", forma: "estrella", c1: "#f472d0", c2: "#db2777", estado: "esp", tarea: "Recordatorio listo, espera tu OK" },
    { nombre: "Huecos libres", forma: "cubo", c1: "#a855f7", c2: "#14b8a6", estado: "trab", tarea: "Mira la agenda de mañana" },
    { nombre: "Turno de noche", forma: "verde", estado: "ok", tarea: "Aprobado, contestando a las 23:47" },
    { nombre: "Confirmaciones", forma: "capsula", c1: "#d946ef", c2: "#a21caf", estado: "esp", tarea: "Cita pendiente de que la confirmes" },
    { nombre: "Cambios de hora", forma: "piramide", c1: "#60a5fa", c2: "#4338ca", estado: "trab", tarea: "Mueve una cita de las 9 a las 11" } ] }
];
const COL = { trab: "#22c55e", esp: "#3b82f6", desc: "#9ca3af", err: "#ef4444", ok: "#8b5cf6" };
const TXT = { trab: "Trabajando", esp: "Espera tu OK", desc: "Descansando", err: "Error", ok: "Aprobado" };
const PUNTO_PLANTA = ["#f97316", "#8b5cf6", "#3b82f6", "#22c55e", "#f59e0b", "#ec4899"];
const HECHOS = ["Mensaje de las 23:12 contestado", "Reserva dejada pendiente", "Pregunta en alemán contestada"];
const RUTINAS = ["Mirar la bandeja cada noche", "Recordatorio el día antes", "Resumen a las 7:00", "Copia de la noche", "Horarios al día", "Avisos de cambios"];
const USO = [["Asistente de citas", "#ef4444", 1.6], ["Turno de noche", "#111827", 1.3], ["Idiomas", "#8b5cf6", 1.1], ["Recordatorios", "#14b8a6", 0.9]];
const AZP = [0.42, 0.45, 0.55, 0.32];
let plantaIdx = Q.has("planta") ? +Q.get("planta") - 1 : 3; // empieza en la planta 4, como en la referencia

/* ---------- Render ---------- */
const lienzo = $("ob-canvas");
const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "low-power" });
const DPR = Math.min(devicePixelRatio || 1, movil() ? 1.5 : 1.75);
renderer.setPixelRatio(DPR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const escena = new THREE.Scene();
const FONDO_DIA = new THREE.Color("#cbe2f2"), FONDO_NOCHE = new THREE.Color("#0f1a33");
escena.background = FONDO_DIA.clone();

const camara = new THREE.PerspectiveCamera(+Q.get("fov") || 28, 1, 0.5, 400);
const FH = 5.2; // altura entre plantas
const objetivo = new THREE.Vector3(-0.6, 0, 0.2);
let az = +Q.get("az") || 0.32, el = +Q.get("el") || 0.52, dist = +Q.get("d") || 26.5, zoom = 1;
let azObj = az, yObj = plantaIdx * FH, yAct = yObj;
const OFF = new THREE.Vector3(+Q.get("tx") || -0.4, +Q.get("ty") || 1.2, +Q.get("tz") || -0.3);
function colocarCamara() {
  objetivo.set(OFF.x - (movil() ? 0.9 : 0), yAct + OFF.y + (movil() ? 0.9 : 0), OFF.z);
  const r = dist / zoom * (movil() ? 1.12 : 1);
  camara.position.set(objetivo.x + r * Math.cos(el) * Math.sin(az), objetivo.y + r * Math.sin(el), objetivo.z + r * Math.cos(el) * Math.cos(az));
  camara.lookAt(objetivo);
}

const hemi = new THREE.HemisphereLight(0xf2f8ff, 0x8fa6ba, 2.1);
escena.add(hemi);
const sol = new THREE.DirectionalLight(0xffffff, 1.55);
sol.castShadow = true;
sol.shadow.mapSize.set(movil() ? 1024 : 2048, movil() ? 1024 : 2048);
Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 1, far: 80 });
sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
escena.add(sol, sol.target);

/* ---------- Ayudantes ---------- */
const mats = new Map();
function mat(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.88, metalness: o.m ?? 0, transparent: !!o.t, opacity: o.t ?? 1, emissive: o.e || 0x000000, emissiveIntensity: o.ei ?? 1, vertexColors: !!o.vc, depthWrite: o.t ? false : true }));
  return mats.get(k);
}
const BLANCO = "#eef3f8", PARED = "#c5d6e3", SUELO = "#dde8f1", NEGRO = "#1b2130";
function malla(geo, m, x = 0, y = 0, z = 0, padre, sombra = true) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z);
  o.castShadow = sombra; o.receiveShadow = true; if (padre) padre.add(o); return o;
}
const caja = (w, h, d, m, x, y, z, p, s) => malla(new THREE.BoxGeometry(w, h, d), m, x, y, z, p, s);
const rcaja = (w, h, d, r, m, x, y, z, p) => malla(new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z, p);
const cil = (rt, rb, h, m, x, y, z, p, seg = 20) => malla(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
function degradar(geo, c1, c2, eje = "y", ruido = 0) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox, a = new THREE.Color(c1), b = new THREE.Color(c2), p = geo.attributes.position, cols = [];
  const lo = bb.min[eje], hi = bb.max[eje];
  for (let i = 0; i < p.count; i++) {
    let t = (p.getComponent(i, "xyz".indexOf(eje)) - lo) / (hi - lo || 1);
    if (ruido) t = Math.min(1, Math.max(0, t + Math.sin(p.getX(i) * 7 + p.getZ(i) * 5) * ruido));
    const c = b.clone().lerp(a, t); cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); return geo;
}
function lienzoTex(w, h, dibujar) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  dibujar(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function plano(w, h, tex, x, y, z, ry, p, transp = false) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: transp, roughness: 0.7 }));
  m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = !transp; p.add(m); return m;
}

/* ---------- Texturas compartidas ---------- */
const texPantalla = lienzoTex(128, 80, (g, w, h) => {
  g.fillStyle = "#f4f7fb"; g.fillRect(0, 0, w, h); g.fillStyle = "#dbe4ee"; g.fillRect(0, 0, w, 12);
  g.fillStyle = "#cbd5e1"; for (let i = 0; i < 4; i++) g.fillRect(10, 22 + i * 12, 60 - i * 8, 5);
  g.fillStyle = "#86efac"; g.beginPath(); g.arc(98, 46, 12, 0, 7); g.fill();
});
const texPantallaOsc = lienzoTex(128, 80, (g, w, h) => {
  g.fillStyle = "#0b1020"; g.fillRect(0, 0, w, h); g.strokeStyle = "#34d399"; g.lineWidth = 3; g.beginPath();
  for (let x = 0; x < w; x += 8) g.lineTo(x, 50 + Math.sin(x / 9) * 14); g.stroke();
});
const texReloj = lienzoTex(128, 128, (g) => {
  g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = "#475569"; g.stroke();
  g.strokeStyle = "#1f2937"; g.lineCap = "round"; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(44, 34); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(80, 104); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.fillRect(64 + Math.cos(a) * 50 - 2, 64 + Math.sin(a) * 50 - 2, 4, 4); }
});
function texTele(titulo, valor) {
  return lienzoTex(400, 256, (g, w, h) => {
    g.fillStyle = "#0e1117"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#9ca3af"; g.font = "600 17px system-ui,sans-serif"; g.fillText(titulo.toUpperCase(), 22, 34);
    g.fillStyle = "#fff"; g.font = "800 44px system-ui,sans-serif"; g.fillText(valor, 22, 84);
    g.fillStyle = "#6b7280"; g.font = "600 15px system-ui,sans-serif"; g.fillText("EJEMPLO", 300, 34);
    g.strokeStyle = "#d1fae5"; g.lineWidth = 4; g.beginPath();
    [150, 120, 135, 110, 150, 170, 150, 160, 190, 175, 200].forEach((y, i) => g.lineTo(22 + i * 22, y)); g.stroke();
    g.fillStyle = "#c026d3"; [60, 90, 70, 110, 95, 80].forEach((v, i) => g.fillRect(270 + i * 19, 228 - v, 12, v));
  });
}
function texRotulo(nombre, n) {
  return lienzoTex(512, 128, (g) => {
    g.fillStyle = "#1f2937"; g.font = "800 64px Inter,system-ui,sans-serif"; g.fillText(nombre, 8, 70);
    const w = g.measureText(nombre).width; g.fillStyle = "#64748b"; g.font = "600 30px Inter,system-ui,sans-serif"; g.fillText("Planta " + n, w + 30, 98);
  });
}
const BURBUJAS = {};
function texBurbuja(tipo) {
  if (BURBUJAS[tipo]) return BURBUJAS[tipo];
  const fondo = { trab: "#ccf3ee", esp: "#f472d0", ok: "#a855f7", desc: "#e2e8f0", err: "#ef4444" }[tipo];
  BURBUJAS[tipo] = lienzoTex(128, 128, (g) => {
    g.fillStyle = "rgba(255,255,255,.75)"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill();
    g.strokeStyle = "rgba(203,213,225,.9)"; g.lineWidth = 3; g.stroke();
    g.fillStyle = fondo; g.beginPath(); g.arc(64, 64, 42, 0, 7); g.fill();
    g.fillStyle = tipo === "trab" ? "#14b8a6" : tipo === "desc" ? "#64748b" : "#fff";
    g.strokeStyle = "#fff"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
    if (tipo === "trab") [44, 64, 84].forEach((x) => { g.beginPath(); g.arc(x, 64, 7, 0, 7); g.fill(); });
    else if (tipo === "ok") { g.beginPath(); g.moveTo(44, 66); g.lineTo(58, 80); g.lineTo(86, 48); g.stroke(); }
    else if (tipo === "desc") { g.font = "800 44px system-ui"; g.textAlign = "center"; g.fillText("z", 64, 80); }
    else { g.fillRect(58, 36, 12, 34); g.beginPath(); g.arc(64, 86, 7, 0, 7); g.fill(); }
  });
  return BURBUJAS[tipo];
}

/* ---------- Piezas ---------- */
function silla(x, z, p, ry = 0) {
  const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; p.add(s);
  const m = mat(NEGRO, { r: 0.6 });
  cil(0.42, 0.42, 0.06, m, 0, 0.03, 0, s);
  cil(0.05, 0.05, 0.55, mat("#374151"), 0, 0.3, 0, s, 8);
  rcaja(0.8, 0.14, 0.74, 0.05, m, 0, 0.62, 0, s);
  rcaja(0.76, 0.62, 0.12, 0.05, m, 0, 1.0, 0.36, s).rotation.x = -0.08;
  return s;
}
function mesaLarga(x0, x1, z, p, fondo = 1.6, alto = 1.0) {
  const L = x1 - x0, cx = (x0 + x1) / 2, m = mat(BLANCO, { r: 0.55 });
  caja(L, 0.1, fondo, m, cx, alto, z, p);
  for (let x = x0 + 0.1; x <= x1 + 0.01; x += Math.max(2.4, L / Math.ceil(L / 3.2))) caja(0.08, alto, fondo - 0.2, mat("#dfe7ef"), Math.min(x, x1 - 0.1), alto / 2, z, p);
  caja(0.08, alto, fondo - 0.2, mat("#dfe7ef"), x1 - 0.1, alto / 2, z, p);
}
function monitor(x, y, z, p, osc = false, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g);
  caja(0.36, 0.03, 0.24, mat(NEGRO), 0, 0.02, 0, g); caja(0.06, 0.3, 0.06, mat(NEGRO), 0, 0.18, -0.02, g);
  caja(1.0, 0.64, 0.05, mat("#111827", { r: 0.4 }), 0, 0.62, 0, g);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55), new THREE.MeshBasicMaterial({ map: osc ? texPantallaOsc : texPantalla }));
  pan.position.set(0, 0.62, 0.03); g.add(pan); pantallas.push(pan.material); return g;
}
const pantallas = [];
function taza(x, y, z, c, p) { cil(0.07, 0.06, 0.16, mat(c), x, y + 0.08, z, p, 10); }
function nube(x, y, z, esc, p, c1 = "#facc15", c2 = "#2dd4bf", flota = true) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(esc); p.add(g);
  const bolas = [[0, 0, 0, .55], [.38, .18, .1, .42], [-.36, .14, .12, .44], [.05, .48, -.05, .42], [.1, -.32, .2, .4], [-.2, .3, .35, .34], [.25, -.1, -.35, .38]];
  const geo = degradar(new THREE.IcosahedronGeometry(1, 2), c1, c2, "y", 0.25);
  bolas.forEach(([a, b, c, r]) => { const m = malla(geo, mat("#ffffff", { vc: true, r: 0.95 }), a, b, c, g); m.scale.setScalar(r); });
  if (flota) flotantes.push({ o: g, y, f: Math.random() * 6 });
  return g;
}
const flotantes = [];
function planta(x, z, p, esc = 1) {
  cil(0.32, 0.26, 0.7, mat("#f1f5f9"), x, 0.35, z, p);
  nube(x, 1.35 * esc + 0.2, z, 0.85 * esc, p, "#bef264", "#2dd4bf", false);
}
function estanteria(x, z, ancho, alto, p, ry = 0, fil = 4) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  const m = mat("#f8fafc", { r: 0.6 });
  caja(ancho, alto, 0.12, m, 0, alto / 2, -0.25, g);
  for (let i = 0; i <= fil; i++) caja(ancho, 0.07, 0.55, m, 0, 0.05 + i * (alto - 0.1) / fil, 0, g);
  caja(0.07, alto, 0.55, m, -ancho / 2, alto / 2, 0, g); caja(0.07, alto, 0.55, m, ancho / 2, alto / 2, 0, g);
  const cols = ["#ec4899", "#8b5cf6", "#14b8a6", "#f59e0b", "#3b82f6", "#22c55e", "#f43f5e", "#0ea5e9"];
  for (let i = 0; i < fil; i++) {
    let x0 = -ancho / 2 + 0.12; const y0 = 0.09 + i * (alto - 0.1) / fil, hmax = (alto - 0.1) / fil - 0.12;
    while (x0 < ancho / 2 - 0.2) { const w = 0.08 + Math.random() * 0.08, h = hmax * (0.6 + Math.random() * 0.4);
      if (Math.random() > 0.12) caja(w, h, 0.4, mat(cols[(Math.random() * cols.length) | 0]), x0 + w / 2, y0 + h / 2, 0.02, g, false);
      x0 += w + 0.015; }
  }
  return g;
}
function barandilla(x0, z0, x1, z1, p, alto = 1.15) {
  const L = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(z1 - z0, x1 - x0), g = new THREE.Group();
  g.position.set(x0, 0, z0); g.rotation.y = -ang; p.add(g);
  const vidrio = new THREE.Mesh(new THREE.PlaneGeometry(L, alto - 0.1), new THREE.MeshStandardMaterial({ color: "#e0f2fe", transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }));
  vidrio.position.set(L / 2, alto / 2, 0); g.add(vidrio);
  caja(L, 0.06, 0.08, mat("#f8fafc"), L / 2, alto, 0, g, false);
  for (let s = 0; s <= L + 0.01; s += 1.1) caja(0.05, alto, 0.05, mat("#f1f5f9"), s, alto / 2, 0, g, false);
}
function lampara(x, z, p) { cil(0.22, 0.22, 0.04, mat("#111827"), x, 0.02, z, p); cil(0.025, 0.025, 2.6, mat("#111827"), x, 1.3, z, p, 6); cil(0.12, 0.26, 0.3, mat("#f8fafc"), x, 2.65, z, p); }
function puf(x, z, p) { rcaja(1.05, 0.55, 0.9, 0.14, mat("#151923", { r: 0.75 }), x, 0.28, z, p); }

/* ---------- Bots ---------- */
const bots = [];
function hacerBot(def, padre, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(0.94); padre.add(g);
  const c1 = def.c1 || "#8b5cf6", c2 = def.c2 || "#ec4899";
  let cuerpo;
  switch (def.forma) {
    case "esfera": cuerpo = malla(degradar(new THREE.SphereGeometry(0.5, 32, 24), c2, c1, "x", 0.3), mat("#fff", { vc: true, r: 0.35 }), 0, 0.5, 0, g); break;
    case "estrella": {
      const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.24 : 0.56, a = i * Math.PI / 5 + Math.PI / 2; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2 }); geo.center();
      cuerpo = malla(degradar(geo, c1, c2), mat("#fff", { vc: true, r: 0.45 }), 0, 0.55, 0, g); cuerpo.rotation.set(-0.35, 0.5, 0.25); break; }
    case "cubo": cuerpo = malla(degradar(new RoundedBoxGeometry(0.88, 0.88, 0.88, 4, 0.16), c1, c2, "y", 0.18), mat("#fff", { vc: true, r: 0.5 }), 0, 0.46, 0, g); cuerpo.rotation.y = 0.25; break;
    case "verde": cuerpo = malla(new RoundedBoxGeometry(0.9, 0.9, 0.9, 1, 0.1), mat("#22b45a", { r: 0.75 }), 0, 0.47, 0, g); cuerpo.rotation.y = 0.5; break;
    case "capsula": cuerpo = malla(degradar(new THREE.CapsuleGeometry(0.33, 0.55, 8, 20), c1, c2), mat("#fff", { vc: true, r: 0.35 }), 0, 0.62, 0, g);
      malla(new THREE.SphereGeometry(0.07, 10, 8), mat("#111"), 0.34, 0.75, 0.05, g); malla(new THREE.SphereGeometry(0.07, 10, 8), mat("#111"), 0.34, 0.75, -0.14, g); break;
    case "piramide": cuerpo = malla(degradar(new THREE.ConeGeometry(0.55, 0.95, 3), c1, c2), mat("#fff", { vc: true, r: 0.4 }), 0, 0.5, 0, g); cuerpo.rotation.y = 0.4;
      malla(new THREE.SphereGeometry(0.07, 10, 8), mat("#111"), 0.36, 0.55, 0.12, g); malla(new THREE.SphereGeometry(0.07, 10, 8), mat("#111"), 0.4, 0.55, -0.06, g); break;
    case "cono": cuerpo = malla(degradar(new THREE.ConeGeometry(0.45, 1.0, 24), c2, c1), mat("#fff", { vc: true, r: 0.45 }), 0, 0.52, 0, g); break;
    case "hex": cuerpo = malla(new THREE.CylinderGeometry(0.48, 0.48, 0.85, 6), mat("#374151", { r: 0.5 }), 0, 0.45, 0, g); break;
    case "arcoiris": { const geo = new THREE.SphereGeometry(0.5, 32, 24); const p = geo.attributes.position, cols = [];
      for (let i = 0; i < p.count; i++) { const c = new THREE.Color().setHSL(((p.getY(i) + p.getX(i)) * 0.45 + 1) % 1, 0.65, 0.62); cols.push(c.r, c.g, c.b); }
      geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); cuerpo = malla(geo, mat("#fff", { vc: true, r: 0.4 }), 0, 0.5, 0, g); break; }
    default: cuerpo = nube(0, 0.55, 0, 0.62, g, "#fde68a", "#5eead4", false);
  }
  const brillo = new Map();
  g.traverse((o) => { if (o.isMesh && o.material && !o.material.isMeshPhysicalMaterial) { const m0 = o.material;
    if (!brillo.has(m0)) brillo.set(m0, new THREE.MeshPhysicalMaterial({ color: m0.color, vertexColors: m0.vertexColors, roughness: 0.32, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.3, sheen: 0.2 }));
    o.material = brillo.get(m0); } });
  const bur = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBurbuja(def.estado), depthWrite: false, transparent: true }));
  bur.scale.setScalar(0.62); bur.position.y = 1.55; g.add(bur);
  const b = { def, g, cuerpo, bur, y, fase: Math.random() * 6 };
  g.userData.bot = b; bots.push(b); return b;
}
function ponerEstado(b, e) { b.def.estado = e; b.bur.material.map = texBurbuja(e); b.bur.material.needsUpdate = true; }

/* ---------- Edificio ---------- */
const X0 = -9, X1 = 9, Z0 = -6, Z1 = 7.2, ALTO = 4.2;
const pisos = [];
function fachada(p, y) {
  const negro = mat("#04060c", { r: 0.3 }), parteluz = mat("#e5edf5");
  caja(X1 - X0, FH - 0.5, 0.1, negro, 0, y + (FH - 0.5) / 2, Z1 - 0.05, p, false);
  caja(0.1, FH - 0.5, Z1 - Z0, negro, X0 + 0.05, y + (FH - 0.5) / 2, (Z0 + Z1) / 2, p, false);
  for (let x = X0 + 0.9; x < X1; x += 0.9) caja(0.12, FH - 0.5, 0.16, parteluz, x, y + (FH - 0.5) / 2, Z1, p, false);
  for (let z = Z0 + 0.9; z < Z1; z += 0.9) caja(0.16, FH - 0.5, 0.12, parteluz, X0, y + (FH - 0.5) / 2, z, p, false);
}
function construirPlanta(i) {
  const def = PLANTAS[i], y0 = i * FH, raizP = new THREE.Group(), interior = new THREE.Group(), cascaron = new THREE.Group();
  raizP.add(interior, cascaron); interior.position.y = y0; escena.add(raizP);
  // losa
  caja(X1 - X0 + 0.3, 0.5, Z1 - Z0 + 0.3, mat(BLANCO), 0, y0 - 0.25, (Z0 + Z1) / 2, raizP);
  fachada(cascaron, y0);
  // suelo y paredes
  const suelo = caja(X1 - X0, 0.02, Z1 - Z0, mat(SUELO, { r: 0.95 }), 0, 0.01, (Z0 + Z1) / 2, interior, false);
  caja(X1 - X0, ALTO, 0.3, mat(PARED), 0, ALTO / 2, Z0 - 0.15, interior);
  caja(0.3, ALTO, Z1 - Z0 - 2.5, mat(PARED), X0 - 0.15, ALTO / 2, Z0 + (Z1 - Z0 - 2.5) / 2, interior);
  plano(4.2, 1.05, texRotulo(def.nombre, def.n), X0 + 4.4, ALTO - 0.75, Z0 + 0.02, 0, interior, true);
  // reloj
  const rel = plano(0.95, 0.95, texReloj, X0 + 0.03, 3.0, Z0 + 2.2, Math.PI / 2, interior, true); rel.material.transparent = true;
  // barandilla de cristal derecha + parte del frente
  barandilla(X1, Z1, X1, Z0 + 0.3, interior);
  // estanterías al otro lado del hueco (se ven a la derecha)
  estanteria(X1 + 2.2, Z0 + 2.5, 4.5, 3.0, interior, -Math.PI / 2, 5);
  caja(3.2, 0.4, Z1 - Z0, mat(BLANCO), X1 + 2.6, -0.2, (Z0 + Z1) / 2, interior);
  const tipo = def.tipo;
  if (tipo === "citas") plantaCitas(interior, def);
  else if (tipo === "estudio") plantaEstudio(interior, def);
  else if (tipo === "ventas") plantaVentas(interior, def);
  else plantaOps(interior, def);
  pisos.push({ raizP, interior, cascaron, def });
}
function estante(p) { // estante con altavoz y tazas, junto al reloj
  caja(0.5, 0.08, 3.0, mat(BLANCO), X0 + 0.28, 1.9, Z0 + 3.4, p);
  rcaja(0.55, 0.62, 0.55, 0.05, mat("#020617", { r: 0.4 }), X0 + 0.4, 2.25, Z0 + 3.6, p);
  taza(X0 + 0.3, 1.94, Z0 + 4.4, "#c026d3", p); taza(X0 + 0.35, 1.94, Z0 + 4.65, "#22c55e", p);
}
function escalera(p) { // rellano blanco estrecho sobre pilares + escalera baja
  const x = 6.4, z = 1.6, m = mat("#f8fafc", { r: 0.6 });
  caja(2.0, 0.12, 1.9, m, x, 1.95, z, p);
  [[-0.95, -0.9], [0.95, -0.9], [-0.95, 0.9], [0.95, 0.9]].forEach(([a, b]) => caja(0.07, 1.95, 0.07, m, x + a, 0.98, z + b, p));
  for (let k = 0; k < 6; k++) caja(0.75, 0.3 * (k + 1), 0.3, m, x - 0.55, 0.15 * (k + 1), z + 0.95 + 0.3 * (5 - k), p);
  barandilla(x + 1.0, z - 0.95, x + 1.0, z + 0.95, p, 0.9);
  rcaja(1.6, 0.42, 0.75, 0.12, mat("#e2e8f0"), x + 0.2, 0.21, z - 0.3, p);
  caja(0.7, 0.28, 0.5, mat("#f1f5f9"), x + 0.2, 0.14, z + 0.55, p); caja(0.36, 0.05, 0.26, mat("#ec4899"), x + 0.2, 0.3, z + 0.55, p);
  nube(x + 0.7, 0.8, z + 1.3, 0.62, p, "#bef264", "#2dd4bf");
  lampara(X1 - 0.6, z - 1.8, p);
}
function cristalera(p, x, z, w, d, h) { // estructura alta y fina de cristal con marco blanco delgado
  const m = mat("#f8fafc", { r: 0.5 }), t = 0.05;
  [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(([a, b]) => caja(t, h, t, m, x + a, h / 2, z + b, p));
  [[0, -d / 2, w, t], [0, d / 2, w, t]].forEach(([a, b, L, q]) => caja(L, t, q, m, x + a, h, z + b, p));
  [[-w / 2, 0], [w / 2, 0]].forEach(([a]) => caja(t, t, d, m, x + a, h, z, p));
  caja(w, t, t, m, x, h * 0.5, z + d / 2, p);
  const vid = new THREE.MeshStandardMaterial({ color: "#dbeafe", transparent: true, opacity: 0.12, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  [[x, z + d / 2, w, 0], [x, z - d / 2, w, 0], [x + w / 2, z, d, Math.PI / 2], [x - w / 2, z, d, Math.PI / 2]].forEach(([a, b, L, ry]) => { const v = new THREE.Mesh(new THREE.PlaneGeometry(L, h), vid); v.position.set(a, h / 2, b); v.rotation.y = ry; p.add(v); });
}
function filaPuestos(p, def, x0, z, n, huecos = {}, osc = false) {
  for (let k = 0; k < n; k++) {
    const x = x0 + k * 1.75;
    monitor(x, 1.05, z - 0.45, p, osc);
    taza(x + 0.62, 1.05, z - 0.2, ["#c026d3", "#22c55e", "#ec4899"][k % 3], p);
    if (huecos[k] === "sin") continue;
    silla(x - 0.1, z + 1.25, p);
    const bi = huecos[k];
    if (typeof bi === "number" && def.bots[bi]) hacerBot(def.bots[bi], p, x - 0.1, 0.74, z + 0.85);
  }
}
function plantaCitas(p, def) {
  estante(p);
  plano(2.6, 1.65, texTele("Mensajes de noche", "37"), 0.8, 2.75, Z0 + 0.03, 0, p);
  // notas en la pared del fondo, a la derecha
  ["#f472b6", "#ec4899", "#60a5fa", "#f472b6", "#3b82f6", "#f9a8d4"].forEach((c, k) => caja(0.42, 0.42, 0.03, mat(c), 6.4 + (k % 3) * 0.55, 2.9 - ((k / 3) | 0) * 0.55, Z0 + 0.02, p, false));
  nube(-5.6, 2.9, Z0 + 2.4, 0.95, p, "#bef264", "#2dd4bf");
  planta(-2.2, Z0 + 0.8, p, 0.9);
  mesaLarga(-7.2, 4.4, -2.5, p, 1.4);
  filaPuestos(p, def, -6.2, -2.5, 7, { 0: 0, 1: 1, 2: 2, 3: 3, 4: "vacia", 5: 4, 6: "sin" });
  mesaLarga(-7.2, -0.2, 1.2, p, 1.6, 0.95);
  hacerBot(def.bots[5], p, 7.4, 2.1, -3.6);
  puf(0.2, 3.4, p); puf(1.5, 4.0, p);
  cil(0.34, 0.34, 0.1, mat("#f8fafc"), -2.4, 0.06, 3.0, p);
  escalera(p);
}
function plantaEstudio(p, def) {
  estante(p);
  [0.4, 2.65, 4.9, 7.15].forEach((x) => estanteria(x, Z0 + 0.45, 2.2, 3.4, p, 0, 5));
  const piz = lienzoTex(400, 220, (g, w, h) => { g.fillStyle = "#1f2a24"; g.fillRect(0, 0, w, h); g.fillStyle = "#e5e7eb"; g.font = "600 28px Georgia,serif";
    ["hola · hello · hallo", "bonjour · ciao · hej", "¿mañana a las 10?"].forEach((t, i) => g.fillText(t, 22, 60 + i * 56)); });
  plano(1.9, 1.2, piz, -1.6, 2.5, Z0 + 0.03, 0, p);
  [[-5.6, -2.9, 0], [-2.2, -2.6, 1], [-4.6, 0.4, 2], [-0.8, 0.2, 3]].forEach(([x, z, bi]) => {
    cil(1.05, 1.05, 0.1, mat("#f5d04a", { r: 0.6 }), x, 0.95, z, p, 32); cil(0.12, 0.34, 0.95, mat("#7c5cd6"), x, 0.48, z, p, 12);
    cil(0.55, 0.6, 0.05, mat("#8b6fe0"), x, 0.03, z, p, 24);
    monitor(x, 1.0, z - 0.4, p); silla(x - 0.2, z + 1.3, p);
    hacerBot(def.bots[bi], p, x - 0.2, 0.74, z + 1.1);
  });
  cristalera(p, 4.6, 0.6, 2.0, 2.0, 6.4);
  caja(3.4, 0.03, 3.0, mat("#7fa63a", { r: 1 }), 4.6, 0.02, 3.2, p, false);
  [[4.0, 3.4], [5.5, 3.4]].forEach(([x, z]) => { rcaja(1.0, 0.7, 0.95, 0.15, mat("#1f2937"), x, 0.35, z, p); rcaja(1.0, 0.75, 0.22, 0.1, mat("#1f2937"), x, 0.8, z - 0.4, p); });
  nube(-7.6, 0.9, 3.6, 0.8, p, "#fde68a", "#2dd4bf"); planta(-2.6, 3.6, p, 0.8);
  cil(0.04, 0.04, 1.3, mat("#111827"), 0.9, 0.65, 3.6, p, 6); const globo = malla(degradar(new THREE.SphereGeometry(0.42, 24, 16), "#a855f7", "#22c55e", "x", 0.3), mat("#fff", { vc: true, r: 0.5 }), 0.9, 1.5, 3.6, p); globo.scale.set(0.8, 1, 0.8);
  lampara(X1 - 0.6, -1.2, p);
}
function plantaVentas(p, def) {
  plano(2.4, 1.5, texTele("Mensajes", "Hoy"), -3.6, 2.7, Z0 + 0.03, 0, p);
  plano(2.4, 1.5, texTele("Contestados", "Ejemplo"), -0.6, 2.7, Z0 + 0.03, 0, p);
  plano(2.4, 1.5, texTele("Pendientes", "OK"), 2.4, 2.7, Z0 + 0.03, 0, p);
  [-3.6, -0.6].forEach((z, f) => { mesaLarga(-7.0, 3.0, z, p, 1.4); filaPuestos(p, def, -6.2, z, 5, f === 0 ? { 1: 0, 3: 1 } : { 2: 2 }, true); });
  // ping-pong
  caja(2.6, 0.08, 1.5, mat("#2563eb", { r: 0.6 }), 5.4, 0.9, -2.6, p); caja(0.04, 0.16, 1.5, mat("#f8fafc"), 5.4, 1.02, -2.6, p);
  [[-1.1, -0.6], [1.1, -0.6], [-1.1, 0.6], [1.1, 0.6]].forEach(([a, b]) => caja(0.06, 0.9, 0.06, mat(NEGRO), 5.4 + a, 0.45, -2.6 + b, p));
  planta(-6.8, 4.2, p); planta(1.2, 4.6, p); puf(-2.6, 4.4, p);
  escalera(p);
}
function plantaOps(p, def) {
  ["#22c55e", "#a855f7", "#14b8a6", "#22c55e", "#a855f7", "#14b8a6"].forEach((c, k) => {
    const t = lienzoTex(200, 130, (g, w, h) => { g.fillStyle = "#0b0f17"; g.fillRect(0, 0, w, h); g.strokeStyle = c; g.lineWidth = 3; g.beginPath();
      for (let x = 0; x < w; x += 10) g.lineTo(x, 70 + Math.sin(x / 13 + k) * 30); g.stroke(); g.fillStyle = c; for (let b = 0; b < 8; b++) g.fillRect(12 + b * 22, 125 - (20 + ((b * 37 + k * 11) % 50)), 12, 120); });
    plano(1.7, 1.1, t, 0.4 + (k % 3) * 1.85, 3.3 - ((k / 3) | 0) * 1.25, Z0 + 0.03, 0, p);
  });
  // tablero de tareas en la pared izquierda
  caja(0.05, 1.6, 2.4, mat("#f8fafc"), X0 + 0.03, 2.4, -2.2, p);
  ["#f472b6", "#86efac", "#f472b6", "#f9a8d4", "#86efac"].forEach((c, k) => caja(0.04, 0.3, 0.4, mat(c), X0 + 0.07, 2.8 - (k % 3) * 0.42, -3.0 + ((k / 3) | 0) * 0.8, p, false));
  const m = mat("#111827", { r: 0.5 }); caja(7, 0.1, 1.4, m, -2.6, 1.0, -2.6, p); caja(0.1, 1.0, 1.2, m, -6.0, 0.5, -2.6, p); caja(0.1, 1.0, 1.2, m, 0.8, 0.5, -2.6, p);
  filaPuestos(p, def, -5.4, -2.6, 4, { 0: 0, 1: 1, 2: 2, 3: 3 });
  for (let k = 0; k < 4; k++) { const r = caja(1.0, 2.8, 1.1, mat("#0f172a", { r: 0.4 }), 6.2, 1.4, -4.6 + k * 1.15, p);
    for (let l = 0; l < 7; l++) caja(0.02, 0.06, 0.8, mat("#22d3ee", { e: "#22d3ee", ei: 0.8 }), 5.69, 0.4 + l * 0.35, -4.6 + k * 1.15, p, false); }
  cil(0.5, 0.5, 0.06, mat("#f1f5f9"), -1.0, 1.0, 3.2, p); cil(0.06, 0.06, 1.0, mat("#111827"), -1.0, 0.5, 3.2, p, 8);
  caja(1.2, 0.06, 0.8, mat("#111827"), 1.4, 0.95, 4.2, p);
  escalera(p);
}
// suelo exterior con árboles (se ve bajo la planta 1)
caja(80, 0.2, 80, mat("#d6e4ef", { r: 1 }), 0, -FH * 0.0 - 0.6, 0, escena, false).receiveShadow = true;
[[-13, 6], [-12, -6], [13, 9], [-4, 12], [6, 13]].forEach(([x, z]) => { cil(0.15, 0.2, 2.2, mat("#7c6a58"), x, 0.6, z, escena, 8); nube(x, 3.0, z, 1.6, escena, "#d9f99d", "#5eead4", false); });
PLANTAS.forEach((_, i) => construirPlanta(i));

/* ---------- Mostrar planta ---------- */
let saliente = -1, tTrans = 1;
function mostrarPlanta(i, anim = true) {
  const antes = plantaIdx; plantaIdx = (i + 4) % 4; yObj = plantaIdx * FH;
  if (!anim || reducido) { yAct = yObj; saliente = -1; tTrans = 1; }
  else if (antes !== plantaIdx) { saliente = antes; tTrans = 0; }
  pisos.forEach((p, k) => { p.raizP.position.y = 0; });
  if (!Q.get("az")) azObj = AZP[plantaIdx]; if (!anim) az = azObj;
  visibilidad();
  bots.forEach((b) => (b.g.visible = true));
  sol.target.position.set(0, yObj, 0); sol.position.set(-10, yObj + 22, 14);
  pintarPaneles(); $("ob-vivo").textContent = "Planta " + PLANTAS[plantaIdx].n + ", " + PLANTAS[plantaIdx].nombre;
}

function visibilidad() {
  pisos.forEach((p, k) => {
    const sale = k === saliente && tTrans < 1;
    p.raizP.visible = k <= plantaIdx || sale; p.interior.visible = k === plantaIdx || sale; p.cascaron.visible = k < plantaIdx && !sale;
  });
}
const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function pasoTransicion(dt) {
  if (tTrans >= 1) return;
  tTrans = Math.min(1, tTrans + dt / 1.1); const e = suave(tTrans);
  const baja = saliente > plantaIdx; // bajando: la planta de arriba sube y se va; subiendo: la nueva baja desde arriba
  yAct = (saliente * FH) + (yObj - saliente * FH) * e;
  if (baja) pisos[saliente].raizP.position.y = e * 9; else pisos[plantaIdx].raizP.position.y = (1 - e) * 9;
  if (tTrans >= 1) { pisos.forEach((p) => (p.raizP.position.y = 0)); saliente = -1; visibilidad(); rotarEtiquetas(); }
}

/* ---------- Paneles ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function pintarPaneles() {
  const todos = PLANTAS.flatMap((p) => p.bots), cuenta = (e) => todos.filter((b) => b.estado === e).length;
  $("ob-n-trab").textContent = cuenta("trab") + cuenta("ok"); $("ob-n-esp").textContent = cuenta("esp"); $("ob-n-err").textContent = cuenta("err"); $("ob-n-desc").textContent = cuenta("desc");
  $("ob-lista-plantas").innerHTML = [...PLANTAS].reverse().map((p) => { const i = p.n - 1, act = p.bots.filter((b) => b.estado !== "desc").length;
    return `<li><button type="button" data-planta="${i}" aria-pressed="${i === plantaIdx}"><span class="ob-num">${p.n}</span><span class="ob-pn"><b>${p.nombre}</b><span class="ob-dots">${p.bots.map((_, k) => `<i style="background:${PUNTO_PLANTA[k % 6]}"></i>`).join("")}</span></span><span class="ob-cnt">${act}/${p.bots.length}</span></button></li>`; }).join("");
  const esp = todos.filter((b) => b.estado === "esp");
  $("ob-n-ok").textContent = esp.length;
  $("ob-lista-ok").innerHTML = esp.length ? esp.map((b) => `<li><span class="ob-cuad" style="background:${b.c1 || "#3b82f6"}"></span><span class="ob-txt"><b>${esc(b.nombre)}</b><small>${esc(b.tarea)}</small></span><button type="button" class="ob-aprobar" data-aprobar="${esc(b.nombre)}">Aprobar</button></li>`).join("") : `<li class="ob-vacio">Todo al día</li>`;
  $("ob-n-hecho").textContent = HECHOS.length; $("ob-lista-hecho").innerHTML = HECHOS.map((t) => `<li>${esc(t)}</li>`).join("");
  $("ob-n-rutinas").textContent = RUTINAS.length; $("ob-lista-rutinas").innerHTML = RUTINAS.map((t) => `<li>${esc(t)}</li>`).join("");
  const P = PLANTAS[plantaIdx], trab = P.bots.filter((b) => b.estado === "trab" || b.estado === "ok").length;
  $("ob-planta-nombre").textContent = P.nombre; $("ob-planta-num").textContent = `Planta ${P.n} · ${P.bots.length} bots`; $("ob-planta-trab").textContent = trab;
  $("ob-lista-bots").innerHTML = P.bots.map((b) => `<li><span class="ob-ico"><i style="background:${b.c1 || "#22c55e"}"></i><em style="background:${COL[b.estado]}"></em></span><span class="ob-txt"><b>${esc(b.nombre)}</b><small>${TXT[b.estado]} · ${esc(b.tarea)}</small></span></li>`).join("");
}
const LOG = [];
function apuntar(nombre, txt) {
  const d = new Date(), h = d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Atlantic/Canary" });
  LOG.unshift({ h, nombre, txt }); LOG.length = Math.min(LOG.length, 6);
  $("ob-log").innerHTML = LOG.map((l) => `<li><time>${l.h}</time><b>${esc(l.nombre)}</b><span>· ${esc(l.txt)}</span></li>`).join("");
}
[["Confirmaciones", "Cita pendiente de confirmar"], ["Inglés y alemán", "Contesta en alemán"], ["Turno de noche", "Contesta a las 23:47"], ["Recordatorios", "Espera tu OK"], ["Bandeja de noche", "Lee 3 mensajes nuevos"]].reverse().forEach(([a, b]) => apuntar(a, b));
$("ob-uso-bots").innerHTML = USO.map(([n, c, v]) => `<li><i style="background:${c}"></i><span>${n}</span><b>${String(v).replace(".", ",")} %</b></li>`).join("");
$("ob-uso-barra").style.width = "7%";

function aprobar(nombre) {
  const b = bots.find((x) => x.def.nombre === nombre); if (!b) return;
  ponerEstado(b, "ok"); b.def.tarea = "Aprobado, sigue con lo suyo"; apuntar(nombre, "Aprobado por Marcos");
  ocultarToast(); pintarPaneles();
  setTimeout(() => { ponerEstado(b, "trab"); b.def.tarea = "De vuelta al trabajo"; pintarPaneles(); setTimeout(() => { ponerEstado(b, "esp"); b.def.tarea = "Otro borrador listo, espera tu OK"; pintarPaneles(); }, 14000); }, 4000);
}
const toast = $("ob-aprobacion");
function mostrarToast() {
  const b = PLANTAS.flatMap((p) => p.bots).find((x) => x.estado === "esp"); if (!b) return;
  toast.innerHTML = `<span class="ob-cuad" style="background:${b.c1 || "#3b82f6"}"></span><span class="ob-txt"><b>${esc(b.nombre)} necesita tu OK</b><small>${esc(b.tarea)}</small></span><button type="button" class="ob-ver" data-ver="${esc(b.nombre)}">Ver</button><button type="button" class="ob-aprobar" data-aprobar="${esc(b.nombre)}">Aprobar</button>`;
  toast.hidden = false; requestAnimationFrame(() => toast.classList.add("visible"));
}
function ocultarToast() { toast.classList.remove("visible"); setTimeout(() => (toast.hidden = true), 250); }
raiz.addEventListener("click", (e) => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.planta) mostrarPlanta(+t.dataset.planta);
  if (t.dataset.aprobar) aprobar(t.dataset.aprobar);
  if (t.dataset.ver) { const i = PLANTAS.findIndex((p) => p.bots.some((b) => b.nombre === t.dataset.ver)); mostrarPlanta(i); ocultarToast(); }
  if (t.dataset.obModo) ponerModo(t.dataset.obModo);
});
$("ob-zoom-mas").onclick = () => (zoom = Math.min(2.2, zoom * 1.2));
$("ob-zoom-menos").onclick = () => (zoom = Math.max(0.6, zoom / 1.2));
raiz.addEventListener("keydown", (e) => {
  if (e.target !== raiz) return;
  if (e.key === "ArrowUp") { mostrarPlanta(plantaIdx + 1); e.preventDefault(); }
  if (e.key === "ArrowDown") { mostrarPlanta(plantaIdx - 1); e.preventDefault(); }
  if (e.key === "+") zoom = Math.min(2.2, zoom * 1.2);
  if (e.key === "-") zoom = Math.max(0.6, zoom / 1.2);
});

/* ---------- Modos día / noche / tour ---------- */
let modo = "dia", noche = 0, nocheObj = 0, tourT = 0;
function ponerModo(m) {
  modo = m; raiz.querySelectorAll("[data-ob-modo]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.obModo === m));
  if (m === "noche") nocheObj = 1; if (m === "dia") nocheObj = 0; tourT = 0;
  raiz.classList.toggle("ob-noche", m === "noche");
}
const hora = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Atlantic/Canary" });
$("ob-hora").textContent = hora(); setInterval(() => ($("ob-hora").textContent = hora()), 20000);
if (document.documentElement.classList.contains("es-noche")) ponerModo("noche");

/* ---------- Puntero: girar, pellizcar, tocar un bot ---------- */
const punteros = new Map(); let distPinza = 0, arrastrado = false;
lienzo.style.touchAction = "pan-y";
lienzo.addEventListener("pointerdown", (e) => { punteros.set(e.pointerId, { x: e.clientX, y: e.clientY }); arrastrado = false; });
addEventListener("pointerup", (e) => { if (punteros.has(e.pointerId) && !arrastrado) tocar(e); punteros.delete(e.pointerId); distPinza = 0; });
lienzo.addEventListener("pointermove", (e) => {
  const p = punteros.get(e.pointerId); if (!p) return;
  if (punteros.size === 2) { const [a, b] = [...punteros.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (distPinza) zoom = Math.min(2.2, Math.max(0.6, zoom * d / distPinza)); distPinza = d; }
  else if (e.pointerType !== "touch" || Math.abs(e.clientX - p.x) > Math.abs(e.clientY - p.y)) { azObj = Math.max(0.05, Math.min(1.35, azObj - (e.clientX - p.x) * 0.006)); }
  if (Math.abs(e.clientX - p.x) + Math.abs(e.clientY - p.y) > 2) arrastrado = true;
  p.x = e.clientX; p.y = e.clientY;
});
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
const capa = $("ob-etiquetas"); let etiquetas = [];
const FRASE = { ok: "Aprobado, contestando ahora", esp: "Espera tu OK" };
function fraseDe(b) { return FRASE[b.def.estado] && b.def.estado === "ok" ? FRASE.ok : b.def.tarea; }
function ponerEtiquetas(lista) {
  etiquetas = lista; capa.innerHTML = lista.map((b) => `<div class="ob-etiqueta">${esc(fraseDe(b))}</div>`).join("");
}
function botsPlanta() { return bots.filter((b) => pisos[plantaIdx].interior.getObjectById(b.g.id)); }
let giro = 0;
function rotarEtiquetas() {
  if (tTrans < 1) return;
  const vis = botsPlanta().filter((b) => b.def.estado !== "desc"); if (!vis.length) return;
  const n = movil() ? 1 : 2, el = [];
  for (let k = 0; k < Math.min(n, vis.length); k++) el.push(vis[(giro + k * Math.ceil(vis.length / 2)) % vis.length]);
  giro++; ponerEtiquetas(el);
}
function tocar(e) {
  const r = lienzo.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(v2, camara);
  const hit = ray.intersectObjects(botsPlanta().map((b) => b.g), true)[0];
  if (!hit) return;
  let o = hit.object; while (o && !o.userData.bot) o = o.parent; ponerEtiquetas([o.userData.bot]);
}
setInterval(rotarEtiquetas, 5200);

/* ---------- Bucle ---------- */
function tam() {
  const w = raiz.clientWidth, h = lienzo.parentElement.clientHeight || raiz.clientHeight;
  renderer.setSize(w, h, false); camara.aspect = w / h;
  camara.fov = (+Q.get("fov") || 28) * (w / h < 1 ? 1.22 : 1); camara.updateProjectionMatrix();
}
new ResizeObserver(tam).observe(raiz); tam();
mostrarPlanta(plantaIdx, false); setTimeout(rotarEtiquetas, 600);
let visible = true, ultimo = 0, t0 = performance.now();
new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(raiz);
const vT = new THREE.Vector3();
function bucle(ahora) {
  requestAnimationFrame(bucle);
  if (!visible || document.hidden) return;
  if (movil() && ahora - ultimo < 32) return; ultimo = ahora;
  const t = (ahora - t0) / 1000;
  if (modo === "tour") { tourT += 1 / 60; azObj = 0.62 + Math.sin(tourT * 0.25) * 0.35; if (tourT > 7) { tourT = 0; mostrarPlanta(plantaIdx - 1); } }
  az += (azObj - az) * 0.08; if (tTrans < 1) pasoTransicion(Math.min(0.05, (ahora - (bucle.prev || ahora)) / 1000 || 0.016)); else yAct += (yObj - yAct) * 0.1; bucle.prev = ahora; noche += (nocheObj - noche) * 0.06;
  escena.background.copy(FONDO_DIA).lerp(FONDO_NOCHE, noche);
  hemi.intensity = 2.1 - noche * 1.35; sol.intensity = 1.55 - noche * 1.2;
  if (!reducido) {
    flotantes.forEach((f) => (f.o.position.y = f.y + Math.sin(t * 1.1 + f.f) * 0.12));
    bots.forEach((b) => { b.g.position.y = b.y + Math.abs(Math.sin(t * 2 + b.fase)) * 0.05; b.bur.position.y = 1.55 + Math.sin(t * 2.4 + b.fase) * 0.05;
      if (b.def.forma === "estrella") b.cuerpo.rotation.y = 0.5 + Math.sin(t * 0.8) * 0.4; });
  }
  colocarCamara();
  if (tTrans < 1 && etiquetas.length) ponerEtiquetas([]);
  let prevE = null;
  etiquetas.forEach((b, k) => { const d = capa.children[k]; if (!d) return; b.g.getWorldPosition(vT); vT.y += 1.2; vT.project(camara);
    const px = (vT.x * 0.5 + 0.5) * lienzo.clientWidth; let py = (-vT.y * 0.5 + 0.5) * lienzo.clientHeight;
    if (prevE && Math.abs(px - prevE[0]) < d.offsetWidth && Math.abs(py - prevE[1]) < d.offsetHeight * 1.2) py = prevE[1] - d.offsetHeight * 1.3;
    const hw = d.offsetWidth / 2 + 6; const cx = Math.min(lienzo.clientWidth - hw, Math.max(hw, px));
    prevE = [px, py]; d.style.transform = `translate(${cx}px, ${py}px) translate(-50%,-100%)`; });
  renderer.render(escena, camara);
}
requestAnimationFrame(bucle);
setTimeout(mostrarToast, 1200);
setInterval(() => { if (toast.hidden) mostrarToast(); }, 16000);
$("ob-cargando")?.remove();
raiz.classList.add("ob-listo");
