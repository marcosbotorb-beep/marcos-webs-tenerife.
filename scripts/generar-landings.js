/* Genera las 6 páginas de oficio, los redirects de las páginas retiradas, sitemap.xml y robots.txt.
   Texto corto a propósito: lo demás se lo cuenta Marcos al hablar. */
const fs = require("fs");
const path = require("path");

const BASE = "https://marcosbotorb-beep.github.io/marcos-webs-tenerife.";
const ROOT = path.join(__dirname, "..");
const HOY = "2026-12-09";

const paginas = [
  {
    slug: "asistente-peluquerias-canarias",
    oficio: "peluquería o barbería",
    kicker: "Peluquería y barbería",
    title: "Asistente de WhatsApp para peluquerías y barberías en Canarias",
    description: "El asistente apunta la cita de corte, color o barba cuando ya has cerrado. 300 € y 30 € al mes, sin permanencia. Marcos, desde Tenerife.",
    h1: "Peluquería o barbería: la cita se pide cuando ya has cerrado",
    venta: "El asistente apunta servicio, día y nombre por WhatsApp. Tú confirmas por la mañana.",
    chat: [
      "¿Me apuntas el sábado para corte y barba? Por la mañana.",
      "Ya hemos cerrado, pero te lo dejo pedido: sábado a las 10:30, corte y barba. ¿A qué nombre?",
      "Dani.",
      "Pedido: sábado 10:30, Dani, corte y barba. Queda pendiente de que la peluquería lo confirme."
    ],
    radar: "peluqueria"
  },
  {
    slug: "chatbot-clinicas-canarias",
    oficio: "clínica o fisio",
    kicker: "Clínica y fisio",
    title: "Asistente de citas por WhatsApp para clínicas y fisios en Canarias",
    description: "El asistente deja la cita pedida cuando la consulta ya cerró, sin diagnosticar. 300 € y 30 € al mes, sin permanencia. Marcos, desde Tenerife.",
    h1: "Clínica o fisio: la cita se pide cuando la consulta ya cerró",
    venta: "El asistente deja la cita pedida con nombre y motivo. No diagnostica. Tú confirmas.",
    chat: [
      "Hola, ¿tenéis hueco mañana? Me duele la espalda desde hace días.",
      "La consulta está cerrada, pero te dejo la cita pedida. ¿Mañana por la mañana? Dime tu nombre. Si es algo urgente, llama al 112.",
      "Laura Martín. Mañana a primera.",
      "Pedido: mañana 10:00, Laura Martín, dolor de espalda. Queda pendiente de que la consulta lo confirme."
    ],
    radar: "clinica"
  },
  {
    slug: "bot-reservas-restaurantes-canarias",
    oficio: "restaurante o bar",
    kicker: "Restaurante y bar",
    title: "Asistente de reservas por WhatsApp para restaurantes y bares en Canarias",
    description: "El asistente anota la mesa (hora, personas, terraza, alergias) cuando la cocina ya cerró. 300 € y 30 € al mes. Marcos, desde Tenerife.",
    h1: "Restaurante o bar: la mesa se pide cuando la cocina ya cerró",
    venta: "El asistente anota hora, personas, terraza y alergias, también en inglés o alemán. Tú confirmas al abrir.",
    chat: [
      "Hi, table for 4 tomorrow around 9? Any terrace?",
      "The kitchen is closed, but I can note it: tomorrow 21:00, 4 people, terrace. Name, and any allergy?",
      "Pablo. One nut allergy.",
      "Noted: tomorrow 21:00, terrace, Pablo, 4, nut allergy. The restaurant will confirm it."
    ],
    radar: "restaurante"
  },
  {
    slug: "chatbot-talleres-canarias",
    oficio: "taller",
    kicker: "Taller",
    title: "Asistente de WhatsApp para talleres en Canarias",
    description: "El asistente deja la cita de primera hora con matrícula y avería, sin dar presupuestos. 300 € y 30 € al mes, sin permanencia. Marcos, desde Tenerife.",
    h1: "Taller: el cliente escribe cuando tú ya cerraste",
    venta: "El asistente deja la cita de primera hora con matrícula y qué le pasa al coche. Sin precios inventados.",
    chat: [
      "El coche no arranca. ¿Podéis mirarlo mañana a primera?",
      "El taller está cerrado. Te dejo pedido mañana a las 8:30. ¿Matrícula y nombre? El precio lo vemos con el coche delante.",
      "1234 ABC. Soy Mario.",
      "Pedido: mañana 8:30, Mario, 1234 ABC, no arranca. El taller lo confirma."
    ],
    radar: "taller"
  },
  {
    slug: "asistente-gimnasios-canarias",
    oficio: "gimnasio",
    kicker: "Gimnasio",
    title: "Asistente de WhatsApp para gimnasios en Canarias",
    description: "El asistente apunta pruebas y visitas cuando ya cerró la última clase. 300 € y 30 € al mes, sin permanencia. Marcos, desde Tenerife.",
    h1: "Gimnasio: la prueba se pide cuando ya cerró la última clase",
    venta: "El asistente apunta la visita de prueba y da tu horario. No manda entrenos ni dietas.",
    chat: [
      "Hola, estoy dos semanas en la isla. ¿Puedo probar mañana?",
      "El centro está cerrado. Te dejo pedida una visita mañana a las 10:00. ¿A qué nombre?",
      "Nuria.",
      "Pedido: mañana 10:00, Nuria, visita de prueba. El centro te confirma el precio al entrar."
    ],
    radar: "gimnasio"
  },
  {
    slug: "bot-alquiler-vacacional-canarias",
    oficio: "alojamiento rural o turístico",
    kicker: "Alojamiento rural o turístico",
    title: "Asistente de WhatsApp para alojamientos rurales y turísticos en Canarias",
    description: "El asistente anota fechas y hora de llegada cuando no hay recepción. 300 € y 30 € al mes, sin permanencia. Marcos, desde Tenerife.",
    h1: "Alojamiento rural o turístico: el huésped escribe cuando no hay recepción",
    venta: "El asistente anota fechas, personas y hora de llegada, también en otros idiomas. Tú confirmas.",
    chat: [
      "Hi, we land Friday at 22:10. Is the house free Friday to Monday? Two adults.",
      "I can note it: Friday to Monday, 2 adults, arrival about 22:10. What name?",
      "Helen Berger.",
      "Noted: Helen Berger, Friday to Monday, late arrival. The owner will confirm it."
    ],
    radar: "apartamento"
  }
];

/* Páginas retiradas → página más cercana. Las de isla pasan a la portada, que habla de todas. */
const redirects = {
  "chatbot-clinicas-tenerife": "chatbot-clinicas-canarias",
  "chatbot-clinicas-gran-canaria": "chatbot-clinicas-canarias",
  "chatbot-opticas-canarias": "chatbot-clinicas-canarias",
  "asistente-farmacias-canarias": "chatbot-clinicas-canarias",
  "chatbot-despachos-canarias": "chatbot-clinicas-canarias",
  "bot-reservas-restaurantes-tenerife": "bot-reservas-restaurantes-canarias",
  "bot-alquiler-coches-canarias": "chatbot-talleres-canarias",
  "bot-alquiler-vacacional-lanzarote": "bot-alquiler-vacacional-canarias",
  "bot-alquiler-vacacional-fuerteventura": "bot-alquiler-vacacional-canarias",
  "chatbot-actividades-canarias": "bot-alquiler-vacacional-canarias",
  "chatbot-actividades-la-palma": "bot-alquiler-vacacional-canarias",
  "asistente-inmobiliarias-canarias": "bot-alquiler-vacacional-canarias",
  "asistente-whatsapp-tenerife": "",
  "asistente-whatsapp-gran-canaria": "",
  "asistente-whatsapp-lanzarote": "",
  "asistente-whatsapp-fuerteventura": "",
  "asistente-whatsapp-la-palma": "",
  "asistente-whatsapp-la-gomera": "",
  "asistente-whatsapp-el-hierro": "",
  "asistente-whatsapp-la-graciosa": ""
};

const ISLAS = "Tenerife, La Palma, La Gomera, El Hierro, Gran Canaria, Lanzarote, Fuerteventura y La Graciosa";

function textoWA(p) {
  return "Hola Marcos, vengo de la web y quiero ver la demo del asistente para mi negocio de " + p.oficio;
}

function cabecera(pref, waTexto, waHref) {
  return `<header class="cabecera">
    <div class="envoltorio cabecera-interna">
      <a class="marca" href="${pref}index.html"><img class="marca-logo" src="${pref}img/logo-teide.svg" width="44" height="44" alt=""><span class="marca-texto">BarbaBot</span></a>
      <a class="btn btn-principal btn-pequeno cta-corto" data-whatsapp data-wa-texto="${waTexto}" href="${waHref}">WhatsApp</a>
      <input class="nav-check" type="checkbox" id="nav-check">
      <label class="nav-interruptor" for="nav-check"><span class="sr-only">Abrir el menú</span><span class="hamburguesa" aria-hidden="true"></span></label>
      <nav class="nav" aria-label="Principal">
        <a href="${pref}index.html#telefono">Pruébalo</a>
        <a href="${pref}index.html#precio">Precio</a>
        <a href="${pref}contacto.html">Contacto</a>
      </nav>
    </div>
  </header>`;
}

function pie(pref, waTexto, waHref) {
  return `<footer class="pie">
    <div class="envoltorio">
      <p class="pie-marca">Marcos Rodríguez</p>
      <p>Tenerife, Canarias · Asistente de citas y reservas por WhatsApp.</p>
      <p><a data-whatsapp data-wa-texto="${waTexto}" href="${waHref}">WhatsApp</a> · <a href="mailto:marcos.botorb@gmail.com">marcos.botorb@gmail.com</a> · <a href="https://x.com/ElBarbaBot">@ElBarbaBot</a></p>
      <ul class="pie-nav">
        <li><a href="${pref}index.html">Inicio</a></li>
        <li><a href="${pref}index.html#telefono">Pruébalo</a></li>
        <li><a href="${pref}index.html#precio">Precio</a></li>
        <li><a href="${pref}contacto.html">Contacto</a></li>
        <li><a href="${pref}aviso-legal.html">Aviso legal</a></li>
        <li><a href="${pref}privacidad.html">Privacidad</a></li>
      </ul>
    </div>
  </footer>`;
}

function render(p) {
  const url = BASE + "/" + p.slug + "/";
  const wa = "https://wa.me/34642032375?text=" + encodeURIComponent(textoWA(p));
  const chat = p.chat
    .map((l, i) => `<p class="${i % 2 ? "de-asistente" : "de-cliente"}"><strong>${i % 2 ? "Asistente" : "Cliente"}.</strong> ${l}</p>`)
    .join("");
  const otros = paginas
    .filter((o) => o.slug !== p.slug)
    .map((o) => `<li><a href="../${o.slug}/">${o.kicker}</a></li>`)
    .join("");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: BASE + "/" },
          { "@type": "ListItem", position: 2, name: p.h1, item: url }
        ]
      },
      {
        "@type": "Service",
        name: p.title,
        serviceType: "Asistente de citas y reservas por WhatsApp",
        areaServed: "Islas Canarias",
        provider: { "@type": "ProfessionalService", name: "Marcos Rodríguez", telephone: "+34642032375", email: "marcos.botorb@gmail.com" },
        offers: [
          { "@type": "Offer", name: "Montaje", price: "300", priceCurrency: "EUR" },
          { "@type": "Offer", name: "Cuota mensual", price: "30", priceCurrency: "EUR" }
        ]
      }
    ]
  });
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="google-site-verification" content="d0Uwo0x4ByOygHBXGbzC3Yh1-quD5nXNQ9x-s6QCgdE" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.title}</title>
  <meta name="description" content="${p.description}">
  <meta name="theme-color" content="#f3efe4">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Marcos Rodríguez">
  <meta property="og:locale" content="es_ES">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${p.title}">
  <meta property="og:description" content="${p.description}">
  <meta property="og:image" content="${BASE}/img/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="icon" href="../favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="../apple-touch-icon.png">
  <link rel="stylesheet" href="../css/estilos.css?v=17">
  <script type="application/ld+json">${ld}</script>
</head>
<body>
  <a class="saltar" href="#contenido">Saltar al contenido</a>
  ${cabecera("../", textoWA(p), wa)}
  <main id="contenido">
    <section class="hero">
      <div class="envoltorio">
        <p class="kicker">${p.kicker}</p>
        <h1>${p.h1}</h1>
        <p class="frase-venta">${p.venta}</p>
        <ul class="franja-precio"><li><strong>300 €</strong> montaje</li><li><strong>30 € al mes</strong></li><li>Sin permanencia</li></ul>
        <div class="acciones">
          <a class="btn btn-principal" href="../index.html#telefono">Probar el chat ahora</a>
          <a class="btn btn-secundario" data-whatsapp data-wa-texto="${textoWA(p)}" href="${wa}">Escríbeme por WhatsApp</a>
        </div>
      </div>
    </section>
    <section class="seccion">
      <div class="envoltorio">
        <h2>Así suena, a las 23:47</h2>
        <p class="nota">Ejemplo inventado, no es un cliente de verdad.</p>
        <div class="chat-lectura">${chat}</div>
        <p>Trabajo con negocios de todas las islas: ${ISLAS}. El resto te lo cuento cuando hablemos.</p>
        <p class="nota">Otros oficios: </p>
        <ul class="lista">${otros}</ul>
      </div>
    </section>
    <section class="seccion seccion-oscura">
      <div class="envoltorio">
        <h2>¿Lo vemos en tu ${p.oficio}?</h2>
        <p>Escríbeme y te lo enseño yo, sin demos automáticas.</p>
        <div class="acciones">
          <a class="btn btn-principal" data-whatsapp data-wa-texto="${textoWA(p)}" href="${wa}">Escríbeme por WhatsApp</a>
          <a class="btn btn-secundario" href="../index.html#telefono">Probar el chat ahora</a>
        </div>
      </div>
    </section>
  </main>
  ${pie("../", textoWA(p), wa)}
  <script src="../js/config.js?v=4"></script>
  <script src="../js/sitio.js?v=8"></script>
  <script src="../js/tierra.js?v=7" defer></script>
</body>
</html>`;
}

function redirect(slug, destino) {
  const aSlug = destino ? destino + "/" : "";
  const url = BASE + "/" + aSlug;
  const rel = "../" + (destino ? destino + "/" : "index.html");
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Esta página se ha movido | Marcos Rodríguez</title>
  <meta name="description" content="Esta página se ha movido. Sigue el enlace para ver el asistente de citas por WhatsApp de Marcos.">
  <link rel="canonical" href="${url}">
  <meta http-equiv="refresh" content="0; url=${rel}">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
</head>
<body>
  <p>Esta página se ha movido. <a href="${rel}">Sigue aquí</a>.</p>
</body>
</html>`;
}

const slugs = new Set();
paginas.forEach((p) => {
  if (slugs.has(p.slug)) throw new Error("duplicado " + p.slug);
  slugs.add(p.slug);
  fs.mkdirSync(path.join(ROOT, p.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.slug, "index.html"), render(p), "utf8");
});
Object.keys(redirects).forEach((slug) => {
  const d = redirects[slug];
  if (d && !slugs.has(d)) throw new Error("destino que no existe: " + d);
  fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, slug, "index.html"), redirect(slug, d), "utf8");
});

const fijas = ["", "servicios.html", "probar/", "demo.html", "ejemplos.html", "contacto.html", "radar/", "aviso-legal.html", "privacidad.html"];
const urls = fijas.map((u) => BASE + "/" + u).concat([...slugs].sort().map((s) => BASE + "/" + s + "/"));
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((loc) => "  <url><loc>" + loc + "</loc><lastmod>" + HOY + "</lastmod></url>").join("\n") +
    "\n</urlset>\n",
  "utf8"
);
fs.writeFileSync(path.join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: " + BASE + "/sitemap.xml\n", "utf8");
console.log("oficios", paginas.length, "redirects", Object.keys(redirects).length, "urls", urls.length);
